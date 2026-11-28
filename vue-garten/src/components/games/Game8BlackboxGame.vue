<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import Game8StartArt from "./Game8StartArt.vue"
import { game8Data } from "@/data/games/game8"

// Mini-Game 8 „Blackbox" (Technik 3): Erste-Person-Schießbahn. Der Spieler
// sieht nur Eingabe (Pfeiltyp + Abschusswinkel) und Ausgabe (Trefferposition) —
// die verborgene Ablenkungsregel wird pro Level geändert und muss durch
// Beobachten entdeckt werden. Die Trefferposition wird rein berechnet, die
// Fluganimation folgt exakt dieser Berechnung (Bezier-Kurve).

const emit = defineEmits(["completed"])

const view = ref("intro")
const levelIndex = ref(0)
const aimDeg = ref(0)
const arrowType = ref("holz")
const attemptsThisLevel = ref(0)
const attemptsTotal = ref(0)
const flying = ref(false)
const flyingArrow = ref(null) // { x, y, angle }
const stuck = ref([]) // { x, y, angle }
const result = ref(null) // { kind: "bull"|"ring"|"miss", distance, direction }
const levelDone = ref(false)

// Einheitliche Pfeil-Grafik: Spitze oben. Verankert wird am Kurven- bzw.
// Trefferpunkt mit der SPITZE (image y=0), der Schaft zeigt nach hinten —
// so liegt die Spitze exakt auf dem berechneten Trefferpunkt.
const arrowSprite = computed(() => {
    const { file, length, aspect } = game8Data.arrow
    return { file, w: Math.round(length * aspect * 10) / 10, h: length }
})

// Bild-Probe: existiert die Zielscheiben-Fotodatei, wird sie benutzt —
// sonst gezeichnete Fallback-Scheibe
const imgOk = ref(undefined)

function probeImage() {
    if (imgOk.value !== undefined) return
    const probe = new Image()
    probe.onload = () => {
        imgOk.value = true
    }
    probe.onerror = () => {
        imgOk.value = false
    }
    probe.src = game8Data.scene.file
}

onMounted(probeImage)

// Foto-Platzierung: Skalierung so, dass der Scheibenradius im Foto dem
// Spiel-Ringradius entspricht; Mitte des Foto-Bords auf (targetX, targetY)
const targetImage = computed(() => {
    const { scene, targetX, targetY, ringRadius } = game8Data
    const scale = ringRadius / (scene.boardR * scene.imgW)
    return {
        x: targetX - scene.boardCx * scene.imgW * scale,
        y: targetY - scene.boardCy * scene.imgH * scale,
        w: scene.imgW * scale,
        h: scene.imgH * scale,
    }
})

// Freigeschaltetes Level — bewusst NICHT persistiert: Jeder Besuch startet
// bei Level 1, Freischaltungen gelten nur innerhalb der Sitzung.
const unlocked = ref(1)

const currentLevel = computed(() => game8Data.levels[levelIndex.value])
const isLastLevel = computed(() => levelIndex.value === game8Data.levels.length - 1)

function deflectFor(typeId) {
    const table = currentLevel.value.deflect || {}
    const value = table[typeId]
    return typeof value === "number" ? value : 0
}

// ── Geometrie ──────────────────────────────────────────────────────────────
// Quadratische Bezier: P0 = Bogen, P2 = berechneter Treffer, P1 = Kontroll-
// punkt — der Ablenkungs-versatz knickt die Flugbahn in die Regel-Richtung.

function flightPoints(totalDeg) {
    const { bowX, bowY, targetX, targetY } = game8Data
    const p0 = { x: bowX, y: bowY }
    const p2 = {
        x: targetX + (bowY - targetY) * Math.tan((totalDeg * Math.PI) / 180),
        y: targetY,
    }
    const p1 = { x: bowX + (p2.x - bowX) * 0.12, y: (bowY + targetY) / 2 + 55 }
    return { p0, p1, p2 }
}

