<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import FeedbackToast from "@/components/ui/FeedbackToast.vue"
import Game9StartArt from "./Game9StartArt.vue"
import { game9Data } from "@/data/games/game9"
// Blauer Haken (Check-circle) aus FigCraft (Node 209) für die Topf-Marker
import checkCircleUrl from "@/assets/icons/check-circle.svg"

const emit = defineEmits(["completed"])

const view = ref("intro")
const levelIndex = ref(0)
// Freigeschaltetes Level — bewusst NICHT persistiert: Jeder Besuch startet
// bei Level 1, Freischaltungen gelten nur innerhalb der Sitzung.
const unlocked = ref(1)
const levelDone = ref(false)

const attempts = ref(0)

// Bild-Probe: existiert die Datei, wird sie benutzt — sonst Emoji-Fallback
const imgOk = ref({})

function probeImage(file) {
    if (imgOk.value[file] !== undefined) return
    const probe = new Image()
    probe.onload = () => {
        imgOk.value = { ...imgOk.value, [file]: true }
    }
    probe.onerror = () => {
        imgOk.value = { ...imgOk.value, [file]: false }
    }
    probe.src = file
}

onMounted(() => {
    game9Data.captcha.tiles.forEach((tile) => probeImage(tile.file))
    game9Data.pairs.forEach((pair) => probeImage(pair.file))
    probeImage(game9Data.scene.file)
})

const currentLevel = computed(() => game9Data.levels[levelIndex.value])

function completeLevel() {
    levelDone.value = true
    const next = Math.min(game9Data.levels.length, levelIndex.value + 2)
    if (next > unlocked.value) {
        unlocked.value = next
    }
}

// ── Level 1: CAPTCHA ───────────────────────────────────────────────────────
// Die Kacheln werden bei jedem Levelstart neu gemischt
// tiles ist garantiert ein Array (siehe Initialisierung unten)
const tiles = ref((game9Data.captcha && game9Data.captcha.tiles) ? [...game9Data.captcha.tiles] : [])
const selectedTiles = ref([])
const captchaFeedback = ref(null) // { kind: "ok" | "fail", text }
const flashingWrong = ref([])

function toggleTile(id) {
    if (levelDone.value) return
    if (!selectedTiles.value) selectedTiles.value = []
    selectedTiles.value = selectedTiles.value.includes(id)
        ? selectedTiles.value.filter((item) => item !== id)
        : [...selectedTiles.value, id]
    captchaFeedback.value = null
}

function clearCaptcha() {
    if (levelDone.value) return
    if (selectedTiles.value) selectedTiles.value = []
    captchaFeedback.value = null
    flashingWrong.value = []
}

let wrongFlashTimer = null

function submitCaptcha() {
    if (levelDone.value || !selectedTiles.value || selectedTiles.value.length === 0) return
    attempts.value += 1
    const correctIds = game9Data.captcha.tiles
        .filter((tile) => tile.hasNumber)
        .map((tile) => tile.id)
    const missed = correctIds.filter((id) => !selectedTiles.value.includes(id)).length
    const wrong = selectedTiles.value.filter((id) => !correctIds.includes(id)).length

    if (missed === 0 && wrong === 0) {
        captchaFeedback.value = { kind: "ok", text: game9Data.captcha.okText }
        completeLevel()
        return
    }
    captchaFeedback.value = {
        kind: "fail",
        text: game9Data.captcha.failText(missed, wrong),
    }
    flashingWrong.value = selectedTiles.value.filter((id) => !correctIds.includes(id))
    if (wrongFlashTimer) clearTimeout(wrongFlashTimer)
    wrongFlashTimer = setTimeout(() => {
        flashingWrong.value = []
    }, 600)
}

// ── Level 2: Bild ↔ Beschreibung ziehen oder anklicken und prüfen ──────────
// Nutzerwunsch (12/2026): Karten ziehen statt Klick-Memory — Bild und
// zugehöriger Text stehen untereinander, geprüft wird erst über den
// „Absenden“-Button. Beide Reihen sind mischbar; getauscht wird,
// indem eine Karte auf eine andere in derselben Reihe gezogen wird —
// oder (Nutzerwunsch 12/2026) indem zwei Karten derselben Reihe
// nacheinander angeklickt werden. Nach einer Prüfung wird NICHT
// markiert, welche Karten falsch sind — die Fehlermeldung nennt nur
// die Anzahl (Nutzerwunsch: „Umrandungen weglassen“).
// Drag läuft über Pointer-Events (Maus + Touch), wie in Level 3.
const imgOrder = ref([]) // pairId je Spalte — obere Reihe (Bilder)
const txtOrder = ref([]) // pairId je Spalte — untere Reihe (Texte)
const dragging = ref(null) // { type, col, startX, startY, moved }
const selectedCard = ref(null) // { type, col } — erste angeklickte Karte (Klick-Tausch)
const pairFeedback = ref(null) // { kind: "fail", text }

// ── Drag-Performance (iPad-Lag 12/2026) ─────────────────────────────────
// Die Verschiebung wird NICHT über Vue-Reaktivität geführt: Ein reaktives
// dx/dy patcht bei jedem pointermove das komplette Kartenraster (12 Karten
// mit Illustrationen) — auf dem iPad ruckelte Level 2 dadurch spürbar.
// Stattdessen läuft der Transform imperativ direkt aufs DOM und per
// requestAnimationFrame an die Bildrate gekoppelt; reaktiv bleiben nur
// Drag-Start und -Ende (je ein Rendern).
let dragEl = null // die gezogene Karte (DOM-Element)
let dragDx = 0
let dragDy = 0
let dragRafId = 0

