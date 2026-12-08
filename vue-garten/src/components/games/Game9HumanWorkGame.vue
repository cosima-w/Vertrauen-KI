<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BackButton from "@/components/ui/BackButton.vue"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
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
const isLastLevel = computed(() => levelIndex.value === game9Data.levels.length - 1)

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
const correctCount = computed(() =>
    game9Data.captcha.tiles.filter((tile) => tile.hasNumber).length,
)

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
// „Überprüfen“-Button. Beide Reihen sind mischbar; getauscht wird,
// indem eine Karte auf eine andere in derselben Reihe gezogen wird —
// oder (Nutzerwunsch 12/2026) indem zwei Karten derselben Reihe
// nacheinander angeklickt werden. Nach einer Prüfung wird NICHT
// markiert, welche Karten falsch sind — die Fehlermeldung nennt nur
// die Anzahl (Nutzerwunsch: „Umrandungen weglassen“).
// Drag läuft über Pointer-Events (Maus + Touch), wie in Level 3.
const imgOrder = ref([]) // pairId je Spalte — obere Reihe (Bilder)
const txtOrder = ref([]) // pairId je Spalte — untere Reihe (Texte)
const dragging = ref(null) // { type, col, dx, dy, startX, startY, moved }
const selectedCard = ref(null) // { type, col } — erste angeklickte Karte (Klick-Tausch)
const pairFeedback = ref(null) // { kind: "fail", text }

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

// Klick-Tausch (Nutzerwunsch 12/2026): Erste Karte anklicken wählt sie aus
// (blauer Rahmen), die zweite Karte derselben Reihe tauscht mit ihr. Ein
// Klick auf die ausgewählte Karte hebt die Auswahl auf, ein Klick auf eine
// Karte der anderen Reihe verlagert die Auswahl dorthin. Ein echter Drag
// (mit Bewegung) löst keinen Klick aus — dafür suppressClickAfterDrag.
let suppressClickAfterDrag = false

function onCardClick(type, col) {
    if (levelDone.value || dragging.value) return
    if (suppressClickAfterDrag) {
        suppressClickAfterDrag = false
        return
    }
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
// überschritten ist — ein kurzer Tap soll nichts verrücken
function dragStyle(type, col) {
    const d = dragging.value
    if (!isDragging(type, col) || !d.moved) return undefined
    return { transform: `translate(${d.dx}px, ${d.dy}px)` }
}

function onDragStart(event, type, col) {
    if (levelDone.value || dragging.value) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    // Nach einem Drag mit Bewegung soll der abschließende Click-Event
    // keine Karte auswählen
    suppressClickAfterDrag = false
    // Jede neue Bewegung macht das letzte Prüfergebnis rückgängig
    pairFeedback.value = null
    dragging.value = {
        type,
        col,
        dx: 0,
        dy: 0,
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
    d.dx = event.clientX - d.startX
    d.dy = event.clientY - d.startY
    if (!d.moved && Math.hypot(d.dx, d.dy) > 6) d.moved = true
}

function removeDragListeners() {
    window.removeEventListener("pointermove", onDragMove)
    window.removeEventListener("pointerup", onDragEnd)
    window.removeEventListener("pointercancel", onDragCancel)
}

function onDragCancel() {
    removeDragListeners()
    dragging.value = null
}

function onDragEnd(event) {
    removeDragListeners()
    const d = dragging.value
    dragging.value = null
    if (!d || !d.moved) return
    // Echter Zug: der abschließende Click-Event darf keine Auswahl anstoßen
    suppressClickAfterDrag = true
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
        pairFeedback.value = null
        completeLevel()
        return
    }
    // Nutzerwunsch 12/2026: nicht markieren, WELCHE Karten falsch sind —
    // die Meldung nennt nur die Anzahl, keine Umrandungen/Shake mehr
    pairFeedback.value = {
        kind: "fail",
        text: `❌ Noch nicht ganz: ${wrong.length} ${wrong.length === 1 ? "Paar passt" : "Paare passen"} nicht. Tausche die Karten und prüfe erneut!`,
    }
}

// ── Level 3: Objekte umranden (Annotation) ───────────────────────────────────
const scene = game9Data.scene
const foundIds = ref([]) // IDs der umrandeten Töpfe
const userBoxes = ref([]) // { id, x, y, w, h } — aufgezogene Rechtecke (px)
const wrongRect = ref(null) // { x, y, w, h } — Fehlversuch (blinkt rot)
const wrongClicks = ref(0)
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
        if (foundIds.value.length === pots.length) completeLevel()
        return
    }
    wrongClicks.value += 1
    wrongRect.value = rect
    if (wrongTimer) clearTimeout(wrongTimer)
    wrongTimer = setTimeout(() => {
        wrongRect.value = null
    }, 600)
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
    suppressClickAfterDrag = false
    pairFeedback.value = null
    foundIds.value = []
    userBoxes.value = []
    wrongRect.value = null
    drawStart.value = null
    drawRect.value = null
    wrongClicks.value = 0
    view.value = "play"
}

