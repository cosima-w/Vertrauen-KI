<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BackButton from "@/components/ui/BackButton.vue"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import Game10StartArt from "./Game10StartArt.vue"
import { game10Data } from "@/data/games/game10"
// Blauer Haken (Check-circle) aus FigCraft (Node 209) für Lampen/Zonen-Marker
import checkCircleUrl from "@/assets/icons/check-circle.svg"

// Mini-Game 10 „Bilderkennung": Ein Hundebild ist vollständig schwarz
// verdeckt. Mit drei unabhängig beweglichen Lichtkreisen (Taschenlampen-Effekt,
// umgesetzt als SVG-Maske mit radialen Gradienten) werden die drei Bereiche
// aufgedeckt, an denen eine KI ein Objekt erkennt.
//
// Bild-Slot: images/game10/dog.png; fehlt die Datei, greift die
// handgezeichnete SVG-Fallback-Szene (Image-Probe wie in Game 9).

const emit = defineEmits(["completed"])

const view = ref("intro")
const levelDone = ref(false)

const scene = game10Data.scene

// ── Bild-Probe: existiert die Datei, wird sie benutzt — sonst Fallback ──
const imgOk = ref(undefined) // Hundebild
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
    probeFile(scene.file, imgOk)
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

// Zielzonen in ViewBox-Pixeln
const zones = scene.zones.map((zone) => ({
    ...zone,
    px: zone.x * scene.viewW,
    py: zone.y * scene.viewH,
}))

const foundIds = ref([])

const foundCount = computed(() => foundIds.value.length)
const isFound = (zone) => foundIds.value.includes(zone.id)
const isLocked = (index) => lockedLamps.value.includes(index)

// Die jeweils nächste freie Taschenlampe wird hervorgehoben — so weiß man,
// welche Lampe als Nächstes dran ist, während gefundene eingefroren sind.
const nextLampIndex = computed(() => {
    if (levelDone.value) return -1
    const free = [0, 1, 2].find((index) => !isLocked(index))
    return free ?? -1
})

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
    // Fund-Lock: Eine gefundene Lampe ist eingefroren und kann in keinem
    // Codepfad mehr verschoben werden
    if (isLocked(index)) return
    const copy = [...lamps.value]
    copy[index] = {
        x: clamp(point.x, 0, scene.viewW),
        y: clamp(point.y, 0, scene.viewH),
    }
    lamps.value = copy
    checkZones()
}

function checkZones() {
    if (levelDone.value) return
    zones.forEach((zone) => {
        if (foundIds.value.includes(zone.id)) return
        // Strengere Erkennung: Der Lichtkreis muss die Zone deutlich
        // überlappen — die Lampen-Mitte muss bis in die halbe Zonentiefe
        // heranreichen, ein bloßer Randkontakt zählt nicht
        const hitRadius = zone.r * 0.55
        const lampIndex = lamps.value.findIndex(
            (lamp) => Math.hypot(lamp.x - zone.px, lamp.y - zone.py) <= hitRadius,
        )
        if (lampIndex !== -1) {
            foundIds.value = [...foundIds.value, zone.id]
            // Fund-Lock: Diese Taschenlampe friert an ihrer Position ein
            if (!lockedLamps.value.includes(lampIndex)) {
                lockedLamps.value = [...lockedLamps.value, lampIndex]
            }
        }
    })
    if (foundIds.value.length === zones.length) {
        completeLevel()
    }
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
    // Wurde die gezogene Lampe mitten im Ziehen gefunden (Fund-Lock),
    // endet der Zug sofort — sie bleibt an der Fundposition stehen
    if (isLocked(dragging.value)) {
        onPointerUp()
        return
    }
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
    view.value = "play"
    checkZones() // Startpositionen können bereits eine Zone beleuchten
}

function nextStep() {
    view.value = "debrief"
}