function scheduleDragFrame() {
    if (dragRafId) return
    dragRafId = requestAnimationFrame(() => {
        dragRafId = 0
        if (dragEl && dragging.value) {
            dragEl.style.transform = `translate(${dragDx}px, ${dragDy}px)`
        }
    })
}

function clearDragVisual() {
    if (dragRafId) {
        cancelAnimationFrame(dragRafId)
        dragRafId = 0
    }
    if (dragEl) {
        dragEl.style.transform = ""
        dragEl = null
    }
}

function shuffled(array) {
    const copy = [...array]
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
}

const pairOf = (pairId) => game9Data.pairs.find((pair) => pair.id === pairId)

function shuffledIds() {
    return shuffled(game9Data.pairs.map((pair) => pair.id))
}

function isDragging(type, col) {
    const d = dragging.value
    return !!d && d.type === type && d.col === col
}

const isSelected = (type, col) =>
    !!selectedCard.value &&
    selectedCard.value.type === type &&
    selectedCard.value.col === col

// Klick-Tausch (Nutzerwunsch 12/2026): Ein Tap ohne Bewegung wählt die
// Karte aus (blauer Rahmen), der Tap auf eine zweite Karte derselben
// Reihe tauscht mit ihr. Ein Tap auf die ausgewählte Karte hebt die
// Auswahl auf, ein Tap auf eine Karte der anderen Reihe verlagert die
// Auswahl dorthin. WICHTIG: Der Tap wird im Pointer-Flow behandelt
// (onDragEnd, !moved) — NICHT über einen Click-Listener: Die Karte hat
// ab pointerdown die Klasse .dragging mit pointer-events: none, der
// Browser-targeted den Click deshalb neben der Karte und er würde nie
// ankommen.
function handleCardTap(type, col) {
    if (levelDone.value) return
    const previous = selectedCard.value
    if (!previous || (previous.type === type && previous.col === col)) {
        // Nichts ausgewählt oder dieselbe Karte erneut: Auswahl setzen/heben
        selectedCard.value = previous ? null : { type, col }
        return
    }
    if (previous.type !== type) {
        // Andere Reihe: Auswahl wandert zur neuen Karte (Tausch nur
        // innerhalb einer Reihe)
        selectedCard.value = { type, col }
        return
    }
    // Zweite Karte derselben Reihe: tauschen
    if (type === "img") {
        const next = [...imgOrder.value]
        ;[next[previous.col], next[col]] = [next[col], next[previous.col]]
        imgOrder.value = next
    } else {
        const next = [...txtOrder.value]
        ;[next[previous.col], next[col]] = [next[col], next[previous.col]]
        txtOrder.value = next
    }
    // Ein neuer Zug macht das letzte Prüfergebnis rückgängig
    pairFeedback.value = null
    selectedCard.value = null
}

// Verschiebung erst sichtbar, nachdem die Schwelle zum „Ziehen“
// überschritten ist — ein kurzer Tap soll nichts verrücken. Der Transform
// selbst wird im Drag-Frame imperativ gesetzt (siehe scheduleDragFrame).
function onDragStart(event, type, col) {
    if (levelDone.value || dragging.value) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    // Jede neue Bewegung macht das letzte Prüfergebnis rückgängig
    pairFeedback.value = null
    dragEl = event.currentTarget
    dragDx = 0
    dragDy = 0
    dragging.value = {
        type,
        col,
        startX: event.clientX,
        startY: event.clientY,
        moved: false,
    }
    window.addEventListener("pointermove", onDragMove)
    window.addEventListener("pointerup", onDragEnd)
    window.addEventListener("pointercancel", onDragCancel)
}

function onDragMove(event) {
    const d = dragging.value
    if (!d) return
    dragDx = event.clientX - d.startX
    dragDy = event.clientY - d.startY
    if (!d.moved && Math.hypot(dragDx, dragDy) > 6) {
        // Ein einziger reaktiver Write pro Zug: schaltet die Karte auf
        // .dragging (pointer-events: none → elementFromPoint trifft das
        // Ziel unterm Zeiger, nicht die Karte selbst)
        d.moved = true
    }
    if (d.moved) scheduleDragFrame()
}

function removeDragListeners() {
    window.removeEventListener("pointermove", onDragMove)
    window.removeEventListener("pointerup", onDragEnd)
    window.removeEventListener("pointercancel", onDragCancel)
}

function onDragCancel() {
    removeDragListeners()
    clearDragVisual()
    dragging.value = null
}

function onDragEnd(event) {
    removeDragListeners()
    const d = dragging.value
    clearDragVisual()
    dragging.value = null
    if (!d) return
    if (!d.moved) {
        // Tap ohne Bewegung: Klick-Tausch (Auswahl setzen / tauschen)
        handleCardTap(d.type, d.col)
        return
    }
    // Ziel: die Karte unter dem Finger/Cursor — die gezogene Karte
    // selbst ist während des Zugs pointer-events: none
    const under = document.elementFromPoint(event.clientX, event.clientY)
    const card = under ? under.closest("[data-drop]") : null
    if (!card) return
    const targetRow = card.dataset.drop
    const targetCol = Number(card.dataset.col)
    if (targetRow !== d.type || targetCol === d.col) return
    if (d.type === "img") {
        const next = [...imgOrder.value]
        ;[next[d.col], next[targetCol]] = [next[targetCol], next[d.col]]
        imgOrder.value = next
    } else {
        const next = [...txtOrder.value]
        ;[next[d.col], next[targetCol]] = [next[targetCol], next[d.col]]
        txtOrder.value = next
    }
    selectedCard.value = null
}

