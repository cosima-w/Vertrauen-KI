<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BackButton from "@/components/ui/BackButton.vue"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import TipBox from "@/components/ui/TipBox.vue"
import Game10StartArt from "./Game10StartArt.vue"
import { game10Data } from "@/data/games/game10"
// Blauer Haken (Check-circle) aus FigCraft (Node 209) für Lampen/Zonen-Marker
import checkCircleUrl from "@/assets/icons/check-circle.svg"

// Mini-Game 10 „Bilderkennung": Ein Hundebild ist vollständig schwarz
// verdeckt. Die drei Taschenlampen (Taschenlampen-Effekt, umgesetzt als
// SVG-Maske mit radialen Gradienten) werden frei positioniert und per
// „Absenden“ geprüft — erst dann wird aufgedeckt, welche der großzügigen
// Treffer-Zonen (Nase, Ohren, Fell) getroffen wurden. Nichts geht von
// selbst beim Vorbeifahren verloren: Suchen → Positionieren → Absenden.
//
// Bild: images/game10/dog.jpg — Pexels-Foto aus dem Mock
// figcraft://node/5882 (Nutzer-Freigabe, 15.12.2026).

const emit = defineEmits(["completed"])

const view = ref("intro")
const levelDone = ref(false)

const scene = game10Data.scene

// ── Bild-Probe: existiert die Lampen-Illustration, wird sie benutzt ──
const flashOk = ref(undefined) // Taschenlampen-Illustration

function probeFile(file, target) {
    const probe = new Image()
    probe.onload = () => {
        target.value = true
    }
    probe.onerror = () => {
        target.value = false
    }
    probe.src = file
}

onMounted(() => {
    probeFile(scene.flashFile, flashOk)
})

// ── Lichtkreise ────────────────────────────────────────────────────────────
const lamps = ref(
    scene.lamps.map((lamp) => ({
        x: lamp.x * scene.viewW,
        y: lamp.y * scene.viewH,
    })),
)
const dragging = ref(null) // Index des gezogenen Kreises
const lockedLamps = ref([]) // Kreise, die eine Zone gefunden haben (Fund-Lock)
const stageRef = ref(null)

// Zielzonen mit großzügigen Treffer-Kreisen (in ViewBox-Pixeln)
const zones = scene.zones.map((zone) => ({
    ...zone,
    areas: zone.areas.map((area) => ({
        ...area,
        px: area.x * scene.viewW,
        py: area.y * scene.viewH,
    })),
}))

const foundIds = ref([])
const foundMarkers = ref({}) // zoneId → {x, y}: Trefferposition (Puls-Ring + Haken)
const attempts = ref(0) // „Absenden“-Klicks
const tipOpen = ref(false)

const foundCount = computed(() => foundIds.value.length)
const isFound = (zone) => foundIds.value.includes(zone.id)
const isLocked = (index) => lockedLamps.value.includes(index)

// ── Lichtkegel: Geometrie aus dem Lampenradius berechnet. Lokale
// Koordinaten (Kreismittelpunkt = Ursprung, Lampe schient von schräg
// oben links): Der Kegel beginnt am Lampenkopf und läuft so lang und breit
// in den Leuchtkreis hinein, dass beide nahtlos ineinander übergehen.
function coneGeometry() {
    const radius = scene.lampRadius
    const s = Math.SQRT1_2 // 45°-Richtung (diagonal)
    // Richtung der Lampe (von oben links auf den Kreis)
    const dir = { x: -s, y: -s }
    // Senkrechte dazu
    const perp = { x: s, y: -s }
    // Kopf der Lampe: kurz vor dem Kreisrand
    const headDist = radius + 8
    const head = { x: dir.x * headDist, y: dir.y * headDist }
    // Kegelende: tief im Leuchtkreis, fast so breit wie der Kreis
    const endDist = radius * 0.3
    const end = { x: dir.x * endDist, y: dir.y * endDist }
    const halfEnd = radius * 0.92
    const halfHead = 8
    const points = [
        [head.x + perp.x * halfHead, head.y + perp.y * halfHead],
        [end.x + perp.x * halfEnd, end.y + perp.y * halfEnd],
        [end.x - perp.x * halfEnd, end.y - perp.y * halfEnd],
        [head.x - perp.x * halfHead, head.y - perp.y * halfHead],
    ]
    return {
        points: points.map((point) => point.map((v) => v.toFixed(1)).join(",")).join(" "),
        gradient: {
            x1: head.x.toFixed(1),
            y1: head.y.toFixed(1),
            x2: end.x.toFixed(1),
            y2: end.y.toFixed(1),
        },
    }
}

