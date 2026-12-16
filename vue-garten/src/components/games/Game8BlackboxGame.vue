<script setup>
import { ref, computed, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import TipToggle from "@/components/ui/TipToggle.vue"
import TipBox from "@/components/ui/TipBox.vue"
import FeedbackToast from "@/components/ui/FeedbackToast.vue"
import Game8StartArt from "./Game8StartArt.vue"
import { game8Data } from "@/data/games/game8"

// Mini-Game 8 „Blackbox" (Technik 3): Erste-Person-Schießbahn. Der Spieler
// sieht nur Eingabe (Pfeiltyp + Abschusswinkel) und Ausgabe (Trefferposition) —
// die verborgene Ablenkungsregel wird pro Level geändert und muss durch
// Beobachten entdeckt werden. Die Trefferposition wird rein berechnet, die
// Fluganimation folgt exakt dieser Berechnung (Bezier-Kurve).
//
// Spiel-Bühne 1:1 nach Mock figcraft://node/6093 (1920×1080): Zielscheibe und
// Pfeile als Sketch-SVG (blaue Outline-Kreise, gelber Pfeil — kein Foto/PNG
// mehr), Pfeilwahl als drei Farbkacheln, Abschusswinkel als Slider, CTA
// „Schießen" auf dem Kanon-Platz (y 942), „KI-Hilfe" unten rechts. Rückmeldung
// kommt als Toast (ui/FeedbackToast); der Aufklärungs-Screen ist gelöscht —
// nach Level 3 schließt der Button unten das Spiel ab.

const emit = defineEmits(["completed"])

const view = ref("intro")
const levelIndex = ref(0)
const aimDeg = ref(0)
const arrowType = ref(game8Data.arrowTypes[0].id)
const attemptsThisLevel = ref(0)
const flying = ref(false)
const flyingArrow = ref(null) // { x, y, angle }
const stuck = ref([]) // { x, y, angle }
const levelDone = ref(false)
const tipOpen = ref(false)
// Rückmeldung nach dem Schuss als Toast-Pille: { kind: "ok" | "fail", text }
const toast = ref(null)
let toastTimer = null

// Freigeschaltetes Level — bewusst NICHT persistiert: Jeder Besuch startet
// bei Level 1, Freischaltungen gelten nur innerhalb der Sitzung.
const unlocked = ref(1)

const currentLevel = computed(() => game8Data.levels[levelIndex.value])
const isLastLevel = computed(() => levelIndex.value === game8Data.levels.length - 1)

// Der eine Button unten (Mock „Schießen“, Kanon-Platz y 942): im Spiel der
// Abschuss, nach geschafftem Level der Spritz zum nächsten Level bzw. — nach
// Level 3 — der Abschluss (Aufklärungs-Screen ist gelöscht).
const ctaLabel = computed(() => {
    if (!levelDone.value) return "Schießen"
    return isLastLevel.value
        ? "Abschließen"
        : `Weiter zu Level ${currentLevel.value.id + 1}`
})

// Slider-Füllung links vom Griff (Mock: orange Track-Füllung bis zum Griff)
const aimFill = computed(() => {
    const pct =
        ((aimDeg.value - game8Data.aimMin) /
            (game8Data.aimMax - game8Data.aimMin)) * 100
    return `${Math.min(100, Math.max(0, pct))}%`
})

function deflectFor(typeId) {
    const table = currentLevel.value.deflect || {}
    const value = table[typeId]
    return typeof value === "number" ? value : 0
}

// ── Toast ──────────────────────────────────────────────────────────────────
// Fehlversuche räumen sich nach 6 s selbst ab (der Toast sitzt über dem
// Slider — sobald der Spieler weiterprobiert, ist die Fläche wieder frei);
// der Erfolgs-Toast bleibt stehen, bis der Button unten weiterklickt.
function setToast(entry) {
    if (toastTimer) {
        clearTimeout(toastTimer)
        toastTimer = null
    }
    toast.value = entry
    if (!levelDone.value) {
        toastTimer = setTimeout(() => {
            toast.value = null
        }, 6000)
    }
}

function clearToast() {
    if (toastTimer) {
        clearTimeout(toastTimer)
        toastTimer = null
    }
    toast.value = null
}

// ── Geometrie ──────────────────────────────────────────────────────────────
// Quadratische Bezier: P0 = Ruheposition der Pfeilspitze, P2 = berechneter
// Treffer, P1 = Kontrollpunkt — der Ablenkungsversatz knickt die Flugbahn
// in die Regel-Richtung.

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

// Pfeil-Sprite zeigt nach oben → Rotation aus Tangente (Rechtsdrehung = positiv)
function tangentAngle(points, t) {
    const { dx, dy } = bezierAt(points, t)
    return (Math.atan2(dx, -dy) * 180) / Math.PI
}

// ── Schießen ───────────────────────────────────────────────────────────────
let rafId = null

function shoot() {
    if (flying.value || levelDone.value) return
    clearToast()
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
    flying.value = true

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
        const direction = end.x >= game8Data.targetX ? "rechts" : "links"
        if (kind === "bull") {
            completeLevel()
            setToast({
                kind: "ok",
                text: `Level ${currentLevel.value.id} geschafft — nach ${attemptsThisLevel.value} ${attemptsThisLevel.value === 1 ? "Versuch" : "Versuchen"}!`,
            })
        } else if (kind === "ring") {
            setToast({
                kind: "fail",
                text: `Ring! Der Pfeil saß ${direction} neben der Mitte.`,
            })
        } else {
            setToast({
                kind: "fail",
                text: `Daneben! ${direction} an der Scheibe vorbei.`,
            })
        }
    }
    rafId = requestAnimationFrame(frame)
}