function checkPairs() {
    if (levelDone.value || dragging.value) return
    attempts.value += 1
    const wrong = game9Data.pairs
        .map((_, col) => col)
        .filter((col) => imgOrder.value[col] !== txtOrder.value[col])
    if (wrong.length === 0) {
        // Erfolg: grüner Toast (Muster wie Level 1), kein Popup
        pairFeedback.value = { kind: "ok", text: game9Data.matching.okText }
        completeLevel()
        return
    }
    // Nutzerwunsch 12/2026: nicht markieren, WELCHE Karten falsch sind —
    // die Meldung nennt nur die Anzahl (Mock 5959: roter Toast
    // „4 der Bilder falsch zugeordnet.“)
    pairFeedback.value = {
        kind: "fail",
        text: game9Data.matching.failText(wrong.length),
    }
}

// ── Level 3: Objekte umranden (Annotation) ───────────────────────────────────
const scene = game9Data.scene
const foundIds = ref([]) // IDs der umrandeten Töpfe
const userBoxes = ref([]) // { id, x, y, w, h } — aufgezogene Rechtecke (px)
const wrongRect = ref(null) // { x, y, w, h } — Fehlversuch (blinkt rot)
const wrongClicks = ref(0)
const sceneFeedback = ref(null) // { kind: "ok" | "fail", text }
const drawStart = ref(null)
const drawRect = ref(null) // gerade gezogenes Rechteck

const pots = scene.pots.map((pot) => ({
    ...pot,
    px: pot.x * scene.viewW,
    py: pot.y * scene.viewH,
    pw: pot.w * scene.viewW,
    ph: pot.h * scene.viewH,
}))

let wrongTimer = null

const svgRef = ref(null)

function toSvgCoords(event) {
    const rect = svgRef.value.getBoundingClientRect()
    return {
        x: ((event.clientX - rect.left) / rect.width) * scene.viewW,
        y: ((event.clientY - rect.top) / rect.height) * scene.viewH,
    }
}

// Maus drücken → Rechteck aufziehen → loslassen → Auswertung
function onScenePointerDown(event) {
    if (levelDone.value || drawStart.value) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    event.preventDefault()
    // Neuer Zug → letzte Rückmeldung räumen (wie toggleTile in Level 1)
    sceneFeedback.value = null
    drawStart.value = toSvgCoords(event)
    drawRect.value = { ...drawStart.value, w: 0, h: 0 }
    window.addEventListener("pointermove", onScenePointerMove)
    window.addEventListener("pointerup", onScenePointerUp)
    window.addEventListener("pointercancel", onScenePointerUp)
}

function onScenePointerMove(event) {
    if (!drawStart.value) return
    const point = toSvgCoords(event)
    drawRect.value = {
        x: Math.min(drawStart.value.x, point.x),
        y: Math.min(drawStart.value.y, point.y),
        w: Math.abs(point.x - drawStart.value.x),
        h: Math.abs(point.y - drawStart.value.y),
    }
}

function onScenePointerUp() {
    window.removeEventListener("pointermove", onScenePointerMove)
    window.removeEventListener("pointerup", onScenePointerUp)
    window.removeEventListener("pointercancel", onScenePointerUp)
    const rect = drawRect.value
    drawStart.value = null
    drawRect.value = null
    // Mini-Rechtecke (Klicks/Frickel) ignorieren
    if (!rect || rect.w < scene.minRectSize || rect.h < scene.minRectSize) return
    if (levelDone.value) return
    attempts.value += 1
    const rectArea = rect.w * rect.h
    let matched = null
    for (const pot of pots) {
        if (foundIds.value.includes(pot.id)) continue
        // Überlappung: Anteil der Topffläche, den das Rechteck abdeckt
        const ix = Math.max(
            0,
            Math.min(rect.x + rect.w, pot.px + pot.pw) - Math.max(rect.x, pot.px),
        )
        const iy = Math.max(
            0,
            Math.min(rect.y + rect.h, pot.py + pot.ph) - Math.max(rect.y, pot.py),
        )
        const overlap = (ix * iy) / (pot.pw * pot.ph)
        // Schutz vor Schummeln: Das Rechteck darf nicht beliebig groß sein
        const sizeOk = rectArea <= pot.pw * pot.ph * scene.sizeShare
        if (overlap >= scene.hitShare && sizeOk) {
            matched = pot
            break
        }
    }
    if (matched) {
        foundIds.value = [...foundIds.value, matched.id]
        userBoxes.value = [...userBoxes.value, { id: matched.id, ...rect }]
        if (foundIds.value.length === pots.length) {
            // Alle Töpfe umrandet → grüner Toast (Mock 5991:
            // „Alle 7 Blumentöpfe umrandet!“), kein Popup
            sceneFeedback.value = { kind: "ok", text: scene.okText }
            completeLevel()
        }
        return
    }
    wrongClicks.value += 1
    wrongRect.value = rect
    if (wrongTimer) clearTimeout(wrongTimer)
    wrongTimer = setTimeout(() => {
        wrongRect.value = null
    }, 600)
}

// „Abschließen“ (Mock 5991: 230×79 an y 942): solange Töpfe fehlen,
// gibt es die rote Rückmeldung mit der Fehlenden-Zahl; nach dem Erfolg
// (grüner Toast) beendet der Klick das Spiel
function submitScene() {
    if (levelDone.value) {
        finish()
        return
    }
    const missing = pots.length - foundIds.value.length
    sceneFeedback.value = {
        kind: "fail",
        text: scene.failText(missing),
    }
}

// ── Navigation ─────────────────────────────────────────────────────────────
function enterLevel(index) {
    if (index < 0 || index >= game9Data.levels.length) return
    if (index + 1 > unlocked.value) return
    levelIndex.value = index
    levelDone.value = false
    attempts.value = 0
    // Level-State RETURN: Kacheln und Karten neu mischen
    tiles.value = (game9Data.captcha && game9Data.captcha.tiles) ? shuffled(game9Data.captcha.tiles) : []
    selectedTiles.value = []
    captchaFeedback.value = null
    flashingWrong.value = []
    imgOrder.value = shuffledIds()
    txtOrder.value = shuffledIds()
    dragging.value = null
    selectedCard.value = null
    pairFeedback.value = null
    foundIds.value = []
    userBoxes.value = []
    wrongRect.value = null
    drawStart.value = null
    drawRect.value = null
    wrongClicks.value = 0
    sceneFeedback.value = null
    view.value = "play"
}