const cone = coneGeometry()

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value))
}

function sceneCoords(event) {
    const rect = stageRef.value.getBoundingClientRect()
    return {
        x: ((event.clientX - rect.left) / rect.width) * scene.viewW,
        y: ((event.clientY - rect.top) / rect.height) * scene.viewH,
    }
}

function moveLamp(index, point) {
    // Gefundene Lampen sind eingefroren und können in keinem
    // Codepfad mehr verschoben werden
    if (isLocked(index)) return
    const copy = [...lamps.value]
    copy[index] = {
        x: clamp(point.x, 0, scene.viewW),
        y: clamp(point.y, 0, scene.viewH),
    }
    lamps.value = copy
}

// ── „Absenden“: Erst der Klick wertet aus. Eine Lampe trifft eine Zone,
// wenn ihre MITTE in einem der großzügigen Treffer-Kreise liegt (Ohren:
// ein Kreis pro Ohr, Fell: mehrere Kreise — „überall korrekt“). Getroffene
// Zonen leuchten dauerhaft (Loch in der Maske + Marker), die zugehörige
// Lampe friert an der Fundposition ein; die übrigen bleiben frei beweglich.
function lampHitsZone(lamp, zone) {
    return zone.areas.some(
        (area) => Math.hypot(lamp.x - area.px, lamp.y - area.py) <= area.r,
    )
}

function submitAnswer() {
    if (levelDone.value) return
    attempts.value++
    const locked = [...lockedLamps.value]
    const markers = { ...foundMarkers.value }
    const hits = []
    zones.forEach((zone) => {
        if (foundIds.value.includes(zone.id)) return
        const lampIndex = lamps.value.findIndex(
            (lamp, index) => !locked.includes(index) && lampHitsZone(lamp, zone),
        )
        if (lampIndex === -1) return
        const lamp = lamps.value[lampIndex]
        const area = zone.areas.find(
            (a) => Math.hypot(lamp.x - a.px, lamp.y - a.py) <= a.r,
        )
        hits.push(zone.id)
        locked.push(lampIndex)
        markers[zone.id] = { x: area.px, y: area.py }
    })
    if (hits.length) {
        foundIds.value = [...foundIds.value, ...hits]
        lockedLamps.value = locked
        foundMarkers.value = markers
    }
    if (foundIds.value.length === zones.length) {
        completeLevel()
    }
}

// Statuszeile: Phase abhängig von Versuchen und Funden
const statusText = computed(() => {
    if (attempts.value === 0) {
        return "Noch dunkel — bewege die drei Taschenlampen und klicke auf „Absenden“!"
    }
    if (foundCount.value === 0) {
        return `Leider leer — setz die Lampen über die vermuteten Merkmale und klicke erneut! (Versuche: ${attempts.value})`
    }
    return `${foundCount.value} von ${zones.length} Bereichen leuchten — verschiebe die übrigen Lampen und klicke erneut! (Versuche: ${attempts.value})`
})

// KI-Tipp (wie in Game 2): Nach zu vielen Fehlversuchen kommt die
// KI-Stimme von selbst mit einem Hinweis
const tipVisible = computed(
    () => !levelDone.value && attempts.value >= (scene.tipAfterAttempts ?? 2),
)

function toggleTip() {
    tipOpen.value = !tipOpen.value
}

// Pointer-Logik: Anfassen innerhalb eines (noch freien) Kreises greift genau
// diesen und zieht ihn. Klick auf eine leere Fläche macht nichts.
function onStagePointerDown(event) {
    if (levelDone.value || dragging.value !== null) return
    event.preventDefault()
    const point = sceneCoords(event)
    let target = -1
    let best = Infinity
    lamps.value.forEach((lamp, index) => {
        if (isLocked(index)) return
        const distance = Math.hypot(lamp.x - point.x, lamp.y - point.y)
        if (distance <= scene.lampRadius * 0.9 && distance < best) {
            best = distance
            target = index
        }
    })
    if (target === -1) return
    dragging.value = target
    moveLamp(target, point)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerUp)
}

function onPointerMove(event) {
    if (dragging.value === null) return
    moveLamp(dragging.value, sceneCoords(event))
}

function onPointerUp() {
    dragging.value = null
    detachPointerListeners()
}