function completeLevel() {
    levelDone.value = true
    tipOpen.value = false
    const next = Math.min(game8Data.levels.length, levelIndex.value + 2)
    if (next > unlocked.value) {
        unlocked.value = next
    }
}

function onCta() {
    if (levelDone.value) {
        if (isLastLevel.value) finish()
        else nextStep()
        return
    }
    shoot()
}

// ── Navigation ─────────────────────────────────────────────────────────────
function enterLevel(index) {
    if (index < 0 || index >= game8Data.levels.length) return
    if (index + 1 > unlocked.value) return
    levelIndex.value = index
    aimDeg.value = 0
    stuck.value = []
    levelDone.value = false
    attemptsThisLevel.value = 0
    tipOpen.value = false
    clearToast()
    view.value = "play"
}

function startGame() {
    // Einstieg auf dem höchsten freigeschalteten Level
    enterLevel(unlocked.value - 1)
}

function nextStep() {
    enterLevel(levelIndex.value + 1)
}

function finish() {
    emit("completed")
}

function backToIntro() {
    clearToast()
    view.value = "intro"
}

// Regler bewegt: Die Rückmeldung des letzten Schusses ist veraltet
function onAimInput() {
    if (!levelDone.value) clearToast()
}

function toggleTip() {
    tipOpen.value = !tipOpen.value
}