function startGame() {
    // Immer mit Level 1 beginnen — weitere Level sind über die
    // Level-Chips oben erreichbar
    enterLevel(0)
}

function nextStep() {
    enterLevel(levelIndex.value + 1)
}

function finish() {
    emit("completed")
}

function backToIntro() {
    view.value = "intro"
}

onBeforeUnmount(() => {
    if (wrongFlashTimer) clearTimeout(wrongFlashTimer)
    removeDragListeners()
    if (wrongTimer) clearTimeout(wrongTimer)
})
</script>

<template>
    <div class="game9-root mini-game-box">
        <!-- ══ Startscreen („Unsichtbare Arbeit“) ══ -->
        <div v-if="view === 'intro'" class="game9-overview">
            <StartTitle :text="game9Data.title" />

            <Game9StartArt class="game9-art" />

            <TaskBox :label="game9Data.task.label" :text="game9Data.task.text" />

            <StartButton @click="startGame">
                Los geht’s
            </StartButton>
        </div>

        <!-- ══ Spiel ══ -->
        <div v-else-if="view === 'play'" class="game-screen game9-play">
            <!-- Linke Navigationssäule (Mock: zurück oben,
                 Level 1–3 untereinander an der linken Kante) -->
            <div class="game9-side">
                <button type="button" class="game9-back" @click="backToIntro">
                    ← zur Intro
                </button>
                <div class="game9-level-chips">
                    <button
                        v-for="(level, index) in game9Data.levels"
                        :key="level.id"
                        type="button"
                        class="game9-chip"
                        :class="{ current: index === levelIndex, locked: index + 1 > unlocked }"
                        :disabled="index + 1 > unlocked"
                        @click="enterLevel(index)"
                    >
                        Level {{ level.id }}
                    </button>
                </div>
            </div>

            <!-- ── Level 1: CAPTCHA (1:1-Bühne wie Game 4) ── -->
            <template v-if="levelIndex === 0">
                <div class="game9-l1-stage">
                    <!-- Aufgabe (Mock: Satz oben mittig, y 76–124) -->
                    <h2 class="game9-l1-task">{{ game9Data.captcha.task }}</h2>

                    <!-- 3×3-Fotoraster (Mock: 204-px-Kacheln, y 177–824) -->
                    <div v-if="tiles.length > 0" class="game9-captcha-grid">
                        <button
                            v-for="tile in tiles"
                            :key="tile.id"
                            type="button"
                            class="game9-tile"
                            :class="{
                                selected: selectedTiles.includes(tile.id),
                                wrong: flashingWrong.includes(tile.id),
                            }"
                            :disabled="levelDone"
                            :aria-label="tile.alt"
                            @click="toggleTile(tile.id)"
                        >
                            <img
                                v-if="imgOk[tile.file]"
                                :src="tile.file"
                                :alt="tile.alt"
                            />
                            <span v-else class="game9-tile-fallback" aria-hidden="true">
                                {{ tile.fallback }}
                            </span>
                            <span
                                v-if="selectedTiles.includes(tile.id)"
                                class="game9-tile-check"
                                aria-hidden="true"
                            >
                                <img :src="checkCircleUrl" alt="" />
                            </span>
                        </button>
                    </div>
                    <p v-else class="game9-task">Keine Kacheln zum Spielen vorhanden.</p>

                    <!-- Rückmeldung nach „Absenden“ (ui/FeedbackToast, Mock
                         figcraft://node/5929: grün „Super! Du hast Level 1
                         geschafft.“ — Fehlversuch rot). toggleTile räumt
                         beim nächsten Klick wieder auf. -->
                    <div v-if="captchaFeedback" class="game9-toast-slot">
                        <FeedbackToast :kind="captchaFeedback.kind" :text="captchaFeedback.text" />
                    </div>

                    <!-- CTA unten (Mock 6005: „Absenden“, y 942) — nach dem
                         Erfolg „Nächstes Level“ an derselben Stelle
                         (Mock figcraft://node/5929); kein Popup -->
                    <BaseButton
                        v-if="levelDone"
                        class="game9-stage-cta"
                        variant="primary"
                        @click="nextStep"
                    >
                        Nächstes Level
                    </BaseButton>
                    <BaseButton
                        v-else-if="tiles.length > 0"
                        class="game9-stage-cta"
                        variant="primary"
                        @click="submitCaptcha"
                        :disabled="selectedTiles.length === 0"
                    >
                        Absenden
                    </BaseButton>
                </div>
            </template>

            <!-- ── Level 2: Bild ↔ Beschreibung ziehen & prüfen ──
                 Fluss-Layout wie vor dem Mock-Umbau (Nutzerwunsch:
                 „war eigentlich schon gut“) — die Rückmeldung ist
                 aber ein FeedbackToast statt Popup -->
            <template v-else-if="levelIndex === 1">
                <div class="game9-l2l3-wrap">
                <h2>Ordne jedes Bild über die passende Beschreibung.</h2>
                <p class="game9-task">
                    Die Bilder und deren passende Beschreibung gehören
                    untereinander. Klicke zwei Karten derselben Reihe
                    nacheinander an, um sie zu tauschen, oder ziehe eine Karte
                    auf eine andere.
                </p>

                <div class="game9-pairs-board" :class="{ done: levelDone }">
                    <div v-for="(imgPairId, col) in imgOrder" :key="col" class="game9-pair-col">
                        <!-- Bild-Karte (obere Reihe) -->
                        <div
                            class="game9-card game9-drag-card is-img"
                            :class="{ dragging: isDragging('img', col), selected: isSelected('img', col) }"
                            data-drop="img"
                            :data-col="col"
                            @pointerdown="onDragStart($event, 'img', col)"
                        >
                            <img
                                v-if="imgOk[pairOf(imgPairId).file]"
                                :src="pairOf(imgPairId).file"
                                :alt="pairOf(imgPairId).label"
                            />
                            <span v-else class="game9-card-fallback" aria-hidden="true">
                                {{ pairOf(imgPairId).fallback }}
                            </span>
                            <span v-if="levelDone" class="game9-card-check" aria-hidden="true">
                                <img :src="checkCircleUrl" alt="" />
                            </span>
                        </div>
                        <!-- Text-Karte (untere Reihe) -->
                        <div
                            class="game9-card game9-drag-card is-text"
                            :class="{ dragging: isDragging('txt', col), selected: isSelected('txt', col) }"
                            data-drop="txt"
                            :data-col="col"
                            @pointerdown="onDragStart($event, 'txt', col)"
                        >
                            <span class="game9-card-text">{{ pairOf(txtOrder[col]).text }}</span>
                            <span v-if="levelDone" class="game9-card-check" aria-hidden="true">
                                <img :src="checkCircleUrl" alt="" />
                            </span>
                        </div>
                    </div>
                </div>

                </div>

                <!-- Rückmeldung nach „Überprüfen“ auf dem Kanon-Platz wie
                     Level 1/3 (Mock y 866 = 80,185cqh, zentriert über die
                     Bühne) — ui/FeedbackToast statt Popup (Nutzerwunsch);
                     ein neuer Zug räumt wieder auf. Außerhalb des Wraps,
                     damit der Platz fix ist -->
                <div v-if="pairFeedback" class="game9-toast-slot">
                    <FeedbackToast :kind="pairFeedback.kind" :text="pairFeedback.text" />
                </div>

                <!-- Weiter (Nutzerwunsch: Navigation über den Button) —
                     nach dem Erfolg „Nächstes Level“ statt Popup-Box.
                     Die Buttons liegen BEWUSST außerhalb des scrollbaren
                     Wraps (direkte Kinder der Bühne): Sie stehen damit
                     immer auf dem kanonischen CTA-Platz wie Level 1/3
                     (y 942 / 79 px hoch), egal wie lang der Inhalt ist -->
                <BaseButton
                    v-if="!levelDone"
                    class="game9-stage-cta"
                    variant="primary"
                    :disabled="!!dragging"
                    @click="checkPairs"
                >
                    Überprüfen
                </BaseButton>
                <BaseButton
                    v-else
                    class="game9-stage-cta"
                    variant="primary"
                    @click="nextStep"
                >
                    Nächstes Level
                </BaseButton>
            </template>

            <!-- ── Level 3: Objekte umranden (1:1-Bühne nach Mock
                 figcraft://node/5991 — Nutzer-Zuschnitt, 7 Töpfe) ── -->
            <template v-else>
                <div class="game9-l1-stage">
                    <!-- Aufgabe (Mock: Satz oben mittig, y 76, 30 px) -->
                    <h2 class="game9-l1-task">{{ scene.task }}</h2>

                    <!-- Foto — deutlich größer als im Mock (Nutzerwunsch)
                         und zentriert; zugeschnitten, damit nichts
                         runterscrollt -->
                    <div class="game9-annotate-frame">
                        <svg
                            ref="svgRef"
                            class="game9-svg game9-annotate"
                            :viewBox="`0 0 ${scene.viewW} ${scene.viewH}`"
                            role="img"
                            aria-label="Regal mit sieben Blumentöpfen"
                            @pointerdown="onScenePointerDown"
                        >
                            <!-- Eigener Blumentopf-Foto-Slot -->
                            <image
                                v-if="imgOk[scene.file]"
                                :href="scene.file"
                                :xlink:href="scene.file"
                                :width="scene.viewW"
                                :height="scene.viewH"
                                preserveAspectRatio="none"
                            />
                            <g v-else>
                                <rect :width="scene.viewW" :height="scene.viewH" fill="#f2efe4" />
                                <text
                                    :x="scene.viewW / 2"
                                    :y="scene.viewH / 2"
                                    text-anchor="middle"
                                    font-size="28"
                                    fill="#b45a33"
                                >Bild fehlt</text>
                            </g>

                            <!-- Umrandete Töpfe: blauer Kasten + ✓ -->
                            <g v-for="box in userBoxes" :key="'box-' + box.id" pointer-events="none">
                                <rect
                                    :x="box.x"
                                    :y="box.y"
                                    :width="box.w"
                                    :height="box.h"
                                    rx="3"
                                    fill="rgba(11, 39, 198, 0.12)"
                                    stroke="#0b27c6"
                                    stroke-width="3"
                                />
                                <!-- Haken als Check-circle-Icon (FigCraft Node 209),
                                     zentriert in der Box (26×26 wie vorher r=13) -->
                                <image
                                    :href="checkCircleUrl"
                                    :xlink:href="checkCircleUrl"
                                    :x="box.x + box.w / 2 - 13"
                                    :y="box.y + box.h / 2 - 13"
                                    width="26"
                                    height="26"
                                />
                            </g>

                            <!-- Live gezogenes Rechteck -->
                            <rect
                                v-if="drawRect"
                                :x="drawRect.x"
                                :y="drawRect.y"
                                :width="drawRect.w"
                                :height="drawRect.h"
                                fill="rgba(255, 255, 255, 0.15)"
                                stroke="#fff"
                                stroke-width="2.5"
                                stroke-dasharray="6 5"
                                pointer-events="none"
                            />

                            <!-- Fehl-Rechteck: blinkt kurz rot -->
                            <rect
                                v-if="wrongRect"
                                :x="wrongRect.x"
                                :y="wrongRect.y"
                                :width="wrongRect.w"
                                :height="wrongRect.h"
                                rx="3"
                                fill="rgba(224, 103, 60, 0.18)"
                                stroke="#e0673c"
                                stroke-width="3"
                                pointer-events="none"
                            />
                        </svg>
                    </div>

                    <!-- Rückmeldung (ui/FeedbackToast wie Level 1/2; Mock
                         5991: grün „Alle 7 Blumentöpfe umrandet!“) — ein
                         neuer Zug räumt wieder auf -->
                    <div v-if="sceneFeedback" class="game9-toast-slot">
                        <FeedbackToast :kind="sceneFeedback.kind" :text="sceneFeedback.text" />
                    </div>

                    <!-- CTA (Mock: „Abschließen“, 230×79, y 942): prüft,
                         solange Töpfe fehlen; nach dem grünen Toast
                         beendet der Klick das Spiel -->
                    <BaseButton
                        class="game9-stage-cta"
                        variant="primary"
                        @click="submitScene"
                    >
                        Abschließen
                    </BaseButton>
                </div>
            </template>
        </div>
    </div>
</template>

<style scoped>
.game9-root {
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
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text */
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
   Der Startscreen-Titel kommt als ui/StartTitle mit eigenen
   cqh-Werten (700/-0.1cqh) und ist ausgenommen. */
.game9-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 600;
    letter-spacing: -0.3px;
}

/* ── Startscreen: 1:1-Bühne wie bei Game 2/3/4/6/7/8 ──
   Alle Positionen sind Prozentwerte des Figma-Frames (1920×1080),
   Maße und Typografie hängen an cqh (1 cqh = 1 % der Bühnenhöhe =
   10,8 Frame-px). Die Obergrenze folgt dem Game-9-Root (zoom 1.05),
   damit nichts scrollt. */
.game9-overview {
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

/* Illustration: 966×421 (Frame 840×366 × 1,15 — „Animation etwas
   größer“, Nutzerwunsch), top 184/1080, exakt mittig — vermessen gegen
   die SVG-Ebenen (Autos-Strasse/Maus) */
.game9-overview .game9-art {
    position: absolute;
    top: 17.037%; /* 184/1080 */
    left: 50%;
    transform: translateX(-50%);
    width: 89.444cqh; /* 966/10,8 */
    height: 38.981cqh; /* 421/10,8 */
}



/* Die Bühne ist das GANZE Spielfeld (Mock-Frame 1920×1080) — adaptive
   16:9 wie Game 4: max-width folgt dem Höhenbudget × 16/9, bleibt das
   Fenster schmal, klemmt die Breite und die Höhe folgt dem Verhältnis.
   Die linke Navigationssäule liegt IN der Bühne (Mock: zurück x 208 /
   y 76, Level-Chips x 208, y 193/253/311), damit Raster und CTA wie im
   Mock auf die volle Frame-Breite zentriert bleiben. Level 2/3 laufen
   als intern scrollbare Vollfläche derselben Bühne. Kein Header, kein
   „Versuche“-Zähler mehr (Nutzerwunsch). */
.game9-play {
    position: relative;
    width: 100%;
    max-width: calc((calc(100vh - 28px) / 1.05) * 1.77778);
    max-width: calc((calc(100dvh - 28px) / 1.05) * 1.77778);
    aspect-ratio: 1920 / 1080;
    container-type: size;
    margin: 0 auto;
    text-align: center;
}

/* Linke Navigationssäule — Mock-Maße 5929 (Frame-px ÷ 10,8 = cqh):
   „← zur Intro“ 24 px Bold bei x 196 / y 208, Level-Chips 24 px Bold
   bei x 242 auf y 324/384/444 (60 px Abstand). Aktueller Level =
   Orange (Mock #E56837 → --pp-accent), gesperrt Grau #A6A6A6 —
   Textlabels ohne Pillenrahmen wie im Mock (Stil wie .game10-back). */
.game9-side {
    position: absolute;
    inset: 0;
    z-index: 3;
    pointer-events: none; /* Klicks nur auf die echten Elemente */
    text-align: left;
}

.game9-back {
    position: absolute;
    top: 19.259cqh; /* 208/10,8 */
    left: 18.148cqh; /* 196/10,8 */
    padding: 0;
    border: none;
    background: none;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.222cqh; /* 24 px */
    line-height: 1;
    letter-spacing: -0.01em;
    color: var(--pp-accent);
    cursor: pointer;
    pointer-events: auto;
}

.game9-level-chips {
    position: absolute;
    top: 30cqh; /* 324/10,8 */
    left: 22.407cqh; /* 242/10,8 */
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3.704cqh; /* 60 px zwischen den Labels (Zeile 20 px) */
    pointer-events: auto;
}

.game9-chip {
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

.game9-chip:hover:not(:disabled) {
    color: var(--pp-accent);
}

.game9-chip.current {
    color: var(--pp-accent);
}

.game9-chip.locked {
    color: #a6a6a6;
    cursor: not-allowed;
}

/* Erklärabsatz — gleiche Kappen-Logik wie das Brett: 680 px im
   Vollbild, in kleineren Ansichten max. 104cqh, damit auch der
   schmalere Textblock nie über die Level-Labels rutscht */
.game9-task {
    max-width: min(680px, 104cqh);
    margin: 0 auto 12px;
    font-size: 14px;
}

/* ── Level 1: CAPTCHA als 1:1-Bühne (FigCraft-Node 29 „Game9“,
   1920×1080) ────────────────────────────────────────────────────────
   Wie Game 4: 1 cqh = 1 % der Bühnenhöhe = 10,8 Mock-px. Vermessen
   im Node: Task-Satz y 76–124 (30 px Medium), Raster y 177–824 exakt
   mittig (Kachel 204 px, Ecken r 9,4, Spaltenlücke ~16 px,
   Zeilenlücke ~17,5 px), Absenden y 942–1021 (79 px hoch — kanoni-
   scher CTA-Platz wie Game 4). Das Node-Hintergrundbild „image 174“
   ist ein Schraffur-Platzhalter → weißes Bühnen-Background. Die
   16:9-Bühne selbst ist .game9-play (oben) — dieses Layer füllt sie
   komplett, alle cqh-Werte bleiben unverändert gültig. */
.game9-l1-stage {
    position: absolute;
    inset: 0;
}

/* Aufgaben-Headline (Mock: „Satz mit Bildsymbol“, y 76–124, 30 px,
   zentriert; Farbe Mock-Orange #e56837 → Kanon --pp-accent).
   Nutzerwunsch 12/2026: ALLE Level-Headlines einheitlich Bold 30 px
   und mittig — der Mock hatte Medium, das ist überstimmt */
.game9-root h2.game9-l1-task {
    position: absolute;
    top: 7.037cqh; /* 76/10,8 */
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 700;
    font-size: 2.778cqh; /* 30 px */
    line-height: 1.35; /* Mock 135 % */
    letter-spacing: -0.011em; /* Mock -1,1 % */
}

/* 3×3-Raster: Zentrierung über left/right + margin statt translateX —
   die Kacheln haben einen Hover-Lift (Game-4-Lektion) */
.game9-captcha-grid {
    position: absolute;
    top: 16.389cqh; /* 177/10,8 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    display: grid;
    grid-template-columns: repeat(3, 18.885cqh); /* 204 px */
    gap: 1.625cqh 1.542cqh; /* Zeilen 17,55 px / Spalten 16,65 px */
}

.game9-tile {
    position: relative;
    width: 18.885cqh; /* 204 px */
    aspect-ratio: 1 / 1;
    border: 0.37cqh solid transparent; /* Mock randlos; Auswahl braucht Raum */
    border-radius: 0.87cqh; /* 9,4 px im Mock */
    background: #fff;
    padding: 0;
    cursor: pointer;
    overflow: hidden;
    transition: border-color 0.15s ease, transform 0.15s ease, background 0.15s ease;
}

.game9-tile img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    pointer-events: none;
}

.game9-tile-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    font-size: 5.185cqh; /* 56 px */
    background: #fdf8f3;
}

.game9-tile:hover:not(:disabled) {
    transform: translateY(-2px);
}

.game9-tile.selected {
    border-color: #0b27c6;
}

/* Auswahl-Häkchen: Check-circle-Icon (FigCraft Node 209) — der blaue
   Kreis mit weißem Haken ist im Icon selbst enthalten. */
.game9-tile-check {
    position: absolute;
    top: 0.556cqh; /* 6 px */
    left: 0.556cqh;
    width: 2.222cqh; /* 24 px */
    height: 2.222cqh;
}

.game9-tile-check img {
    display: block;
    width: 100%;
    height: 100%;
}

.game9-tile.wrong {
    border-color: var(--pp-accent);
    background: #ffece3;
    animation: game9-shake 0.3px ease;
}

/* CTA auf dem Kanon-Platz (Mock: y 942–1021 = 79 px hoch, 28 px Extra
   Bold) — Level 1/3 innerhalb ihres Bühnen-Layers, Level 2 als direktes
   Kind der Bühne (außerhalb des scrollbaren Wraps, damit der Button
   unabhängig von der Inhaltshöhe immer an derselben Stelle steht).
   Zentrierung über left/right + margin — kein translateX, sonst
   springt der Button beim Hover-Lift der BaseButton seitlich. */
.game9-l1-stage :deep(.game9-stage-cta),
.game9-play > .game9-stage-cta {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    height: 7.315cqh; /* 79 px */
    padding: 0 3.7cqh; /* 40 px */
    font-size: 2.593cqh; /* 28 px */
    border-radius: 999px;
}

/* Rückmelde-Toast nach „Absenden“ (ui/FeedbackToast, Mock 5929
   „Rectangle 54“: 450×49, r 40, #DCFCE7 an y 866, zentriert; Text
   „Super! Du hast Level 1 geschafft.“) — die Pille selbst ist
   position-frei, hier steht nur ihre Spielposition */
.game9-toast-slot {
    position: absolute;
    top: 80.185cqh; /* 866/10,8 */
    left: 50%;
    transform: translateX(-50%);
    max-width: 96%;
    z-index: 2;
}

/* Level 2/3: Vollfläche über die ganze Bühne, intern scrollbar —
   Level 2 bewusst im alten Fluss-Layout (Nutzerwunsch: „war eigentlich
   schon gut“), die Rückmeldung kommt als Toast statt Popup. Padding
   symmetrisch: Genau wie in Level 1/3 zentriert der Inhalt über die
   GANZE Bühne (vorher reservierte er links die Navigationssäule und
   saß damit rechts versetzt); oben beginnt er auf der Mock-Höhe y 76
   wie die übrigen Headlines */
.game9-l2l3-wrap {
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    overflow-y: auto;
    padding: 7.037cqh 2cqh 2cqh;
}

/* Level-2-Headline: identische Typografie wie Level 1/3 — 30 px Bold,
   zentriert (Nutzerwunsch: Headlines einheitlich). Der Selektor muss
   die generische h2-Regel (0,2,1 durch :not) übertreffen, daher der
   Doppel-Klassen-Präfix */
.game9-root .game9-l2l3-wrap h2 {
    margin: 0 auto 12px;
    font-weight: 700;
    font-size: 2.778cqh; /* 30 px */
    line-height: 1.35;
    letter-spacing: -0.011em;
    text-align: center;
}

/* ── Level 2: Zuordnungs-Brett (Drag & Swap) ──
   Fünf Spalten: oben Bild, unten Text — richtig ist die Spalte, deren
   Bild und Text zusammengehören. Gezogen wird mit Pointer-Events; die
   gezogene Karte bekommt pointer-events: none, damit elementFromPoint
   das Ziel darunter findet. Tausch-Ziel ist immer eine Karte in
   derselben Reihe. marginTop 6cqh: Toast und CTA sitzen unten auf dem
   Kanon-Platz — das Brett rückt etwas nach unten (Nutzerwunsch),
   damit die Fläche nicht oben leer bleibt */
.game9-pairs-board {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
    /* Breite kappen: Zentriert auf der Bühne darf das Brett die
       Level-Labels links (enden bei ~31cqh) nie überlagen. Im Voll-
       bild greift weiterhin die 850-px-Grenze (Nutzer: „im Vollbild
       passt es“); in kleineren Ansichten schrumpft das Brett auf
       108cqh — linke Kante bei 34,9cqh, mit Luft rechts der Labels —
       und bleibt dabei mittig statt nach rechts verschoben zu werden */
    max-width: min(850px, 108cqh);
    margin: 6cqh auto 14px;
}

.game9-pair-col {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
}

.game9-drag-card {
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
}

.game9-drag-card.dragging {
    position: relative;
    z-index: 5;
    pointer-events: none;
    cursor: grabbing;
    box-shadow: 0 8px 18px rgba(74, 56, 46, 0.25);
    /* Der Transform folgt dem Zeiger frame-weise (imperativ, siehe
       scheduleDragFrame) — eine Transition würde jeden Write neu starten
       und die Karte würde dem Finger hinkend hinterherziehen. */
    transition: none;
}

/* Ausgewählte Karte (Klick-Tausch, Nutzerwunsch 12/2026): blauer Rahmen
   plus blauer Ring, damit die Auswahl auch bei vollflächigen Bildern
   klar sichtbar ist (Nutzer-Rückmeldung: Umrandung als Feedback). */
.game9-drag-card.selected {
    border-color: #0b27c6;
    box-shadow:
        0 0 0 3px rgba(11, 39, 198, 0.3),
        0 4px 10px rgba(11, 39, 198, 0.25);
}

.game9-pairs-board.done .game9-drag-card {
    cursor: default;
}

.game9-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    /* Quadratisch wie die 500×500-Bilder — so füllt jedes Bild die Karte */
    aspect-ratio: 1 / 1;
    padding: 0;
    border: 2.5px solid #d9c9bd;
    border-radius: 14px;
    background: #fff;
    cursor: pointer;
    overflow: hidden;
    text-align: center;
    transition:
        border-color 0.15s ease,
        transform 0.15s ease,
        box-shadow 0.15s ease;
}

.game9-card.is-img {
    padding: 0;
}

.game9-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 0;
    pointer-events: none;
}