function detachPointerListeners() {
    window.removeEventListener("pointermove", onPointerMove)
    window.removeEventListener("pointerup", onPointerUp)
    window.removeEventListener("pointercancel", onPointerUp)
}

// ── Fortschritt / Navigation ───────────────────────────────────────────────
function completeLevel() {
    levelDone.value = true
}

function startGame() {
    resetRound()
    view.value = "play"
}

// Neue Runde (auch nach Rücksprung zum Intro): Lampen, Funde und
// Versuche zurücksetzen
function resetRound() {
    lamps.value = scene.lamps.map((lamp) => ({
        x: lamp.x * scene.viewW,
        y: lamp.y * scene.viewH,
    }))
    lockedLamps.value = []
    foundIds.value = []
    foundMarkers.value = {}
    attempts.value = 0
    tipOpen.value = false
    levelDone.value = false
}

function finish() {
    emit("completed")
}

function backToIntro() {
    view.value = "intro"
}

onBeforeUnmount(detachPointerListeners)
</script>

<template>
    <div class="game10-root mini-game-box">
        <!-- ══ Startscreen („Licht ins Dunkel“) ══ -->
        <div v-if="view === 'intro'" class="game10-overview">
            <StartTitle :text="game10Data.title" />

            <Game10StartArt class="game10-art" />

            <TaskBox :label="game10Data.task.label" :text="game10Data.task.text" />

            <StartButton @click="startGame">
                Los geht’s
            </StartButton>
        </div>

        <!-- ══ Spiel ══ -->
        <div v-else-if="view === 'play'" class="game-screen game10-play">
            <div class="game10-header-row">
                <BackButton label="Intro" @click="backToIntro" />
            </div>

            <h2>Woran erkennt eine KI Objekte?</h2>
            <p class="game10-task">
                Bewege die drei Taschenlampen und decke die Bereiche auf, an denen eine KI
                wichtige Merkmale im Bild findet. Klicke danach auf „Absenden“.
            </p>

            <div class="game10-stage" :class="{ done: levelDone }">
                <svg
                    ref="stageRef"
                    class="game10-svg"
                    :class="{ grabbing: dragging !== null }"
                    :viewBox="`0 0 ${scene.viewW} ${scene.viewH}`"
                    role="img"
                    aria-label="Schwarz verdecktes Hundebild mit drei verschiebbaren Taschenlampen"
                    @pointerdown="onStagePointerDown"
                >
                    <defs>
                        <!-- Maske: überall weiß (Bild verdeckt), Löcher = Lichtkreise -->
                        <mask :id="'game10-lamp-mask'">
                            <rect
                                :width="scene.viewW"
                                :height="scene.viewH"
                                fill="#fff"
                            />
                            <circle
                                v-for="(lamp, index) in lamps"
                                :key="'lamp-' + index"
                                :cx="lamp.x"
                                :cy="lamp.y"
                                :r="scene.lampRadius"
                                :fill="`url(#game10-lamp-hole)`"
                            />
                        </mask>
                        <radialGradient id="game10-lamp-hole">
                            <stop offset="0" stop-color="#000" />
                            <stop offset="0.5" stop-color="#000" />
                            <stop offset="1" stop-color="#fff" />
                        </radialGradient>
                        <!-- Lichtkegel: vom Lampenkopf in den Leuchtkreis
                             hinein (Geometrie aus dem Lampenradius berechnet,
                             lokale Koordinaten: Kreismittelpunkt = Ursprung) -->
                        <polygon
                            id="game10-cone"
                            :points="cone.points"
                        />
                        <linearGradient
                            id="game10-cone-grad"
                            gradientUnits="userSpaceOnUse"
                            :x1="cone.gradient.x1"
                            :y1="cone.gradient.y1"
                            :x2="cone.gradient.x2"
                            :y2="cone.gradient.y2"
                        >
                            <stop offset="0" stop-color="#fff2dc" stop-opacity="0.55" />
                            <stop offset="0.6" stop-color="#fff2dc" stop-opacity="0.3" />
                            <stop offset="1" stop-color="#fff2dc" stop-opacity="0" />
                        </linearGradient>
                    </defs>

                    <!-- Hundebild (Pexels-Foto aus dem Mock, vollständig
                         vom schwarzen Schleier verdeckt) -->
                    <image
                        :href="scene.file"
                        :xlink:href="scene.file"
                        :width="scene.viewW"
                        :height="scene.viewH"
                        preserveAspectRatio="none"
                    />

                    <!-- Dunkle Deckschicht mit den drei Lichtkreis-Löchern -->
                    <rect
                        class="game10-dark"
                        :width="scene.viewW"
                        :height="scene.viewH"
                        fill="#0a0705"
                        :mask="`url(#game10-lamp-mask)`"
                    />

                    <!-- Taschenlampe + Lichtkegel pro Lichtkreis -->
                    <g v-for="(lamp, index) in lamps" :key="'flash-' + index" pointer-events="none">
                        <polygon
                            :points="cone.points"
                            fill="url(#game10-cone-grad)"
                            :transform="`translate(${lamp.x} ${lamp.y})`"
                        />
                        <g :transform="`translate(${lamp.x} ${lamp.y}) rotate(45)`">
                            <!-- Eigene Illustration: horizontal, Kopf nach rechts,
                                 wird um 45° in den Kegel gekippt -->
                            <image
                                v-if="flashOk"
                                :href="scene.flashFile"
                                :xlink:href="scene.flashFile"
                                :x="-(scene.lampRadius + 70)"
                                y="-15"
                                width="64"
                                height="30"
                                preserveAspectRatio="xMidYMid meet"
                            />
                            <!-- Fallback: gezeichnete Taschenlampe -->
                            <template v-else>
                                <!-- Lampenkopf (orange Ring + Leuchtlinse) -->
                                <rect
                                    :x="-(scene.lampRadius + 11)"
                                    y="-14"
                                    width="9"
                                    height="28"
                                    rx="3"
                                    fill="#e0673c"
                                />
                                <circle
                                    :cx="-(scene.lampRadius + 2)"
                                    cy="0"
                                    r="6"
                                    fill="#fff3d6"
                                />
                                <!-- Gehäuse mit Grip-Rillen -->
                                <rect
                                    :x="-(scene.lampRadius + 55)"
                                    y="-10"
                                    width="44"
                                    height="20"
                                    rx="7"
                                    fill="#4a382e"
                                />
                                <rect
                                    :x="-(scene.lampRadius + 49)"
                                    y="-10"
                                    width="3"
                                    height="20"
                                    fill="rgba(255, 255, 255, 0.18)"
                                />
                                <rect
                                    :x="-(scene.lampRadius + 41)"
                                    y="-10"
                                    width="3"
                                    height="20"
                                    fill="rgba(255, 255, 255, 0.18)"
                                />
                            </template>
                        </g>
                    </g>

                    <!-- Lichtkreis-Ringe + Nummern (Hinweis, was greifbar ist).
                         Gefundene Lampen sind eingefroren (durchgezogener Ring,
                         ohne Füllung) — der blaue Check-circle sitzt am
                         Treffer-Marker der Zone. -->
                    <g v-for="(lamp, index) in lamps" :key="'ring-' + index" pointer-events="none">
                        <circle
                            :cx="lamp.x"
                            :cy="lamp.y"
                            :r="scene.lampRadius"
                            fill="none"
                            :stroke="isLocked(index) ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.28)'"
                            stroke-width="2"
                            :stroke-dasharray="isLocked(index) ? undefined : '5 7'"
                        />
                        <!-- Freie Lampen: Nummern-Kreis. Verriegelte Lampen bleiben
                             ohne Füllung "eingefroren" (der durchgezogene Ring genügt) —
                             der blaue Haken sitzt am Zonen-Marker. -->
                        <template v-if="!isLocked(index)">
                            <circle
                                :cx="lamp.x"
                                :cy="lamp.y"
                                r="13"
                                fill="rgba(255, 255, 255, 0.85)"
                            />
                            <text
                                :x="lamp.x"
                                :y="lamp.y + 5"
                                text-anchor="middle"
                                font-size="15"
                                font-weight="bold"
                                fill="#e0673c"
                            >{{ index + 1 }}</text>
                        </template>
                    </g>

                    <!-- Gefundene Zonen: blauer Puls-Ring + Check-circle-Icon
                         an der Trefferposition (auch wenn die Lampe später
                         weggeklickt wirkt — das Loch bleibt in der Maske) -->
                    <g v-for="zone in zones" :key="'zone-' + zone.id" pointer-events="none">
                        <g v-if="foundMarkers[zone.id]">
                            <circle
                                class="game10-marker-pulse"
                                :cx="foundMarkers[zone.id].x"
                                :cy="foundMarkers[zone.id].y"
                                r="30"
                                fill="rgba(11, 39, 198, 0.16)"
                                stroke="#0b27c6"
                                stroke-width="3"
                            />
                            <!-- Haken als Check-circle-Icon (FigCraft Node 209) -->
                            <image
                                :href="checkCircleUrl"
                                :xlink:href="checkCircleUrl"
                                :x="foundMarkers[zone.id].x - 14"
                                :y="foundMarkers[zone.id].y - 14"
                                width="28"
                                height="28"
                            />
                        </g>
                    </g>
                </svg>

                <!-- Fund-Checkliste (Zonen bleiben geheim — Auflösung im Debrief) -->
                <div class="game10-zones">
                    <span
                        v-for="(zone, index) in zones"
                        :key="zone.id"
                        class="game10-zone-chip"
                        :class="{ found: isFound(zone) }"
                    >
                        {{ isFound(zone) ? "✓" : "○" }} Geheimbereich {{ index + 1 }}
                    </span>
                </div>
            </div>

            <p v-if="!levelDone" class="game10-status">{{ statusText }}</p>

            <!-- KI-Tipp (wie in Game 2): kommt nach zu vielen Fehlversuchen -->
            <div v-if="tipVisible" class="game10-tip-row">
                <button
                    type="button"
                    class="game10-tip-toggle"
                    :class="{ open: tipOpen }"
                    :aria-expanded="tipOpen"
                    @click="toggleTip"
                >
                    KI-Tipp
                </button>
                <TipBox v-if="tipOpen" class="game10-tip-pop" :text="scene.tip.text" />
            </div>

            <!-- „Absenden“: Positionen prüfen (Mock: kanonischer CTA mittig
                 unter dem Bild, figcraft://node/5882) -->
            <div v-if="!levelDone" class="game10-actions">
                <BaseButton class="game10-cta" variant="primary" size="md" @click="submitAnswer">
                    Absenden
                </BaseButton>
            </div>

            <!-- Alle gefunden: Auflösung mit Fade-out der dunklen Fläche -->
            <div v-if="levelDone" class="game10-level-done game10-level-done--flow">
                <strong>✅ Alle {{ zones.length }} Bereiche gefunden!</strong>
                <p class="game10-question">🔍 {{ scene.question }}</p>
                <p><strong class="game10-answer">{{ scene.answer }}</strong></p>
                <p>{{ scene.explain }}</p>
                <BaseButton class="game10-cta" variant="primary" size="md" @click="finish">
                    Weiter
                </BaseButton>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game10-root {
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
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
   Der Startscreen-Titel kommt als ui/StartTitle mit eigenen
   cqh-Werten (700/-0.1cqh) und ist ausgenommen. */
.game10-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 600;
    letter-spacing: -0.3px;
}

.game10-cta {
    margin-top: 14px;
}

/* ── Startscreen: 1:1-Bühne wie bei Game 2/3/4/6/7/8/9 ──
   Alle Positionen sind Prozentwerte des Figma-Frames (1920×1080),
   Maße und Typografie hängen an cqh (1 cqh = 1 % der Bühnenhöhe =
   10,8 Frame-px). Die Obergrenze folgt dem Game-10-Root (zoom 1.05),
   damit nichts scrollt. */
.game10-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.05);
    container-type: size;
    text-align: center;
}