function restart() {
    lamps.value = scene.lamps.map((lamp) => ({
        x: lamp.x * scene.viewW,
        y: lamp.y * scene.viewH,
    }))
    lockedLamps.value = []
    foundIds.value = []
    levelDone.value = false
    view.value = "play"
    checkZones()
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
                Bewege die drei Lichtkreise und decke die Bereiche auf, an denen eine KI
                wichtige Merkmale findet.
            </p>

            <div class="game10-stage" :class="{ done: levelDone }">
                <svg
                    ref="stageRef"
                    class="game10-svg"
                    :class="{ grabbing: dragging !== null }"
                    :viewBox="`0 0 ${scene.viewW} ${scene.viewH}`"
                    role="img"
                    aria-label="Schwarz verdecktes Hundebild mit drei Lichtkreisen"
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

                    <!-- Eigenes Hundebild (falls vorhanden) -->
                    <image
                        v-if="imgOk"
                        :href="scene.file"
                        :xlink:href="scene.file"
                        :width="scene.viewW"
                        :height="scene.viewH"
                        preserveAspectRatio="none"
                    />

                    <!-- Fallback: handgezeichneter Hund -->
                    <g v-if="!imgOk">
                        <rect :width="scene.viewW" height="460" fill="#fdf3e3" />
                        <rect y="460" :width="scene.viewW" height="100" fill="#e8dccc" />
                        <circle cx="120" cy="90" r="42" fill="#ffcc73" opacity="0.7" />
                        <!-- Schwanz -->
                        <path
                            d="M615 300 Q 700 255 678 190"
                            stroke="#c98a4b"
                            stroke-width="24"
                            stroke-linecap="round"
                            fill="none"
                        />
                        <!-- Beine + Pfoten -->
                        <g fill="#c98a4b" stroke="#8a5a2e" stroke-width="3">
                            <rect x="368" y="370" width="26" height="95" rx="10" />
                            <rect x="418" y="378" width="26" height="90" rx="10" />
                            <rect x="528" y="378" width="26" height="90" rx="10" />
                            <rect x="578" y="370" width="26" height="95" rx="10" />
                        </g>
                        <g fill="#f0d9b8" stroke="#8a5a2e" stroke-width="2">
                            <ellipse cx="381" cy="468" rx="20" ry="9" />
                            <ellipse cx="431" cy="471" rx="20" ry="9" />
                            <ellipse cx="541" cy="471" rx="20" ry="9" />
                            <ellipse cx="591" cy="468" rx="20" ry="9" />
                        </g>
                        <!-- Rumpf -->
                        <ellipse
                            cx="480"
                            cy="310"
                            rx="150"
                            ry="92"
                            fill="#d29a5b"
                            stroke="#8a5a2e"
                            stroke-width="3"
                        />
                        <ellipse cx="400" cy="330" rx="42" ry="32" fill="#f0d9b8" />
                        <!-- Kopf -->
                        <circle
                            cx="270"
                            cy="215"
                            r="72"
                            fill="#d29a5b"
                            stroke="#8a5a2e"
                            stroke-width="3"
                        />
                        <path d="M218 175 L198 95 L268 148 Z" fill="#b4763c" stroke="#8a5a2e" stroke-width="2" />
                        <path d="M322 175 L342 95 L272 148 Z" fill="#b4763c" stroke="#8a5a2e" stroke-width="2" />
                        <!-- Schnauze -->
                        <ellipse cx="225" cy="242" rx="36" ry="27" fill="#f0d9b8" />
                        <circle cx="204" cy="236" r="9" fill="#4a382e" />
                        <path d="M204 245 Q 220 256 234 248" stroke="#4a382e" stroke-width="3" fill="none" />
                        <!-- Augen -->
                        <circle cx="252" cy="192" r="8" fill="#2c1f16" />
                        <circle cx="302" cy="192" r="8" fill="#2c1f16" />
                        <circle cx="255" cy="189" r="2.5" fill="#fff" />
                        <circle cx="305" cy="189" r="2.5" fill="#fff" />
                        <!-- Halsband -->
                        <path
                            d="M330 258 Q 356 284 350 306"
                            stroke="#0b27c6"
                            stroke-width="11"
                            fill="none"
                            stroke-linecap="round"
                        />
                    </g>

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
                         blauer Check-circle); die nächste freie Lampe pulsiert orange. -->
                    <g
                        v-for="(lamp, index) in lamps"
                        :key="'ring-' + index"
                        pointer-events="none"
                        :class="{ 'game10-lamp-next': index === nextLampIndex }"
                    >
                        <circle
                            :cx="lamp.x"
                            :cy="lamp.y"
                            :r="scene.lampRadius"
                            fill="none"
                            :stroke="isLocked(index) ? 'rgba(255, 255, 255, 0.55)' : index === nextLampIndex ? 'rgba(224, 103, 60, 0.85)' : 'rgba(255, 255, 255, 0.28)'"
                            stroke-width="2"
                            :stroke-dasharray="isLocked(index) ? undefined : '5 7'"
                        />
                        <!-- Verriegelte Lampe: Check-circle-Icon (FigCraft Node 209),
                             freie Lampen: Nummern-Kreis wie bisher -->
                        <image
                            v-if="isLocked(index)"
                            :href="checkCircleUrl"
                            :xlink:href="checkCircleUrl"
                            :x="lamp.x - 13"
                            :y="lamp.y - 13"
                            width="26"
                            height="26"
                        />
                        <template v-else>
                            <circle
                                :cx="lamp.x"
                                :cy="lamp.y"
                                r="13"
                                :fill="index === nextLampIndex ? '#e0673c' : 'rgba(255, 255, 255, 0.85)'"
                            />
                            <text
                                :x="lamp.x"
                                :y="lamp.y + 5"
                                text-anchor="middle"
                                font-size="15"
                                font-weight="bold"
                                :fill="index === nextLampIndex ? '#fff' : '#e0673c'"
                            >{{ index + 1 }}</text>
                        </template>
                    </g>

                    <!-- Gefundene Zonen: blauer Puls-Ring + Check-circle-Icon -->
                    <g v-for="zone in zones" :key="'zone-' + zone.id" pointer-events="none">
                        <g v-if="isFound(zone)">
                            <circle
                                class="game10-marker-pulse"
                                :cx="zone.px"
                                :cy="zone.py"
                                r="30"
                                fill="rgba(11, 39, 198, 0.16)"
                                stroke="#0b27c6"
                                stroke-width="3"
                            />
                            <!-- Haken als Check-circle-Icon (FigCraft Node 209) -->
                            <image
                                :href="checkCircleUrl"
                                :xlink:href="checkCircleUrl"
                                :x="zone.px - 14"
                                :y="zone.py - 14"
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

            <p v-if="!levelDone" class="game10-status">
                {{ foundCount === 0
                    ? "Noch dunkel — beweg die orange Taschenlampe!"
                    : `${foundCount} von ${zones.length} gefunden — weiter mit der nächsten Taschenlampe!` }}
            </p>

            <!-- Alle gefunden: Auflösung mit Fade-out der dunklen Fläche -->
            <div v-if="levelDone" class="game10-level-done game10-level-done--flow">
                <strong>✅ Alle {{ zones.length }} Bereiche gefunden!</strong>
                <p class="game10-question">🔍 {{ scene.question }}</p>
                <p><strong class="game10-answer">{{ scene.answer }}</strong></p>
                <p>{{ scene.explain }}</p>
                <BaseButton class="game10-cta" variant="primary" size="md" @click="nextStep">
                    Zur Aufklärung →
                </BaseButton>
            </div>
        </div>

        <!-- ══ Aufklärung ══ -->
        <div v-else class="game-screen game10-debrief">
            <div class="game10-header-row">
                <span class="game-progress">Aufklärung · 3 Bereiche entdeckt</span>
                <BackButton icon="🔦" label="Nochmal suchen" @click="restart" />
            </div>

            <div class="game-icon">🔦</div>
            <h2>{{ game10Data.debrief.title }}</h2>

            <div class="game10-learn-box">
                <strong>⚠️ Das Wichtigste</strong>
                <span v-html="game10Data.debrief.text"></span>
            </div>

            <div class="game10-rules-box">
                <strong>Deine Fundstellen im Rückblick:</strong>
                <p v-for="zone in zones" :key="zone.id">✓ {{ zone.label }}</p>
            </div>

            <div class="game10-actions">
                <BaseButton class="game10-cta" variant="primary" size="md" @click="restart">
                    Nochmal spielen
                </BaseButton>
                <BaseButton class="game10-cta" variant="primary" size="md" @click="finish">
                    Abschließen ✅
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
    border-radius: 18px;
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