onBeforeUnmount(() => {
    if (rafId !== null) cancelAnimationFrame(rafId)
    if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
    <div class="game8-root mini-game-box">
        <!-- ══ Startscreen („Der Schießstand“) ══ -->
        <div v-if="view === 'intro'" class="game8-overview">
            <StartTitle :text="game8Data.title" />

            <Game8StartArt class="game8-art" />

            <TaskBox :label="game8Data.task.label" :text="game8Data.task.text" />

            <StartButton @click="startGame">
                Los geht’s
            </StartButton>
        </div>

        <!-- ══ Spiel: 1:1-Bühne nach Mock figcraft://node/6093 — alles in
             einem 16:9-View, nichts scrollt ══ -->
        <div v-else-if="view === 'play'" class="game8-play">
            <button type="button" class="game8-back" @click="backToIntro">
                ← zur Intro
            </button>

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
                    Level {{ level.id }}
                </button>
            </div>

            <!-- Versuche-Zähler (Mock: „Versuche: 0“, oben mittig) -->
            <p class="game8-attempts">Versuche: {{ attemptsThisLevel }}</p>

            <!-- Schießbahn: Zielscheibe + Pfeile als Sketch-SVG. Der Pfeil
                 steht in Ruheposition unter der Scheibe; beim Schuss fliegt er
                 entlang der berechneten Kurve und bleibt als steckender Pfeil
                 an der Trefferposition stehen (bewusst OHNE Winkel-Anzeige:
                 der Regler soll nicht als Winkelsteuerung erkennbar sein). -->
            <svg
                class="game8-svg"
                :viewBox="`0 0 ${game8Data.viewW} ${game8Data.viewH}`"
                role="img"
                aria-label="Zielscheibe mit Pfeil"
            >
                <defs>
                    <!-- Sketch-Pfeil (Mock „pfeil-klein“, Spitze oben):
                         gelbe Fläche, blaue Outline, leicht wackelige Kanten -->
                    <g id="game8-arrow-shape">
                        <path
                            d="M 0 0 L 3.4 21.5 Q 0.2 20.6 -3.2 20.9 Z"
                            fill="#ffcc73"
                            stroke="#0b27c6"
                            stroke-width="1.6"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M -7 21 L 7 20.6 L 7.2 85 L -7.1 85.4 Z"
                            fill="#ffcc73"
                            stroke="#0b27c6"
                            stroke-width="1.6"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M -7 85 C -13 92 -18 103 -17.4 119 C -13 114 -9.5 111 -7 110.5 Z"
                            fill="#ffcc73"
                            stroke="#0b27c6"
                            stroke-width="1.6"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M 7 85 C 13 92 18 103 17.4 119 C 13 114 9.5 111 7 110.5 Z"
                            fill="#ffcc73"
                            stroke="#0b27c6"
                            stroke-width="1.6"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M -2.6 110.5 L 2.6 110.3 L 2.4 119.4 L -2.5 119.6 Z"
                            fill="#ffcc73"
                            stroke="#0b27c6"
                            stroke-width="1.6"
                            stroke-linejoin="round"
                        />
                    </g>
                </defs>

                <!-- Zielscheibe (Mock „zielscheibe“: fünf handgesetzte Kreise,
                     bewusst minimal gegeneinander versetzt) -->
                <g fill="none" stroke="#0b27c6" stroke-width="2">
                    <ellipse :cx="game8Data.targetX + 2" :cy="game8Data.targetY" rx="210" ry="206" />
                    <ellipse :cx="game8Data.targetX - 1" :cy="game8Data.targetY - 1" rx="163.3" ry="158.4" transform="rotate(-1.5 955 395)" />
                    <ellipse :cx="game8Data.targetX + 0.5" :cy="game8Data.targetY + 0.5" rx="118.3" ry="114" transform="rotate(1 956.5 396.5)" />
                    <ellipse :cx="game8Data.targetX - 2" :cy="game8Data.targetY + 1" rx="73.9" ry="67.9" transform="rotate(-2 954 397)" />
                    <ellipse :cx="game8Data.targetX" :cy="game8Data.targetY - 0.5" rx="20.6" ry="20.2" />
                    <!-- Sketch-Ticks: kurze Versatzstriche wie im Mock -->
                    <line :x1="game8Data.targetX + 205" :y1="game8Data.targetY - 26" :x2="game8Data.targetX + 212" :y2="game8Data.targetY - 28" />
                    <line :x1="game8Data.targetX - 206" :y1="game8Data.targetY + 17" :x2="game8Data.targetX - 213" :y2="game8Data.targetY + 20" />
                    <line :x1="game8Data.targetX - 6" :y1="game8Data.targetY - 207" :x2="game8Data.targetX - 4" :y2="game8Data.targetY - 214" />
                    <line :x1="game8Data.targetX + 161" :y1="game8Data.targetY + 117" :x2="game8Data.targetX + 166" :y2="game8Data.targetY + 122" />
                    <line :x1="game8Data.targetX - 155" :y1="game8Data.targetY - 127" :x2="game8Data.targetX - 160" :y2="game8Data.targetY - 132" />
                    <line :x1="game8Data.targetX + 112" :y1="game8Data.targetY - 1" :x2="game8Data.targetX + 118" :y2="game8Data.targetY" />
                    <line :x1="game8Data.targetX - 71" :y1="game8Data.targetY - 62" :x2="game8Data.targetX - 75" :y2="game8Data.targetY - 66" />
                    <line :x1="game8Data.targetX + 5" :y1="game8Data.targetY - 19" :x2="game8Data.targetX + 6" :y2="game8Data.targetY - 24" />
                </g>
                <circle :cx="game8Data.targetX" :cy="game8Data.targetY - 0.5" r="3" fill="#0b27c6" />

                <!-- Steckende Pfeile (berechnete Trefferpositionen) -->
                <g
                    v-for="(hit, index) in stuck"
                    :key="index"
                    class="game8-arrow"
                    :transform="`translate(${hit.x} ${hit.y}) rotate(${hit.angle})`"
                >
                    <use href="#game8-arrow-shape" xlink:href="#game8-arrow-shape" />
                </g>

                <!-- Fliegender Pfeil (Animation entlang berechneter Kurve) -->
                <g v-if="flyingArrow" class="game8-arrow flying">
                    <g
                        :transform="`translate(${flyingArrow.x} ${flyingArrow.y}) rotate(${flyingArrow.angle})`"
                    >
                        <use href="#game8-arrow-shape" xlink:href="#game8-arrow-shape" />
                    </g>
                </g>

                <!-- Ziel-Pfeil in Ruheposition (Mock: unter der Scheibe) -->
                <g v-if="!flying" :transform="`translate(${game8Data.bowX} ${game8Data.bowY})`">
                    <use href="#game8-arrow-shape" xlink:href="#game8-arrow-shape" />
                </g>
            </svg>

            <!-- Pfeilwahl: drei farbige Kacheln (Mock: 60×45-Rechtecke),
                 der geflogene Pfeil sieht immer gleich aus -->
            <div class="game8-types" role="group" aria-label="Pfeil wählen">
                <button
                    v-for="type in game8Data.arrowTypes"
                    :key="type.id"
                    type="button"
                    class="game8-type"
                    :class="{ selected: arrowType === type.id }"
                    :style="{ '--type-color': type.color }"
                    :disabled="flying || levelDone"
                    :aria-label="type.label"
                    @click="arrowType = type.id"
                ></button>
            </div>

            <!-- Abschusswinkel-Regler (Mock: Track 614×12 an y 871, orange
                 Füllung bis zum runden Griff) -->
            <input
                id="game8-aim"
                class="game8-aim"
                v-model.number="aimDeg"
                type="range"
                aria-label="Abschusswinkel"
                :min="game8Data.aimMin"
                :max="game8Data.aimMax"
                step="1"
                :disabled="flying || levelDone"
                :style="{ '--aim-fill': aimFill }"
                @input="onAimInput"
            />

            <!-- Rückmeldung nach dem Schuss (ui/FeedbackToast) -->
            <div v-if="toast" class="game8-toast-slot">
                <FeedbackToast :kind="toast.kind" :text="toast.text" />
            </div>

            <!-- Ein Button unten (Mock „Schießen“): Abschuss, danach der
                 Sprung zum nächsten Level bzw. der Abschluss -->
            <BaseButton
                class="game8-cta"
                variant="primary"
                size="md"
                :disabled="flying"
                @click="onCta"
            >
                {{ ctaLabel }}
            </BaseButton>

            <!-- KI-Hilfe: die Experten-KI analysiert die Messreihe (Mock:
                 Outline-Button unten rechts, Bubble klappt nach oben) -->
            <div class="game8-tip-row">
                <TipToggle :open="tipOpen" @click="toggleTip" />
                <TipBox v-if="tipOpen" class="game8-tip-pop" :text="currentLevel.tip" />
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
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
   Der Startscreen-Titel kommt als ui/StartTitle mit eigenen
   cqh-Werten (700/-0.1cqh) und ist ausgenommen. */
.game8-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 600;
    letter-spacing: -0.3px;
}

/* ── Startscreen: 1:1-Bühne wie bei Game 2/3/4/6/7/9/10 ──
   Alle Positionen sind Prozentwerte des Figma-Frames (1920×1080),
   Maße und Typografie hängen an cqh (1 cqh = 1 % der Bühnenhöhe =
   10,8 Frame-px). Die Obergrenze folgt dem Game-8-Root (zoom 1.05),
   damit nichts scrollt. */
.game8-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.05);
    container-type: size;
    text-align: center;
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