/* Titel, Aufgabenkasten und Start-CTA: ui/StartTitle, ui/TaskBox,
   ui/StartButton (Kanon-Positionen wie in allen Games). */

/* Illustration: Artboard 1246×400 des Nutzer-SVGs, im Frame 1:1
   (top 197, exakt mittig — Frame-PNG-Vermessung: schwarze Fläche
   x 614..1301 / y 197..592, Taschenlampe x 348..595) */
.game10-overview .game10-art {
    position: absolute;
    top: 18.241%; /* 197/1080 */
    left: 50%;
    transform: translateX(-50%);
    width: 115.37cqh; /* 1246/10,8 */
    height: 37.037cqh; /* 400/10,8 */
}



.game10-intro-text {
    max-width: 640px;
    margin: 0 auto;
}

.game10-intro-text :deep(strong) {
    color: var(--pp-accent);
}

.game10-howto {
    display: flex;
    flex-direction: column;
    gap: 5px;
    max-width: 520px;
    margin: 12px auto 0;
    padding: 10px 14px;
    border: 1px solid var(--pp-pill);
    border-radius: 12px;
    background: #ffece3;
    text-align: left;
    font-size: 13.5px;
}

.game10-intro-hint {
    color: #8a7a70;
    font-size: 13.5px;
    margin: 10px auto 0;
}