/* Die nächste freie Taschenlampe pulsiert sanft (Ring + Nummern-Badge) */
.game10-lamp-next circle,
.game10-lamp-next text {
    animation: game10-lamp-pulse 1.8s ease-in-out infinite;
}

@keyframes game10-lamp-pulse {
    0%,
    100% {
        opacity: 0.55;
    }
    50% {
        opacity: 1;
    }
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

/* ── Aufklärung ── */
.game10-learn-box {
    max-width: 700px;
    margin: 6px auto 0;
    padding: 10px 14px;
    border: 1px solid var(--pp-pill);
    border-left: 4px solid var(--pp-accent);
    border-radius: 12px;
    background: #ffece3;
    text-align: left;
    font-size: 13.5px;
    line-height: 1.55;
}

.game10-learn-box strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.game10-rules-box {
    max-width: 700px;
    margin: 10px auto 0;
    padding: 10px 14px;
    border: 1px dashed #e3c3ae;
    border-radius: 12px;
    background: #fdf8f3;
    text-align: left;
    font-size: 13px;
}

.game10-rules-box strong {
    display: block;
    margin-bottom: 4px;
    font-family: var(--pp-heading-font);
    color: #b45a33;
}

.game10-rules-box p {
    margin: 3px 0;
    line-height: 1.45;
}

.game10-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 6px;
}
</style>