/* ── Spiel-Bühne: Mock figcraft://node/6093 (1920×1080) ──
   Wie Game 9/10 eine cqh-Bühne (1 cqh = 1 % der Bühnenhöhe =
   10,8 Mock-px): Versuche-Zähler, Seitennavi, Scheibe, Pfeilwahl,
   Slider, Toast, CTA und KI-Hilfe stehen an ihren Mock-Positionen —
   alles passt in einen View, nichts scrollt. */
.game8-play {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1080;
    max-height: calc(calc(100vh - 28px) / 1.05);
    max-width: calc(calc(calc(100vh - 28px) / 1.05) * 1.77778);
    margin: 0 auto;
    container-type: size;
}

/* „← zur Intro“ (Mock: schlichter oranger Text, links) */
.game8-back {
    position: absolute;
    top: 19.259cqh; /* 208/10,8 */
    left: 18.148cqh; /* 196/10,8 */
    padding: 0;
    border: none;
    background: none;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.222cqh; /* 24/10,8 */
    line-height: 1;
    letter-spacing: -0.01em;
    color: var(--pp-accent);
    cursor: pointer;
}

/* Level-Labels links (Mock: x 242, Zeilen an y 324/384/444 — gleiche
   Säule wie Game 9): aktiv orange, gesperrt grau */
