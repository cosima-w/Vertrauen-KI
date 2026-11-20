<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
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
const stuck = ref([]) // { x, y, angle, typeId }
const result = ref(null) // { kind: "bull"|"ring"|"miss", distance, direction }
const levelDone = ref(false)
const flyingArrowType = ref("holz")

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

// Freigeschaltetes Level (persistiert)
const unlocked = ref(1)

try {
    const raw = localStorage.getItem(game8Data.STORAGE_KEY)
    if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed && parsed.unlocked >= 1 && parsed.unlocked <= game8Data.levels.length) {
            unlocked.value = parsed.unlocked
        }
    }
} catch {
    /* Speicher nicht verfügbar → Start bei Level 1 */
}

const currentLevel = computed(() => game8Data.levels[levelIndex.value])
const isLastLevel = computed(() => levelIndex.value === game8Data.levels.length - 1)
const arrowTypeOf = (typeId) =>
    game8Data.arrowTypes.find((type) => type.id === typeId) || game8Data.arrowTypes[0]

function deflectFor(typeId) {
    const table = currentLevel.value.deflect || {}
    const value = table[typeId]
    return typeof value === "number" ? value : 0
}

function persistUnlock() {
    try {
        localStorage.setItem(
            game8Data.STORAGE_KEY,
            JSON.stringify({ unlocked: unlocked.value }),
        )
    } catch {
        /* Speicher nicht verfügbar → Freischaltung nur für die Sitzung */
    }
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
    flyingArrowType.value = arrowType.value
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
                typeId: arrowType.value,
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
        persistUnlock()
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
    <div class="game8-root mini-game-box">
        <!-- ══ Intro ══ -->
        <div v-if="view === 'intro'" class="game-screen game8-intro">
            <div class="game-icon">🏹</div>
            <h2>{{ game8Data.intro.title }}</h2>

            <p class="game8-intro-text" v-html="game8Data.intro.text"></p>

            <div class="game8-howto">
                <span v-for="line in game8Data.intro.howto" :key="line">{{ line }}</span>
            </div>

            <p class="game8-intro-hint">{{ game8Data.intro.hint }}</p>

            <BaseButton class="game8-cta" variant="primary" size="md" @click="startGame">
                {{
                    unlocked > 1
                        ? `Weiter spielen — Level ${unlocked}`
                        : `Level 1 starten`
                }}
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
                        <g :style="{ '--arrow-color': arrowTypeOf(hit.typeId).color }">
                            <path
                                d="M0 0 L0 -44 M0 -44 L-6 -34 M0 -44 L6 -34 M0 -12 L-7 -2 M0 -12 L7 -2"
                                :stroke="arrowTypeOf(hit.typeId).color"
                                stroke-width="3.4"
                                stroke-linecap="round"
                                fill="none"
                            />
                        </g>
                    </g>

                    <!-- Fliegender Pfeil (Animation entlang berechneter Kurve) -->
                    <g v-if="flyingArrow" class="game8-arrow flying">
                        <g
                            :transform="`translate(${flyingArrow.x} ${flyingArrow.y}) rotate(${flyingArrow.angle})`"
                        >
                            <path
                                d="M0 6 L0 -46 M0 -46 L-6 -36 M0 -46 L6 -36 M0 -14 L-7 -4 M0 -14 L7 -4"
                                :stroke="arrowTypeOf(flyingArrowType).color"
                                stroke-width="3.4"
                                stroke-linecap="round"
                                fill="none"
                            />
                        </g>
                    </g>

                    <!-- Bogen unten mittig + zielsuchender Pfeil (zeigt Zielwinkel) -->
                    <g v-if="!flying">
                        <g
                            :transform="`translate(${game8Data.bowX} ${game8Data.bowY - 40}) rotate(${aimDeg})`"
                        >
                            <path
                                d="M0 0 L0 -46 M0 -46 L-6 -36 M0 -46 L6 -36 M0 -14 L-7 -4 M0 -14 L7 -4"
                                stroke="#4a382e"
                                stroke-width="3.4"
                                stroke-linecap="round"
                                fill="none"
                                opacity="0.85"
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
                        ⭕ <strong>Ring!</strong> Der Pfeil saß {{ result.distance }} px
                        {{ result.direction }} neben der Mitte.
                    </template>
                    <template v-else>
                        💨 <strong>Daneben!</strong> {{ result.distance }} px
                        {{ result.direction }} an der Scheibe vorbei.
                    </template>
                </div>

                <!-- Level geschafft -->
                <div v-if="levelDone" class="game8-level-done">
                    <strong>
                        ✅ Level {{ currentLevel.id }} geschafft — nach
                        {{ attemptsThisLevel }} {{ attemptsThisLevel === 1 ? "Versuch" : "Versuchen" }}!
                    </strong>
                    <p>{{ currentLevel.rule }}</p>
                    <BaseButton class="game8-cta" variant="primary" size="md" @click="nextStep">
                        {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${currentLevel.id + 1}` }}
                    </BaseButton>
                </div>
            </div>

            <!-- Steuerung: Pfeiltypen + Winkel + Schießen -->
            <div class="game8-controls">
                <div class="game8-arrow-picker" role="group" aria-label="Pfeiltyp wählen">
                    <button
                        v-for="type in game8Data.arrowTypes"
                        :key="type.id"
                        type="button"
                        class="game8-type-button"
                        :class="{ selected: arrowType === type.id }"
                        :style="{ '--type-color': type.color }"
                        :disabled="flying"
                        @click="arrowType = type.id"
                    >
                        <span class="game8-type-dot" aria-hidden="true"></span>
                        {{ type.label }}
                    </button>
                </div>

                <div class="game8-aim-row">
                    <label for="game8-aim">Abschusswinkel</label>
                    <input
                        id="game8-aim"
                        v-model.number="aimDeg"
                        type="range"
                        :min="game8Data.aimMin"
                        :max="game8Data.aimMax"
                        step="1"
                        :disabled="flying"
                    />
                    <span class="game8-aim-value" :class="{ neg: aimDeg < 0 }">
                        {{ aimDeg > 0 ? "+" : "" }}{{ aimDeg }}°
                    </span>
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
                <span class="game-progress">Aufklärung · {{ attemptsTotal }} Versuche insgesamt</span>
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

            <div class="game8-rules-box">
                <strong>{{ game8Data.debrief.rulesHeading }}</strong>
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
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    background: transparent;
    box-shadow: none;
    border-radius: 0;
    padding: 0;
    padding-right: 6px;
    zoom: 1.05;
    max-height: calc(calc(100vh - 28px) / 1.05);
    overflow-y: auto;
    touch-action: pan-y;
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text */
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

.game8-root h2 {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #e0673c;
    font-weight: 600;
    letter-spacing: -0.3px;
}

.game8-cta {
    margin-top: 14px;
}

.game8-intro-text {
    max-width: 640px;
    margin: 0 auto;
}

.game8-intro-text :deep(strong) {
    color: #e0673c;
}

.game8-howto {
    display: flex;
    flex-direction: column;
    gap: 5px;
    max-width: 460px;
    margin: 12px auto 0;
    padding: 10px 14px;
    border: 1px solid #ffd8c9;
    border-radius: 12px;
    background: #ffece3;
    text-align: left;
    font-size: 13.5px;
}

.game8-intro-hint {
    color: #8a7a70;
    font-size: 13.5px;
    margin: 10px auto 0;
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
    font-size: 12.5px;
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
    font-size: 12.5px;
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
    font-size: 12.5px;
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
    font-size: 13px;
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
    font-size: 12.5px;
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
    padding: 9px 18px;
    border: 2px solid var(--type-color);
    border-radius: 999px;
    background: #fff;
    color: #4a382e;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 14px;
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

.game8-aim-row label {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 12.5px;
    color: #b45a33;
    text-transform: uppercase;
    letter-spacing: 0.03em;
}

.game8-aim-row input[type="range"] {
    width: min(320px, 55vw);
    accent-color: #e0673c;
    cursor: pointer;
}

.game8-aim-value {
    min-width: 52px;
    padding: 4px 10px;
    border: 1.5px solid #ffd8c9;
    border-radius: 999px;
    background: #fff;
    text-align: center;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 13px;
    color: #e0673c;
}

.game8-aim-value.neg {
    color: #0b27c6;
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
    font-size: 13.5px;
    line-height: 1.55;
}

.game8-learn-box strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
}

.game8-rules-box {
    max-width: 700px;
    margin: 10px auto 0;
    padding: 10px 14px;
    border: 1px dashed #e3c3ae;
    border-radius: 12px;
    background: #fdf8f3;
    text-align: left;
    font-size: 13px;
}

.game8-rules-box strong {
    display: block;
    margin-bottom: 4px;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #b45a33;
}

.game8-rules-box p {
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