function bezierAt(points, t) {
    const { p0, p1, p2 } = points
    const inverse = 1 - t
    return {
        x: inverse * inverse * p0.x + 2 * inverse * t * p1.x + t * t * p2.x,
        y: inverse * inverse * p0.y + 2 * inverse * t * p1.y + t * t * p2.y,
        dx: 2 * inverse * (p1.x - p0.x) + 2 * t * (p2.x - p1.x),
        dy: 2 * inverse * (p1.y - p0.y) + 2 * t * (p2.y - p1.y),
    }
}

// Sprite zeigt nach oben → Rotation aus Tangente (Rechtsdrehung = positiv)
function tangentAngle(points, t) {
    const { dx, dy } = bezierAt(points, t)
    return (Math.atan2(dx, -dy) * 180) / Math.PI
}

// ── Schießen ───────────────────────────────────────────────────────────────
let rafId = null

function shoot() {
    if (flying.value || levelDone.value) return
    const totalDeg = aimDeg.value + deflectFor(arrowType.value)
    const points = flightPoints(totalDeg)
    const end = bezierAt(points, 1)
    const distance = Math.round(Math.abs(end.x - game8Data.targetX))
    const kind =
        distance <= game8Data.bullRadius
            ? "bull"
            : distance <= game8Data.ringRadius
              ? "ring"
              : "miss"

    attemptsThisLevel.value += 1
    attemptsTotal.value += 1
    flying.value = true
    result.value = null

    const duration = game8Data.flightMs
    const start = performance.now()
    const frame = (now) => {
        const t = Math.min(1, (now - start) / duration)
        const position = bezierAt(points, t)
        flyingArrow.value = {
            x: position.x,
            y: position.y,
            angle: tangentAngle(points, t),
        }
        if (t < 1) {
            rafId = requestAnimationFrame(frame)
            return
        }
        flying.value = false
        flyingArrow.value = null
        stuck.value = [
            ...stuck.value,
            {
                x: end.x,
                y: end.y,
                angle: tangentAngle(points, 1),
            },
        ]
        result.value = {
            kind,
            distance,
            direction: end.x >= game8Data.targetX ? "rechts" : "links",
        }
        if (kind === "bull") completeLevel()
    }
    rafId = requestAnimationFrame(frame)
}

function completeLevel() {
    levelDone.value = true
    const next = Math.min(game8Data.levels.length, levelIndex.value + 2)
    if (next > unlocked.value) {
        unlocked.value = next
    }
}

// ── Navigation ─────────────────────────────────────────────────────────────
function enterLevel(index) {
    if (index < 0 || index >= game8Data.levels.length) return
    if (index + 1 > unlocked.value) return
    levelIndex.value = index
    aimDeg.value = 0
    stuck.value = []
    result.value = null
    levelDone.value = false
    attemptsThisLevel.value = 0
    view.value = "play"
}

function startGame() {
    // Einstieg auf dem höchsten freigeschalteten Level
    enterLevel(unlocked.value - 1)
}

function nextStep() {
    if (isLastLevel.value) {
        view.value = "debrief"
        return
    }
    enterLevel(levelIndex.value + 1)
}

function restart() {
    attemptsTotal.value = 0
    enterLevel(0)
}

function finish() {
    emit("completed")
}

function backToIntro() {
    view.value = "intro"
}

onBeforeUnmount(() => {
    if (rafId !== null) cancelAnimationFrame(rafId)
})
</script>