.game8-level-chips {
    position: absolute;
    top: 30cqh; /* 324/10,8 */
    left: 22.407cqh; /* 242/10,8 */
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3.704cqh; /* 60 px zwischen den Labels (Zeile 20 px) */
}

.game8-chip {
    padding: 0;
    border: none;
    background: none;
    color: #b45a33;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.222cqh; /* 24 px */
    line-height: 1.852cqh; /* Mock-Zeilenhöhe 20 px */
    cursor: pointer;
}

.game8-chip:hover:not(:disabled) {
    color: var(--pp-accent);
}

.game8-chip.current {
    color: var(--pp-accent);
}

.game8-chip.locked {
    color: #a6a6a6;
    cursor: not-allowed;
}

/* Versuche-Zähler (Mock: y 85, exakt mittig, 30 px Bold, #2b2b2b) */
.game8-attempts {
    position: absolute;
    top: 7.87cqh; /* 85/10,8 */
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.778cqh; /* 30/10,8 */
    line-height: 1.4; /* Mock-Zeile 42 px */
    color: #2b2b2b;
}

/* ── Schießbahn-Grafik: füllt die ganze Bühne, rein dekorativ ── */
.game8-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.game8-arrow.flying {
    filter: drop-shadow(0 3px 4px rgba(74, 56, 46, 0.25));
}

/* ── Pfeilwahl: drei Farbkacheln (Mock: 60×45 an y 799, Spaltenabstand
   13 px) — ausgewählt = gefüllt ── */
.game8-types {
    position: absolute;
    top: 73.981cqh; /* 799/10,8 */
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 1.204cqh; /* 13/10,8 */
}

