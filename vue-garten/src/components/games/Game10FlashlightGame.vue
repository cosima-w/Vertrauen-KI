<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import TipBox from "@/components/ui/TipBox.vue"
import FeedbackToast from "@/components/ui/FeedbackToast.vue"
import TipToggle from "@/components/ui/TipToggle.vue"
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
const dragging = ref(null) // Index der gezogenen Lampe
const dragOffset = { x: 0, y: 0 } // Grab-Offset: Finger bleibt auf der gegriffenen Stelle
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
const attempts = ref(0) // „Absenden“-Klicks (intern, steuert den KI-Tipp)
const tipOpen = ref(false)
// Gewählte Frage im Tipp-Popover (Index in scene.tip.options) — null
// heißt: Die KI zeigt ihre Rückfrage mit den Frage-Buttons
const tipAsked = ref(null)
// Rückmeldung nach „Absenden“ als Toast-Pille (Mock 5898 korrekt /
// 5909 sonst): { kind: "ok" | "miss", text }
const toast = ref(null)
let doneTimer = null // Auto-Weiter nach dem Erfolgs-Toast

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
        // Alles gefunden: Bühne friert ein, die dunkle Fläche blendet frei,
        // Erfolgs-Toast (Mock figcraft://node/5898) — nach kurzem Moment
        // geht es automatisch in die Belohnung weiter. Die KI-Hilfe schließt
        // sich mit — die offene Bubble würde den Toast sonst unterdrücken
        // (ihre Zeile verschwindet ohnehin mit levelDone).
        levelDone.value = true
        tipOpen.value = false
        tipAsked.value = null
        toast.value = { kind: "ok", text: `Alle ${zones.length} Bereiche gefunden!` }
        doneTimer = window.setTimeout(finish, 2200)
    } else {
        // Fehl-/Teilversuch: Toast wie im Mock figcraft://node/5909
        toast.value = {
            kind: "miss",
            text: `${foundIds.value.length} von ${zones.length} Bereiche korrekt. Verschiebe die übrigen Lampen und prüfe erneut!`,
        }
    }
}

// KI-Tipp (Nutzerwunsch 12/2026): Nach zu vielen Fehlversuchen fragt
// die KI nach, was unklar ist — Frage-Buttons statt fertiger Antwort
const tipVisible = computed(
    () => !levelDone.value && attempts.value >= (scene.tipAfterAttempts ?? 2),
)

function toggleTip() {
    tipOpen.value = !tipOpen.value
}

// Pointer-Logik: Anfassen greift den nächsten freien Lichtkreis ODER den
// Lampenkörper selbst — Kapsel entlang der 45°-Diagonalen, auf der die
// Lampen-Grafik liegt (Nutzer-Feedback 21.12.2026: Die Taschenlampe soll
// anfassbar sein, nicht nur der Lichtkegel). Beim Anfassen merken wir den
// Grab-Offset: Der Finger bleibt auf der gegriffenen Stelle, statt dass
// der Kreismittelpunkt zur Fingerposition springt.
const LAMP_BODY_HIT = 45 // Greifradius um den Lampenkörper (Szene-Einheiten)

function lampBodyCapsule(lamp) {
    // Die Grafik liegt im rotate(45)-Teilbaum: Der Körper zeigt von oben
    // links auf den Kreismittelpunkt — Segment von kurz innerhalb des
    // Kreisrands bis hinter das Körperende der Illustration (r + 130).
    const s = Math.SQRT1_2
    const reach = scene.lampRadius + 130
    return {
        ax: lamp.x - s * scene.lampRadius * 0.9,
        ay: lamp.y - s * scene.lampRadius * 0.9,
        bx: lamp.x - s * reach,
        by: lamp.y - s * reach,
    }
}

function capsuleDistance(point, capsule) {
    const vx = capsule.bx - capsule.ax
    const vy = capsule.by - capsule.ay
    const lengthSq = vx * vx + vy * vy
    const t = Math.max(
        0,
        Math.min(1, ((point.x - capsule.ax) * vx + (point.y - capsule.ay) * vy) / lengthSq),
    )
    return Math.hypot(point.x - (capsule.ax + t * vx), point.y - (capsule.ay + t * vy))
}