function startGame() {
    // Immer mit Level 1 beginnen — weitere Level sind über die
    // Level-Chips oben erreichbar
    enterLevel(0)
}

function nextStep() {
    if (isLastLevel.value) {
        view.value = "debrief"
        return
    }
    enterLevel(levelIndex.value + 1)
}

function restart() {
    enterLevel(0)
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
                <BackButton label="Intro" @click="backToIntro" />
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

                    <!-- Fehlermeldung nach „Absenden“ mit falscher Auswahl
                         (captchaFeedback fail — toggleTile räumt beim nächsten
                         Klick wieder auf) -->
                    <p
                        v-if="captchaFeedback && captchaFeedback.kind === 'fail'"
                        class="game9-l1-error"
                        role="alert"
                    >
                        {{ captchaFeedback.text }}
                    </p>

                    <!-- Absenden (Mock: y 942–1021 — kanonischer CTA-Platz) -->
                    <BaseButton
                        v-if="tiles.length > 0"
                        class="game9-l1-cta"
                        variant="primary"
                        @click="submitCaptcha"
                        :disabled="selectedTiles.length === 0"
                    >
                        Absenden
                    </BaseButton>

                    <!-- Level geschafft: Auflösung + Weiter (Overlay) -->
                    <div v-if="levelDone" class="game9-l1-done">
                        <strong>
                            ✅ Level {{ currentLevel.id }} geschafft — alle
                            {{ correctCount }} Zahlen-Kacheln gefunden!
                        </strong>
                        <p>{{ currentLevel.rule }}</p>
                        <BaseButton class="game9-cta" variant="primary" size="md" @click="nextStep">
                            Weiter zu Level {{ currentLevel.id + 1 }}
                        </BaseButton>
                    </div>
                </div>
            </template>

            <!-- ── Level 2: Bild ↔ Beschreibung ziehen & prüfen ── -->
            <template v-else-if="levelIndex === 1">
                <div class="game9-l2l3-wrap">
                <h2>Ordne jedes Bild über die passende Beschreibung.</h2>
                <p class="game9-task">
                    Ziehe eine Karte auf eine andere in derselben Reihe — oder
                    klicke zwei Karten derselben Reihe nacheinander an —, um sie
                    zu tauschen. Bild und Beschreibung gehören untereinander.
                    Prüfe dann dein Ergebnis.
                </p>

                <div class="game9-pairs-board" :class="{ done: levelDone }">
                    <div v-for="(imgPairId, col) in imgOrder" :key="col" class="game9-pair-col">
                        <!-- Bild-Karte (obere Reihe) -->
                        <div
                            class="game9-card game9-drag-card is-img"
                            :class="{ dragging: isDragging('img', col), selected: isSelected('img', col) }"
                            :style="dragStyle('img', col)"
                            data-drop="img"
                            :data-col="col"
                            @pointerdown="onDragStart($event, 'img', col)"
                            @click="onCardClick('img', col)"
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
                            :style="dragStyle('txt', col)"
                            data-drop="txt"
                            :data-col="col"
                            @pointerdown="onDragStart($event, 'txt', col)"
                            @click="onCardClick('txt', col)"
                        >
                            <span class="game9-card-text">{{ pairOf(txtOrder[col]).text }}</span>
                            <span v-if="levelDone" class="game9-card-check" aria-hidden="true">
                                <img :src="checkCircleUrl" alt="" />
                            </span>
                        </div>
                    </div>
                </div>

                <div
                    v-if="pairFeedback"
                    class="game9-feedback"
                    :class="pairFeedback.kind === 'ok' ? 'is-ok' : 'is-fail'"
                >
                    {{ pairFeedback.text }}
                </div>

                <BaseButton
                    v-if="!levelDone"
                    class="game9-cta"
                    variant="primary"
                    size="md"
                    :disabled="!!dragging"
                    @click="checkPairs"
                >
                    Überprüfen
                </BaseButton>

                <!-- Level geschafft: Auflösung + Weiter -->
                <div v-if="levelDone" class="game9-level-done game9-level-done--flow">
                    <strong>
                        ✅ Level {{ currentLevel.id }} geschafft — alle
                        {{ game9Data.pairs.length }} Paare nach
                        {{ attempts }} {{ attempts === 1 ? "Versuch" : "Versuchen" }}!
                    </strong>
                    <p>{{ currentLevel.rule }}</p>
                    <BaseButton class="game9-cta" variant="primary" size="md" @click="nextStep">
                        {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${currentLevel.id + 1}` }}
                    </BaseButton>
                </div>
                </div>
            </template>

            <!-- ── Level 3: Objekte umranden (Vollfläche in der Bühne) ── -->
            <template v-else>
                <div class="game9-l2l3-wrap">
                <h2>Umrande das Objekt!</h2>
                <p class="game9-task">{{ scene.task }}</p>

                <div class="game9-stage">
                    <svg
                        ref="svgRef"
                        class="game9-svg game9-annotate"
                        :viewBox="`0 0 ${scene.viewW} ${scene.viewH}`"
                        role="img"
                        aria-label="Regal mit vielen Blumentöpfen"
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
                        <g v-if="!imgOk[scene.file]">
                            <rect width="600" height="900" fill="#f2efe4" />
                            <text
                                x="300"
                                y="450"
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

                    <!-- Level geschafft -->
                    <div v-if="levelDone" class="game9-level-done">
                        <strong>
                            ✅ Level {{ currentLevel.id }} geschafft — alle
                            {{ pots.length }} Blumentöpfe umrandet
                            <template v-if="wrongClicks"> ({{ wrongClicks }} {{ wrongClicks === 1 ? "Fehlversuch" : "Fehlversuche" }})</template>!
                        </strong>
                        <p>{{ currentLevel.rule }}</p>
                        <BaseButton class="game9-cta" variant="primary" size="md" @click="nextStep">
                            {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${currentLevel.id + 1}` }}
                        </BaseButton>
                    </div>
                </div>

                <div class="game9-status">
                    Umrandet: {{ foundIds.length }} von {{ pots.length }}
                    <template v-if="wrongClicks"> · Fehlversuche: {{ wrongClicks }}</template>
                </div>


                </div>
            </template>
        </div>

        <!-- ══ Aufklärung ══ -->
        <div v-else class="game-screen game9-debrief">
            <div class="game9-header-row">
                <BackButton
                    label="Level 3"
                    @click="enterLevel(game9Data.levels.length - 1)"
                />
            </div>

            <div class="game-icon">🧑‍💻</div>
            <h2>{{ game9Data.debrief.title }}</h2>

            <div class="game9-learn-box">
                <strong>⚠️ Das Wichtigste</strong>
                {{ game9Data.debrief.text }}
            </div>

            <div class="game9-actions">
                <BaseButton class="game9-cta" variant="primary" size="md" @click="restart">
                    Nochmal spielen
                </BaseButton>
                <BaseButton class="game9-cta" variant="primary" size="md" @click="finish">
                    Abschließen ✅
                </BaseButton>
            </div>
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