.game8-type {
    width: 5.556cqh; /* 60/10,8 */
    height: 4.167cqh; /* 45/10,8 */
    padding: 0;
    background: #fff;
    border: 0.185cqh solid var(--type-color); /* 2 px */
    cursor: pointer;
}

.game8-type:hover:not(:disabled) {
    box-shadow: 0 0.278cqh 0.741cqh rgba(74, 56, 46, 0.18);
}

.game8-type.selected {
    background: var(--type-color);
}

.game8-type:disabled {
    cursor: default;
}

/* ── Abschusswinkel-Regler (Mock: Track 614×12 an y 871–883, orange
   Füllung bis zum runden 20-px-Griff „Ellipse 61“ an y 866) ── */
.game8-aim {
    position: absolute;
    top: 80.093cqh; /* (877−10)/10,8 — Griffmittelpunkt auf Track-Mitte 877 */
    left: 50%;
    transform: translateX(-50%);
    width: 56.852cqh; /* 614/10,8 */
    height: 1.852cqh; /* 20/10,8 — Kasten = Griff, Track darinnen */
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    cursor: pointer;
}

.game8-aim::-webkit-slider-runnable-track {
    height: 1.111cqh; /* 12/10,8 */
    border-radius: 999px;
    background: linear-gradient(
        to right,
        var(--pp-accent) var(--aim-fill, 50%),
        #eaeaea var(--aim-fill, 50%)
    );
}

.game8-aim::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 1.852cqh; /* 20/10,8 */
    height: 1.852cqh;
    margin-top: -0.371cqh; /* (12−20)/2 — Griff zentriert auf dem Track */
    border: none;
    border-radius: 50%;
    background: var(--pp-accent);
}

.game8-aim::-moz-range-track {
    height: 1.111cqh;
    border-radius: 999px;
    background: #eaeaea;
}

.game8-aim::-moz-range-progress {
    height: 1.111cqh;
    border-radius: 999px;
    background: var(--pp-accent);
}

.game8-aim::-moz-range-thumb {
    width: 1.852cqh;
    height: 1.852cqh;
    border: none;
    border-radius: 50%;
    background: var(--pp-accent);
}

.game8-aim:disabled {
    opacity: 0.45;
    cursor: default;
}

/* Rückmelde-Toast nach dem Schuss (ui/FeedbackToast, Mock-Format wie
   Game 9/10: 450×49-Pille an y 866, zentriert) — liegt über dem Slider
   und räumt sich bei Fehlversuchen nach 6 s selbst ab */
.game8-toast-slot {
    position: absolute;
    top: 80.185cqh; /* 866/10,8 */
    left: 50%;
    transform: translateX(-50%);
    max-width: 96%;
    z-index: 5;
}

/* Ein Button unten auf dem Kanon-Platz (Mock „Schießen“: y 942, 79 px
   hoch, 28 px Extra Bold) — im geschafften Zustand „Weiter zu Level N“
   bzw. „Abschließen“. Zentrierung über left/right + margin — kein
   translateX, sonst springt der Button beim Hover-Lift seitlich. */
.game8-play > .game8-cta {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    left: 0;
    right: 0;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    height: 7.315cqh; /* 79 px */
    padding: 0 3.7cqh; /* 40 px */
    font-size: 2.593cqh; /* 28 px */
    border-radius: 999px;
}

/* KI-Hilfe (ui/TipToggle, Mock: Outline-Button 173×79 unten rechts an
   y 942) + Bubble, die nach oben aufklappt. TipBox misst selbst in
   cqh — der Bühnen-Container (.game8-play) liefert den Maßstab. */
.game8-tip-row {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    right: 5cqh; /* (1920−1866)/10,8 */
}

.game8-tip-pop {
    position: absolute;
    bottom: calc(100% + 0.9cqh);
    right: 0;
    z-index: 5;
    width: 51.85cqh; /* 560/10,8 */
}
</style>