<template>
    <div class="game8-root mini-game-box game-root">
        <!-- ══ Startscreen („Der Schießstand“) ══ -->
        <div v-if="view === 'intro'" class="game8-overview">
            <h2 class="game8-title">{{ game8Data.title }}</h2>

            <Game8StartArt class="game8-art" />

            <div class="game8-task-box">
                <div class="game8-task-inner">
                    <span class="game8-task-label">{{ game8Data.task.label }}</span>
                    <p class="game8-task-text">{{ game8Data.task.text }}</p>
                </div>
            </div>

            <BaseButton class="game8-start-cta" variant="primary" size="md" @click="startGame">
                Los geht’s
            </BaseButton>
        </div>

        <!-- ══ Spiel (Ego-Perspektive) ══ -->
        <div v-else-if="view === 'play'" class="game-screen game8-play">
            <div class="game8-header-row">
                <div class="game8-level-chips">
                    <button
                        v-for="(level, index) in game8Data.levels"
                        :key="level.id"
                        type="button"
                        class="game8-chip"
                        :class="{
                            current: index === levelIndex,
                            locked: index + 1 > unlocked,
                        }"
                        :disabled="index + 1 > unlocked"
                        @click="enterLevel(index)"
                    >
                        {{ index + 1 > unlocked ? "🔒" : "" }} Level {{ level.id }}
                    </button>
                </div>
                <span class="game8-attempts">
                    Versuche: {{ attemptsThisLevel }} · Insgesamt: {{ attemptsTotal }}
                </span>
                <button class="game8-back-button" type="button" @click="backToIntro">
                    ← Intro
                </button>
            </div>

            <!-- Schießbahn: feste Zielscheibe, Bogen unten, Flugbahn -->
            <div class="game8-stage">
                <svg
                    class="game8-svg"
                    :viewBox="`0 0 ${game8Data.viewW} ${game8Data.viewH}`"
                    role="img"
                    aria-label="Schießbahn mit Zielscheibe"
                >
                    <!-- Zielscheibe (feste Position): eigenes Foto, komplett
                         sichtbar; ohne Datei gezeichnete Fallback-Scheibe -->
                    <g>
                        <template v-if="imgOk">
                            <image
                                :href="game8Data.scene.file"
                                :xlink:href="game8Data.scene.file"
                                :x="targetImage.x"
                                :y="targetImage.y"
                                :width="targetImage.w"
                                :height="targetImage.h"
                                preserveAspectRatio="none"
                            />
                        </template>
                        <template v-else>
                            <line
                                :x1="game8Data.targetX"
                                :y1="game8Data.targetY + game8Data.ringRadius + 4"
                                :x2="game8Data.targetX"
                                :y2="game8Data.targetY + game8Data.ringRadius + 40"
                                stroke="#d9c9bd"
                                stroke-width="8"
                                stroke-linecap="round"
                            />
                            <circle
                                :cx="game8Data.targetX"
                                :cy="game8Data.targetY"
                                :r="game8Data.ringRadius"
                                fill="#ffd8c9"
                                stroke="#e0673c"
                                stroke-width="3"
                            />
                            <circle
                                :cx="game8Data.targetX"
                                :cy="game8Data.targetY"
                                :r="game8Data.bullRadius + 36"
                                fill="#ff9873"
                                stroke="#e0673c"
                                stroke-width="2"
                            />
                            <circle
                                :cx="game8Data.targetX"
                                :cy="game8Data.targetY"
                                :r="game8Data.bullRadius"
                                fill="#e0673c"
                                stroke="#fff"
                                stroke-width="2"
                            />
                        </template>
                        <circle
                            :cx="game8Data.targetX"
                            :cy="game8Data.targetY"
                            r="7"
                            fill="#0b27c6"
                        />
                    </g>

                    <!-- Steckende Pfeile (berechnete Trefferpositionen) -->
                    <g
                        v-for="(hit, index) in stuck"
                        :key="index"
                        class="game8-arrow"
                        :transform="`translate(${hit.x} ${hit.y}) rotate(${hit.angle})`"
                    >
                        <image
                            :href="arrowSprite.file"
                            :xlink:href="arrowSprite.file"
                            :x="-arrowSprite.w / 2"
                            :y="0"
                            :width="arrowSprite.w"
                            :height="arrowSprite.h"
                        />
                    </g>

                    <!-- Fliegender Pfeil (Animation entlang berechneter Kurve) -->
                    <g v-if="flyingArrow" class="game8-arrow flying">
                        <g
                            :transform="`translate(${flyingArrow.x} ${flyingArrow.y}) rotate(${flyingArrow.angle})`"
                        >
                            <image
                                :href="arrowSprite.file"
                                :xlink:href="arrowSprite.file"
                                :x="-arrowSprite.w / 2"
                                :y="0"
                                :width="arrowSprite.w"
                                :height="arrowSprite.h"
                            />
                        </g>
                    </g>

                    <!-- Bogen unten mittig + Pfeil (bewusst OHNE Winkel-Anzeige:
                         der Regler soll nicht als Winkelsteuerung erkennbar sein) -->
                    <g v-if="!flying">
                        <g :transform="`translate(${game8Data.bowX} ${game8Data.bowY - 40})`">
                            <image
                                class="game8-aim-arrow"
                                :href="arrowSprite.file"
                                :xlink:href="arrowSprite.file"
                                :x="-arrowSprite.w / 2"
                                :y="-arrowSprite.h"
                                :width="arrowSprite.w"
                                :height="arrowSprite.h"
                            />
                        </g>
                        <path
                            :d="`M ${game8Data.bowX - 16} ${game8Data.bowY + 6} Q ${game8Data.bowX} ${game8Data.bowY + 26} ${game8Data.bowX + 16} ${game8Data.bowY + 6}`"
                            stroke="#b45a33"
                            stroke-width="5"
                            stroke-linecap="round"
                            fill="none"
                        />
                    </g>
                </svg>

                <!-- Ergebnis nach dem Schuss -->
                <div v-if="result" class="game8-result" :class="`is-${result.kind}`">
                    <template v-if="result.kind === 'bull'">
                        🎯 <strong>Volltreffer!</strong> Der Pfeil saß genau in der Mitte.
                    </template>
                    <template v-else-if="result.kind === 'ring'">
                        ⭕ <strong>Ring!</strong> Der Pfeil saß {{ result.direction }} neben der Mitte.
                    </template>
                    <template v-else>
                        💨 <strong>Daneben!</strong> {{ result.direction }} an der Scheibe vorbei.
                    </template>
                </div>

                <!-- Level geschafft (Regel-Texte erscheinen erst gesammelt
                     in der Aufklärung) -->
                <div v-if="levelDone" class="game8-level-done">
                    <strong>
                        ✅ Level {{ currentLevel.id }} geschafft — nach
                        {{ attemptsThisLevel }} {{ attemptsThisLevel === 1 ? "Versuch" : "Versuchen" }}!
                    </strong>
                    <BaseButton class="game8-cta" variant="primary" size="md" @click="nextStep">
                        {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${currentLevel.id + 1}` }}
                    </BaseButton>
                </div>
            </div>

            <!-- Steuerung: Pfeilwahl (farbige Buttons, der geflogene Pfeil
                 sieht immer gleich aus), Winkel + Schießen -->
            <div class="game8-controls">
                <div class="game8-arrow-picker" role="group" aria-label="Pfeil wählen">
                    <button
                        v-for="type in game8Data.arrowTypes"
                        :key="type.id"
                        type="button"
                        class="game8-type-button"
                        :class="{ selected: arrowType === type.id }"
                        :style="{ '--type-color': type.color }"
                        :disabled="flying"
                        :aria-label="type.label"
                        @click="arrowType = type.id"
                    >
                        <span class="game8-type-dot" aria-hidden="true"></span>
                    </button>
                </div>

                <div class="game8-aim-row">
                    <input
                        id="game8-aim"
                        v-model.number="aimDeg"
                        type="range"
                        aria-label="Abschusswinkel"
                        :min="game8Data.aimMin"
                        :max="game8Data.aimMax"
                        step="1"
                        :disabled="flying"
                    />
                </div>

                <BaseButton
                    class="game8-shoot"
                    variant="primary"
                    size="md"
                    :disabled="flying || levelDone"
                    @click="shoot"
                >
                    🏹 Schießen
                </BaseButton>
            </div>
        </div>

        <!-- ══ Aufklärung / Debrief ══ -->
        <div v-else class="game-screen game8-debrief">
            <div class="game8-header-row">
                <button
                    class="game8-back-button"
                    type="button"
                    @click="enterLevel(game8Data.levels.length - 1)"
                >
                    ← Level 3
                </button>
            </div>

            <div class="game-icon">📦</div>
            <h2>{{ game8Data.debrief.title }}</h2>

            <div class="game8-learn-box">
                <strong>⚠️ Das Wichtigste</strong>
                {{ game8Data.debrief.text }}
            </div>

            <!-- Regeln kompakt (bewusst ohne Kasten-Optik) -->
            <h3 class="game8-rules-heading">{{ game8Data.debrief.rulesHeading }}</h3>
            <div class="game8-rules-list">
                <p v-for="level in game8Data.levels" :key="level.id">{{ level.rule }}</p>
            </div>

            <div class="game8-actions">
                <BaseButton class="game8-cta" variant="primary" size="md" @click="restart">
                    Nochmal spielen
                </BaseButton>
                <BaseButton class="game8-cta" variant="primary" size="md" @click="finish">
                    Abschließen ✅
                </BaseButton>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game8-root {
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
       Layout/Gerüst (zoom, Höhe, Abstände) kommt aus .game-root. */
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

.game8-root h2 {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #e0673c;
    font-weight: 600;
    letter-spacing: -0.3px;
}

/* 1:1-Bühne wie bei Game 2/3/4/6/7: Alle Positionen sind Prozentwerte
   des Figma-Frames (1920×1080), Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Die Obergrenze folgt
   dem Game-8-Root (.game-root, zoom 1.12), damit nichts scrollt. */
.game8-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.12);
    container-type: size;
    text-align: center;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert (Frame-Farbe
   #e56837) */
.game8-overview .game8-title {
    position: absolute;
    top: 7.037%; /* 76/1080 */
    left: 0;
    right: 0;
    margin: 0;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.1cqh; /* -1,08/10,8 */
    color: #e56837;
}

/* Illustration: 276×448, top 178/1080, exakt mittig — aus dem
   Frame-PNG vermessen und gegen die SVG-Ebenen (Scheibe/Pfeil)
   abgeglichen */
.game8-overview .game8-art {
    position: absolute;
    top: 16.481%; /* 178/1080 */
    left: 50%;
    transform: translateX(-50%);
    width: 25.556cqh; /* 276/10,8 */
    height: 41.481cqh; /* 448/10,8 */
}

/* Aufgabe-Box („Zielsatz“): 1243×254, Creme, Radius 32 */
.game8-overview .game8-task-box {
    position: absolute;
    top: 60.093%; /* 649/1080 */
    left: 0;
    right: 0;
    width: 115.093cqh; /* 1243/10,8 */
    min-height: 23.519cqh; /* 254/10,8 */
    margin: 0 auto;
    padding: 2.963cqh; /* 32/10,8 */
    border-radius: 2.963cqh;
    background: #fff5ef;
    display: flex;
    justify-content: center;
    text-align: left;
}

/* Textblock: 1074 Frame-px breit, horizontal im Box-Zentrum */
.game8-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Probiere es selbst aus!“ + Fließtext: Lora 27, einheitliche
   42-px-Zeilenhöhe */
.game8-overview .game8-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game8-overview .game8-task-text {
    margin: 0;
    font-size: 2.5cqh;
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
}

/* CTA „Los geht’s“: Orange-Pill, Text 28 Extrabold (eigene Klasse —
   .game8-cta bringt einen Fließtext-Margin mit) */
.game8-overview .game8-start-cta {
    position: absolute;
    top: 87.222%; /* 942/1080 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    padding: 2.222cqh 3.704cqh; /* 24/40 */
    border-radius: 999px;
    background: #e56837;
    box-shadow: none;
    font-size: 2.593cqh; /* 28/10,8 */
    font-weight: 800;
    line-height: 2.87cqh; /* 31/10,8 */
    letter-spacing: normal;
}

/* CTA-Buttons (BaseButton variant="primary") im Spielverlauf */
.game8-cta {
    margin-top: 14px;
}

.game8-header-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 26px;
    margin-bottom: 10px;
}

.game8-level-chips {
    display: flex;
    gap: 6px;
    flex: 1;
}

.game8-chip {
    padding: 5px 12px;
    border: 1.5px solid #ffd8c9;
    border-radius: 999px;
    background: #fff;
    color: #b45a33;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: var(--game-chip);
    cursor: pointer;
}

.game8-chip:hover:not(:disabled) {
    background: #ffece3;
}

.game8-chip.current {
    border-color: #e0673c;
    background: #e0673c;
    color: #fff;
}

.game8-chip.locked {
    opacity: 0.55;
    cursor: not-allowed;
}

.game8-attempts {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: var(--game-chip);
    color: #8a7a70;
    white-space: nowrap;
}

.game8-back-button {
    border: 1px solid #ffd8c9;
    background: #fff;
    color: #e0673c;
    border-radius: 999px;
    padding: 5px 12px;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: var(--game-chip);
    cursor: pointer;
}

.game8-back-button:hover {
    background: #ffece3;
}

/* ── Schießbahn ── */
.game8-stage {
    position: relative;
    max-width: 850px;
    margin: 0 auto;
    border: 1px solid #ffd8c9;
    border-radius: 18px;
    background:
        radial-gradient(ellipse at 50% 30%, #fdf8f3 0%, #f6ede4 70%, #f0e3d6 100%);
    overflow: hidden;
}

.game8-svg {
    display: block;
    width: 100%;
    height: auto;
}

.game8-arrow.flying {
    filter: drop-shadow(0 3px 4px rgba(74, 56, 46, 0.25));
}

/* Ziel-Anzeige am Bogen: der gleiche Pfeil, dezent zurückgenommen */
.game8-aim-arrow {
    opacity: 0.85;
}

/* Ergebnis-Zeile */
.game8-result {
    position: absolute;
    left: 50%;
    bottom: 10px;
    transform: translateX(-50%);
    max-width: calc(100% - 24px);
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.94);
    border: 1.5px solid #ffd8c9;
    font-size: var(--game-chip);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.game8-result strong {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
}

.game8-result.is-bull {
    border-color: #0b27c6;
    color: #0b27c6;
}

.game8-result.is-ring {
    border-color: #e0673c;
    color: #b45a33;
}

.game8-result.is-miss {
    color: #8a7a70;
}

/* Level-geschafft-Box */
.game8-level-done {
    position: absolute;
    left: 50%;
    bottom: 46px;
    transform: translateX(-50%);
    width: min(520px, calc(100% - 32px));
    padding: 12px 16px;
    border: 1px solid #ffd8c9;
    border-left: 4px solid #e0673c;
    border-radius: 14px;
    background: #ffece3;
    text-align: left;
}

.game8-level-done strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
}

.game8-level-done p {
    margin: 0 0 2px;
    font-size: var(--game-chip);
    line-height: 1.45;
    color: #6b4a3a;
}

/* ── Steuerung ── */
.game8-controls {
    max-width: 850px;
    margin: 12px auto 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.game8-arrow-picker {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
}

.game8-type-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 14px;
    border: 2px solid var(--type-color);
    border-radius: 999px;
    background: #fff;
    color: #4a382e;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: var(--game-text);
    cursor: pointer;
    transition:
        background 0.15s ease,
        color 0.15s ease,
        transform 0.15s ease;
}

.game8-type-button:hover:not(:disabled) {
    transform: translateY(-2px);
}

.game8-type-button.selected {
    background: var(--type-color);
    color: #f2efe4;
}

.game8-type-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--type-color);
    box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.6);
}

.game8-type-button.selected .game8-type-dot {
    background: #f2efe4;
}

.game8-aim-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
}

.game8-aim-row input[type="range"] {
    width: min(320px, 55vw);
    accent-color: #e0673c;
    cursor: pointer;
}

.game8-shoot {
    align-self: center;
    min-width: 190px;
}

/* ── Aufklärung ── */
.game8-learn-box {
    max-width: 700px;
    margin: 6px auto 0;
    padding: 10px 14px;
    border: 1px solid #ffd8c9;
    border-left: 4px solid #e0673c;
    border-radius: 12px;
    background: #ffece3;
    text-align: left;
    font-size: var(--game-text-sm);
    line-height: 1.55;
}

.game8-learn-box strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
}

.game8-rules-heading {
    max-width: 700px;
    margin: 10px auto 0;
    text-align: left;
    font-size: var(--game-text);
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    color: #b45a33;
}

.game8-rules-list {
    max-width: 700px;
    margin: 6px auto 0;
    text-align: left;
    font-size: var(--game-text-sm);
    color: #6b5a50;
}

.game8-rules-list p {
    margin: 3px 0;
    line-height: 1.45;
}

.game8-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 6px;
}
</style>