.game10-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 26px;
    margin-bottom: 10px;
}

/* Spiel-Ansicht ohne Zähler: Zurück-Pille bleibt rechts (stand vorher
   neben „Gefunden …“) */
.game10-header-row:last-child {
    justify-content: flex-end;
}

.game10-task {
    max-width: 680px;
    margin: 0 auto 12px;
    font-size: 14px;
}

/* ── Szene ── */
.game10-stage {
    max-width: 850px;
    margin: 0 auto;
    border: 1px solid var(--pp-pill);
    border-radius: 20px; /* Mock figcraft://node/5882 */
    background: #0a0705;
    overflow: hidden;
}

.game10-svg {
    display: block;
    width: 100%;
    height: auto;
    cursor: crosshair;
    touch-action: none;
    user-select: none;
}

.game10-svg.grabbing {
    cursor: grabbing;
}

.game10-dark {
    pointer-events: none;
    /* Beim Auflösen blendet die dunkle Fläche langsam transparent */
    transition: opacity 2.4s ease;
}

.game10-stage.done .game10-dark {
    opacity: 0;
}

.game10-marker-pulse {
    animation: game10-pulse 1.6s ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: center;
}

@keyframes game10-pulse {
    0%,
    100% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.15);
        opacity: 0.75;
    }
}