/* Textkarten behalten Innenabstand für die Beschreibung */
.game9-card.is-text {
    padding: 10px;
}

.game9-card-fallback {
    font-size: 44px;
    line-height: 1;
}

.game9-card-text {
    font-family: var(--pp-body-font);
    font-size: 13.5px;
    line-height: 1.4;
    color: #4a382e;
}

.game9-card:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 4px 10px rgba(74, 56, 46, 0.12);
}

/* Karten-Häkchen: Check-circle-Icon (FigCraft Node 209) — der blaue
   Kreis mit weißem Haken ist im Icon selbst enthalten. */
.game9-card-check {
    position: absolute;
    top: 6px;
    right: 8px;
    width: 22px;
    height: 22px;
}

.game9-card-check img {
    display: block;
    width: 100%;
    height: 100%;
}

@keyframes game9-shake {
    0%,
    100% {
        transform: translateX(0);
    }
    25% {
        transform: translateX(-5px);
    }
    50% {
        transform: translateX(5px);
    }
    75% {
        transform: translateX(-3px);
    }
}

/* ── Level 3: Annotationsszene auf der Bühne (Mock figcraft://node/5991:
   Foto 823×645,67 an x 538,5 / y 177, r 20 — Nutzer-Zuschnitt, damit
   nichts runterscrollen muss). Foto größer als im Mock und zentriert
   (Nutzerwunsch 12/2026: erst „nach unten ist Platz“, dann „minimal
   kleiner“): oben 13,5cqh unter der Aufgabe, Unterkante 79cqh knapp
   über dem Toast-Platz (y 866 = 80,185cqh). Breite folgt dem
   Foto-Verhältnis 823 : 645,67, damit das Bild die Fläche randlos
   füllt */
.game9-annotate-frame {
    position: absolute;
    top: 13.5cqh;
    left: 47.139cqh; /* (Bühnenbreite 177,78 − 83,5)/2 — exakt zentriert */
    width: 83.5cqh;
    height: 65.5cqh; /* Unterkante 79cqh — über dem Toast */
    border-radius: 1.852cqh; /* 20 px */
    overflow: hidden;
    background: #f2efe4;
}

.game9-svg {
    display: block;
    width: 100%;
    height: 100%;
}

/* Rechtecke aufziehen: Fadenkreuz, kein Text-Markieren beim Ziehen */
.game9-annotate {
    cursor: crosshair;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
}

@media (max-width: 760px) {
    .game9-pairs-board {
        grid-template-columns: repeat(2, 1fr);
    }

    .game9-captcha-grid {
        max-width: 100%;
    }
}
</style>