.game9-cta {
    margin-top: 14px;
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
    aspect-ratio: 1920 / 1080;
    container-type: size;
    margin: 0 auto;
    text-align: center;
}

.game9-header-row {
    display: flex;
    align-items: center;
    gap: 12px;
    max-width: 850px;
    margin-left: auto;
    margin-right: auto;
    margin-top: 26px;
    margin-bottom: 10px;
}

/* Linke Navigationssäule — Mock-Maße (Frame-px ÷ 10,8 = cqh):
   „zurück“-Pille 106×40 bei x 208 / y 76 (gleiche Zeile wie der
   Task-Satz), Level-Chips darunter mit 20 px Abstand, Label 20 px.
   Aktueller Level = Orange (Mock #D93B0B → --pp-accent), gesperrte
   Grau #A3A3A3 — beides Textlabels ohne Pillenrahmen wie im Mock. */
.game9-side {
    position: absolute;
    top: 7.037cqh; /* 76/10,8 */
    left: 19.259cqh; /* 208/10,8 */
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 7.13cqh; /* 77 px zwischen zurück und Level 1 */
    z-index: 3;
    text-align: left;
}

.game9-side :deep(.back-btn) {
    font-size: 1.852cqh; /* 20 px Mock-Label */
    padding: 0.741cqh 1.667cqh; /* Mock-Pille 40 px hoch */
}