function onStagePointerDown(event) {
    if (levelDone.value || dragging.value !== null) return
    event.preventDefault()
    const point = sceneCoords(event)
    let target = -1
    let best = Infinity
    lamps.value.forEach((lamp, index) => {
        if (isLocked(index)) return
        const circleDist = Math.hypot(lamp.x - point.x, lamp.y - point.y)
        const bodyDist = capsuleDistance(point, lampBodyCapsule(lamp))
        const inCircle = circleDist <= scene.lampRadius * 0.9
        const inBody = bodyDist <= LAMP_BODY_HIT
        if (!inCircle && !inBody) return
        // Nächste Greiffläche gewinnt (die drei Lampen liegen weit auseinander)
        const distance = Math.min(circleDist, bodyDist)
        if (distance < best) {
            best = distance
            target = index
        }
    })
    if (target === -1) return
    dragging.value = target
    dragOffset.x = lamps.value[target].x - point.x
    dragOffset.y = lamps.value[target].y - point.y
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerUp)
}

function onPointerMove(event) {
    if (dragging.value === null) return
    const point = sceneCoords(event)
    moveLamp(dragging.value, { x: point.x + dragOffset.x, y: point.y + dragOffset.y })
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
function clearDoneTimer() {
    if (doneTimer) {
        window.clearTimeout(doneTimer)
        doneTimer = null
    }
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
    tipAsked.value = null
    levelDone.value = false
    toast.value = null
    clearDoneTimer()
}

function finish() {
    emit("completed")
}

function backToIntro() {
    clearDoneTimer()
    toast.value = null
    view.value = "intro"
}

onBeforeUnmount(() => {
    detachPointerListeners()
    clearDoneTimer()
})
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

        <!-- ══ Spiel: 1:1-Bühne nach den Mock-Frames figcraft://node/5882,
             5898 (korrekt) und 5909 (sonst) — alles in einem 16:9-View,
             nichts scrollt ══ -->
        <div v-else-if="view === 'play'" class="game10-play">
            <button type="button" class="game10-back" @click="backToIntro">
                ← zur Intro
            </button>

            <h2 class="game10-play-title">Woran erkennt eine KI Objekte?</h2>
            <p class="game10-play-task">
                Bewege die drei Taschenlampen und decke die Bereiche auf, an denen
                eine KI wichtige Merkmale im Bild findet. Klicke danach auf „Absenden“.
            </p>

            <div class="game10-stage" :class="{ done: levelDone }">
                <svg
                    ref="stageRef"
                    class="game10-svg"
                    :class="{ grabbing: dragging !== null }"
                    :viewBox="`0 0 ${scene.viewW} ${scene.viewH}`"
                    preserveAspectRatio="none"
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
                                 wird um 45° in den Kegel gekippt. Bewusst deutlich
                                 größer skaliert (Nutzer-Feedback 21.12.2026, zweite
                                 Stufe): Der Kopf bleibt am Kreisrand verankert, der
                                 Körper wächst nach hinten — lampRadius (Lichtkreis/
                                 Schwierigkeit) bleibt unverändert. -->
                            <image
                                v-if="flashOk"
                                :href="scene.flashFile"
                                :xlink:href="scene.flashFile"
                                :x="-(scene.lampRadius + 126)"
                                y="-28"
                                width="120"
                                height="56"
                                preserveAspectRatio="xMidYMid meet"
                            />
                            <!-- Fallback: gezeichnete Taschenlampe -->
                            <template v-else>
                                <!-- Lampenkopf (orange Ring + Leuchtlinse) -->
                                <rect
                                    :x="-(scene.lampRadius + 24)"
                                    y="-26"
                                    width="17"
                                    height="53"
                                    rx="6"
                                    fill="#e0673c"
                                />
                                <circle
                                    :cx="-(scene.lampRadius + 7)"
                                    cy="0"
                                    r="11"
                                    fill="#fff3d6"
                                />
                                <!-- Gehäuse mit Grip-Rillen -->
                                <rect
                                    :x="-(scene.lampRadius + 107)"
                                    y="-19"
                                    width="83"
                                    height="38"
                                    rx="12"
                                    fill="#4a382e"
                                />
                                <rect
                                    :x="-(scene.lampRadius + 92)"
                                    y="-19"
                                    width="6"
                                    height="38"
                                    fill="rgba(255, 255, 255, 0.18)"
                                />
                                <rect
                                    :x="-(scene.lampRadius + 70)"
                                    y="-19"
                                    width="6"
                                    height="38"
                                    fill="rgba(255, 255, 255, 0.18)"
                                />
                            </template>
                        </g>
                    </g>

                    <!-- Lichtkreis-Ringe (greifbarer Bereich). Gefundene Lampen
                         sind eingefroren (durchgezogener Ring); der blaue
                         Check-circle sitzt am Treffer-Marker der Zone. -->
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
            </div>

            <!-- Rückmeldung nach „Absenden“ (ui/FeedbackToast, Mock 5898:
                 grün, 5909: rot) — ausgeblendet, solange das KI-Hilfe-
                 Popover offen ist -->
            <div v-if="toast && !tipOpen" class="game10-toast-slot">
                <FeedbackToast :kind="toast.kind" :text="toast.text" />
            </div>

            <!-- „Absenden“: Positionen prüfen (Mock: kanonischer CTA mittig
                 unter dem Bild, figcraft://node/5882) — im Erfolgszustand
                 sichtbar, aber inaktiv; das Spiel geht automatisch weiter -->
            <div class="game10-actions">
                <BaseButton class="game10-cta" variant="primary" size="md" @click="submitAnswer">
                    Absenden
                </BaseButton>
            </div>

            <!-- KI-Hilfe: nach zu vielen Fehlversuchen, unten rechts wie
                 im Mock. Statt fertiger Antwort fragt die KI nach, was
                 unklar ist (Frage-Buttons, Nutzerwunsch 12/2026); erst
                 die gewählte Frage bekommt die passende Antwort. -->
            <div v-if="tipVisible" class="game10-tip-row">
                <TipToggle :open="tipOpen" @click="toggleTip" />
                <TipBox v-if="tipOpen" class="game10-tip-pop">
                    <div class="g10-tip-body">
                        <p class="g10-tip-question">{{ scene.tip.question }}</p>
                        <div v-if="tipAsked === null" class="g10-tip-options">
                            <button
                                v-for="(option, index) in scene.tip.options"
                                :key="option.label"
                                type="button"
                                class="g10-tip-chip"
                                @click="tipAsked = index"
                            >
                                {{ option.label }}
                            </button>
                        </div>
                        <template v-else>
                            <p class="g10-tip-answer">{{ scene.tip.options[tipAsked].answer }}</p>
                            <div class="g10-tip-followup">
                                <span class="g10-tip-ask">Hat das geholfen?</span>
                                <button type="button" class="g10-tip-chip g10-tip-chip-ghost" @click="tipOpen = false">
                                    Ja, danke!
                                </button>
                                <button type="button" class="g10-tip-chip g10-tip-chip-ghost" @click="tipAsked = null">
                                    Andere Frage
                                </button>
                            </div>
                        </template>
                    </div>
                </TipBox>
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
    max-height: calc(calc(100dvh - 28px) / 1.05);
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
    max-height: calc(calc(100dvh - 28px) / 1.05);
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

/* ── Spiel-Bühne: Mock figcraft://node/5882/5898/5909 (1920×1080) ──
   Wie der Startscreen eine cqh-Bühne (1 cqh = 1 % der Bühnenhöhe =
   10,8 Mock-px): Titel, Aufgabe, Bild, Toast, CTA und KI-Hilfe stehen
   an ihren Mock-Positionen — alles passt in einen View, nichts
   scrollt. */
.game10-play {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1080;
    max-height: calc(calc(100vh - 28px) / 1.05);
    max-height: calc(calc(100dvh - 28px) / 1.05);
    max-width: calc(calc(calc(100vh - 28px) / 1.05) * 1.77778);
    max-width: calc(calc(calc(100dvh - 28px) / 1.05) * 1.77778);
    margin: 0 auto;
    container-type: size;
}

/* „← zur Intro“ (Mock: schlichter oranger Text, links auf Höhe der
   Bildoberkante) */
.game10-back {
    position: absolute;
    top: 23.663cqh; /* 255.56/10,8 */
    left: 18.118cqh; /* 195.67/10,8 */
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

/* Titel (Mock: Cabinet Grotesk Bold 54, #E56837, zentriert) */
.game10-root h2.game10-play-title {
    position: absolute;
    top: 6.25cqh; /* 67.5/10,8 */
    left: 0;
    width: 100%;
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 5cqh; /* 54/10,8 */
    line-height: 1.2;
    letter-spacing: -0.02em;
}

/* Aufgabe (Mock: Lora SemiBold 27, #2B2B2B, Breite 1245, zentriert) */
.game10-play-task {
    position: absolute;
    top: 12.778cqh; /* 138/10,8 */
    left: 50%;
    transform: translateX(-50%);
    width: 115.278cqh; /* 1245/10,8 */
    margin: 0;
    text-align: center;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 2.5cqh; /* 27/10,8 */
    line-height: 1.556; /* 42/27 */
    color: #2b2b2b;
}

/* Bild: Mock-Maße 853.33×568.89 an x 533.33 / y 255.56, Radius 20 */
.game10-stage {
    position: absolute;
    top: 23.663cqh; /* 255.56/10,8 */
    left: 50%;
    transform: translateX(-50%);
    width: 79.012cqh; /* 853.33/10,8 */
    height: 52.675cqh; /* 568.89/10,8 */
    border-radius: 1.852cqh; /* 20/10,8 */
    background: #0a0705;
    overflow: hidden;
}

.game10-svg {
    display: block;
    width: 100%;
    height: 100%;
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

/* Rückmelde-Toast nach „Absenden“ (ui/FeedbackToast, Mock „Rectangle 54“:
   korrekt #DCFCE7, sonst #FFE3E3) — die Pille selbst ist position-frei,
   hier steht nur ihre Spielposition: zentriert über dem CTA */
.game10-toast-slot {
    position: absolute;
    top: 80.046cqh; /* 864.5/10,8 */
    left: 50%;
    transform: translateX(-50%);
    max-width: 96%;
}

/* „Absenden“ (Mock: 205×79-Pill an y 942, mittig, Label 28 ExtraBold);
   Selektorkette schlägt die BaseButton-eigenen Maße */
.game10-actions {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    left: 50%;
    transform: translateX(-50%);
}

.game10-play .game10-actions .game10-cta {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18.981cqh; /* 205/10,8 */
    height: 7.315cqh; /* 79/10,8 */
    padding: 0;
    border-radius: 999px;
    font-family: var(--pp-heading-font);
    font-weight: 800;
    font-size: 2.593cqh; /* 28/10,8 */
    letter-spacing: -0.01em;
}

/* KI-Hilfe (ui/TipToggle, Mock: weiße Pill mit orangefarbenem Rand,
   unten rechts an y 938) + Bubble, die nach oben aufklappt. TipBox
   misst selbst in cqh — der Bühnen-Container (.game10-play) liefert
   jetzt den Maßstab. */
.game10-tip-row {
    position: absolute;
    top: 86.852cqh; /* 938/10,8 */
    right: 6.667cqh; /* (1920−1848)/10,8 */
}

.game10-tip-pop {
    position: absolute;
    bottom: calc(100% + 0.9cqh);
    right: 0;
    z-index: 5;
    width: 51.85cqh; /* 560/10,8 */
}

/* ── Frage-Buttons in der Tipp-Bubble (Nutzerwunsch 12/2026) ── */
/* Die Bubble (TipBox) ist ein Flex-Row — der Inhalt kommt als eine
   Spalte herein und bestimmt die Breite mit. */
.g10-tip-body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.2cqh;
    width: 100%;
}

.g10-tip-question,
.g10-tip-answer {
    margin: 0;
    font-size: 2.2cqh; /* wie .tip-text */
    line-height: 1.5;
    color: var(--pp-ink);
}

.g10-tip-options,
.g10-tip-followup {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1cqh;
}

/* Frage-Chips im Kanon: Creme-Füllung, orangefarbene Outline,
   Cabinet Grotesk — Hover füllt orange (wie die Pill-Variante) */
.g10-tip-chip {
    border: 2px solid var(--pp-accent);
    border-radius: 100px;
    background: #f2efe4; /* Creme */
    color: var(--pp-accent);
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 1.9cqh;
    line-height: 1.2;
    padding: 0.75cqh 1.85cqh;
    cursor: pointer;
    transition:
        background 0.15s ease,
        color 0.15s ease;
}

.g10-tip-chip:hover {
    background: var(--pp-accent);
    color: #fff;
}

.g10-tip-chip-ghost {
    background: transparent;
}

.g10-tip-ask {
    font-size: 1.9cqh;
    font-style: italic;
    color: var(--pp-ink);
}

</style>