/* Fund-Checkliste */
.game10-zones {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    padding: 10px 12px 12px;
    background: #fdf8f3;
}

.game10-zone-chip {
    padding: 5px 12px;
    border: 1.5px solid var(--pp-pill);
    border-radius: 999px;
    background: #fff;
    color: #8a7a70;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12px;
}

.game10-zone-chip.found {
    border-color: #0b27c6;
    background: rgba(11, 39, 198, 0.08);
    color: #0b27c6;
}

.game10-status {
    max-width: 680px;
    margin: 12px auto 0;
    padding: 5px 12px;
    border: 1px dashed #e3c3ae;
    border-radius: 10px;
    background: #fdf8f3;
    text-align: center;
    font-size: 13.5px;
    color: #6b4a3a;
}

/* Titel in Mock-Orange, Aufgabe zentriert (figcraft://node/5882) */
.game10-play h2 {
    color: var(--pp-accent);
}

/* „Absenden“ mittig unter dem Bild (kanonischer CTA-Platz wie Game 4/9) */
.game10-actions {
    margin-top: 14px;
}

/* KI-Tipp-Pill (Look wie Game 2) + Bubble */
.game10-tip-row {
    position: relative;
    margin-top: 10px;
}

.game10-tip-toggle {
    padding: 6px 14px;
    border: 1.5px solid var(--pp-pill);
    border-radius: 999px;
    background: #fff;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12.5px;
    color: #6b4a3a;
    cursor: pointer;
}

.game10-tip-toggle:hover,
.game10-tip-toggle.open {
    border-color: var(--pp-accent);
    color: var(--pp-accent);
}

.game10-tip-pop {
    position: absolute;
    top: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    z-index: 5;
    width: min(560px, 92%);
    /* TipBox misst in cqh (Bühnen-Container) — im Fluss-Layout gibt es
       keinen Size-Container, daher hier die Game-2-Maßstäbe in px */
    padding: 11px 16px;
    gap: 8px;
    border-radius: 14px;
    box-shadow: 0 6px 18px rgba(74, 56, 46, 0.16);
}

.game10-tip-pop :deep(.tip-text) {
    font-size: 14px;
}

/* Level geschafft (Fluss-Variante) */
.game10-level-done--flow {
    width: min(680px, 100%);
    margin: 12px auto 0;
    padding: 12px 16px;
    border: 1px solid var(--pp-pill);
    border-left: 4px solid var(--pp-accent);
    border-radius: 14px;
    background: #ffece3;
    text-align: left;
}

.game10-level-done--flow strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.game10-level-done--flow p {
    margin: 0 0 2px;
    font-size: 12.5px;
    line-height: 1.45;
    color: #6b4a3a;
}

.game10-question {
    color: #c4552e !important;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 14px !important;
    margin-bottom: 4px !important;
}

.game10-answer {
    color: #0b27c6;
    font-family: var(--pp-heading-font);
}
</style>