.game9-level-chips {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.852cqh; /* 20 px Mock-Abstand */
}

.game9-chip {
    padding: 0;
    border: none;
    background: none;
    color: #b45a33;
    font-family: var(--pp-heading-font);
    font-weight: 600;
    font-size: 1.852cqh; /* 20 px */
    line-height: 3.704cqh; /* Mock-Zeilenhöhe 40 px */
    cursor: pointer;
}

.game9-chip:hover:not(:disabled) {
    color: var(--pp-accent);
}

.game9-chip.current {
    color: var(--pp-accent);
    font-weight: 700;
}

.game9-chip.locked {
    color: #a3a3a3;
    cursor: not-allowed;
}

.game9-task {
    max-width: 680px;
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

/* Aufgabe (Mock: „Satz mit Bildsymbol“, y 76–124, 30 px Medium,
   zentriert; Mock-Orange #e56837 → Kanon --pp-accent) */
.game9-root h2.game9-l1-task {
    position: absolute;
    top: 7.037cqh; /* 76/10,8 */
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 500;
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
    gap: 1.625cqh 1.5cqh; /* Zeilen 17,5 px / Spalten 16 px */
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

/* Absenden (Mock: y 942–1021 = 79 px hoch, 205 px breit inkl. 40 px
   Seiten-Polster, 28 px Extra Bold). CTA-Kanon-Platz wie Game 4;
   Zentrierung über left/right + margin — kein translateX, sonst
   springt der Button beim Hover-Lift der BaseButton seitlich. */
.game9-l1-stage :deep(.game9-l1-cta) {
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

/* Auflösung nach dem Lösen (nicht im Mock — App-Stil als Overlay
   über dem Raster; px-Typografie bewusst wie die anderen Level) */
.game9-l1-done {
    position: absolute;
    top: 28cqh;
    left: 0;
    right: 0;
    margin: 0 auto;
    box-sizing: border-box;
    width: min(66cqh, calc(100% - 4cqh));
    padding: 1.8cqh 2.4cqh;
    border: 1px solid var(--pp-pill);
    border-left: 4px solid var(--pp-accent);
    border-radius: 14px;
    background: #ffece3;
    text-align: left;
    z-index: 2;
}

.game9-l1-done strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.game9-l1-done p {
    margin: 0 0 2px;
    font-size: 12.5px;
    line-height: 1.45;
    color: #6b4a3a;
}

/* Fehlermeldung nach „Absenden“ bei falscher Auswahl (nicht im Mock —
   App-Stil im Mock-Spatium zwischen Raster-Ende y 824 und CTA y 942).
   Verschwindet, sobald eine Kachel neu angeklickt wird (toggleTile). */
.game9-l1-error {
    position: absolute;
    top: 81.5cqh; /* Mock-Lücke Raster → CTA: y ~883 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    max-width: 70%;
    font-family: var(--pp-heading-font);
    font-weight: 600;
    font-size: 1.852cqh; /* 20 px */
    line-height: 1.3;
    color: #c4552e;
    z-index: 2;
}

/* Level 2/3: Vollfläche rechts der Navigationssäule, intern scrollbar —
   links bleibt das Mock-Spatium der Säule frei (Level-3-Label endet
   bei ~x 315 = 29,2 cqh) */
.game9-l2l3-wrap {
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    overflow-y: auto;
    padding: 2.778cqh 2cqh 2cqh 31.481cqh;
}

.game9-feedback {
    max-width: 560px;
    margin: 12px auto 0;
    padding: 8px 14px;
    border-radius: 12px;
    font-size: 13.5px;
    text-align: center;
}

.game9-feedback.is-ok {
    border: 1.5px solid #0b27c6;
    background: rgba(11, 39, 198, 0.07);
    color: #0b27c6;
}

.game9-feedback.is-fail {
    border: 1.5px solid var(--pp-accent);
    background: #ffece3;
    color: #c4552e;
}

/* ── Level 2: Zuordnungs-Brett (Drag & Swap) ──
   Fünf Spalten: oben Bild, unten Text — richtig ist die Spalte, deren
   Bild und Text zusammengehören. Gezogen wird mit Pointer-Events; die
   gezogene Karte bekommt pointer-events: none, damit elementFromPoint
   das Ziel darunter findet. Tausch-Ziel ist immer eine Karte in
   derselben Reihe. */
.game9-pairs-board {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
    max-width: 850px;
    margin: 0 auto 14px;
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
}

/* Ausgewählte Karte (Klick-Tausch, Nutzerwunsch 12/2026): blauer Rahmen
   wie die Kachel-Auswahl in Level 1. Falsche Karten werden nach dem
   Prüfen bewusst NICHT markiert (Nutzerwunsch: Umrandungen weglassen). */
.game9-drag-card.selected {
    border-color: #0b27c6;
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
        border-color 0.15px ease,
        transform 0.15px ease,
        box-shadow 0.15px ease;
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

.game9-status {
    max-width: 680px;
    margin: 12px auto 0;
    padding: 5px 12px;
    border: 1px dashed #e3c3ae;
    border-radius: 10px;
    background: #fdf8f3;
    font-weight: 600;
    text-align: center;
    font-size: 13.5px;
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

/* ── Level 3: Annotationsszene (Hochformat) ── */
.game9-stage {
    position: relative;
    max-width: 560px;
    margin: 0 auto;
    border: 1px solid var(--pp-pill);
    border-radius: 18px;
    background: #fdf8f3;
    overflow: hidden;
}

.game9-svg {
    display: block;
    width: 100%;
    height: auto;
}

/* Rechtecke aufziehen: Fadenkreuz, kein Text-Markieren beim Ziehen */
.game9-annotate {
    cursor: crosshair;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
}

.game9-marker-pulse {
    animation: game9-pulse 1.6px ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: center;
}

@keyframes game9-pulse {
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

.game9-level-done {
    position: absolute;
    left: 50%;
    bottom: 14px;
    transform: translateX(-50%);
    width: min(520px, calc(100% - 32px));
    padding: 12px 16px;
    border: 1px solid var(--pp-pill);
    border-left: 4px solid var(--pp-accent);
    border-radius: 14px;
    background: #ffece3;
    text-align: left;
    z-index: 2;
}

.game9-level-done strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.game9-level-done p {
    margin: 0 0 2px;
    font-size: 12.5px;
    line-height: 1.45;
    color: #6b4a3a;
}

/* Fluss-Variante (Level 1/2): normal im Textfluss statt absolut */
.game9-level-done--flow {
    position: static;
    transform: none;
    width: min(680px, 100%);
    margin: 12px auto 0;
}

/* ── Aufklärung ── */
.game9-learn-box {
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

.game9-learn-box strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.game9-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 6px;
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