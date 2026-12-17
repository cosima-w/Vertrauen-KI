<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import BackButton from "@/components/ui/BackButton.vue"
import FeedbackToast from "@/components/ui/FeedbackToast.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import TipBox from "@/components/ui/TipBox.vue"
import TipToggle from "@/components/ui/TipToggle.vue"
import Game6StartArt from "./Game6StartArt.vue"
import { game6Data } from "@/data/games/game6"
// Blauer Haken (Check-circle, FigCraft Node 209) für gelöste Zonen-Titel
import checkCircleUrl from "@/assets/icons/check-circle.svg"

const emit = defineEmits(["completed"])

const view = ref("intro")
const roundIndex = ref(0)
const placements = ref([])
const poolOrder = ref([])
const selectedTile = ref(null)
const dragIndex = ref(null)
const dragOverZone = ref(null)
const checked = ref(false)
const lastScore = ref(0)
const solved = ref(game6Data.rounds.map(() => false))
const startedRounds = ref(game6Data.rounds.map(() => false))

const currentRound = computed(() => game6Data.rounds[roundIndex.value])
const totalImages = computed(() => currentRound.value.images.length)
const isSolved = computed(() => solved.value[roundIndex.value])
const isLastRound = computed(() => roundIndex.value === game6Data.rounds.length - 1)
const remaining = computed(
    () => placements.value.filter((placement) => placement === "pool").length,
)
const allAssigned = computed(() => remaining.value === 0)

const poolTiles = computed(() =>
    poolOrder.value.filter((index) => placements.value[index] === "pool"),
)

function zoneTiles(which) {
    return poolOrder.value.filter((index) => placements.value[index] === which)
}

function zoneGroup(which) {
    const round = currentRound.value
    const tiles = zoneTiles(which)
    if (tiles.length === 0) return null
    const group = round.images[tiles[0]].group
    return group === "A" ? round.groupA : round.groupB
}

function zoneTitle(which) {
    const round = currentRound.value
    if (isSolved.value) {
        // Der blaue Haken (Check-circle-Icon) sitzt separat im Template
        return zoneGroup(which) || "Gruppe"
    }
    return which === "A" ? round.groupALabel : round.groupBLabel
}

function shuffledIndices(count) {
    const indices = Array.from({ length: count }, (_, i) => i)
    for (let i = indices.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[indices[i], indices[j]] = [indices[j], indices[i]]
    }
    return indices
}

function firstUnsolvedRound() {
    const index = solved.value.findIndex((done) => !done)
    return index === -1 ? game6Data.rounds.length - 1 : index
}

function resumeOrEnterRound() {
    const index = firstUnsolvedRound()
    roundIndex.value = index
    if (startedRounds.value[index]) {
        view.value = "round"
    } else {
        enterRound(index)
    }
}

function enterRound(index) {
    roundIndex.value = index
    placements.value = currentRound.value.images.map(() => "pool")
    poolOrder.value = shuffledIndices(currentRound.value.images.length)
    selectedTile.value = null
    dragIndex.value = null
    checked.value = false
    lastScore.value = 0
    startedRounds.value[index] = true
    view.value = "round"
}

function onTileClick(index) {
    if (isSolved.value) return
    selectedTile.value = selectedTile.value === index ? null : index
}

function onZoneClick(target) {
    if (isSolved.value) return
    if (selectedTile.value === null) return
    moveTile(selectedTile.value, target)
}

function onDragStart(event, index) {
    if (isSolved.value) {
        event.preventDefault()
        return
    }
    dragIndex.value = index
    if (event.dataTransfer) {
        event.dataTransfer.setData("text/plain", String(index))
        event.dataTransfer.effectAllowed = "move"
    }
}

function onDragOver(event) {
    event.preventDefault()
    if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "move"
    }
    dragOverZone.value = event.currentTarget.dataset.zone
}

function onDragLeave() {
    dragOverZone.value = null
}

function onDragEnd() {
    dragIndex.value = null
    dragOverZone.value = null
}

function onDrop(event, target) {
    event.preventDefault()
    dragOverZone.value = null
    if (isSolved.value) return
    let index = dragIndex.value
    if (event.dataTransfer) {
        const raw = event.dataTransfer.getData("text/plain")
        if (raw !== "") {
            const parsed = parseInt(raw, 10)
            if (!Number.isNaN(parsed)) index = parsed
        }
    }
    dragIndex.value = null
    if (index === null || index === undefined) return
    moveTile(index, target)
}

function moveTile(index, target) {
    if (isSolved.value) return
    if (placements.value[index] === target) return
    placements.value = placements.value.map((placement, i) =>
        i === index ? target : placement,
    )
    selectedTile.value = null
    checked.value = false
}

function resetRound() {
    if (isSolved.value) return
    placements.value = currentRound.value.images.map(() => "pool")
    selectedTile.value = null
    checked.value = false
}

function checkSolution() {
    const round = currentRound.value
    if (placements.value.some((placement) => placement === "pool")) return
    // Gruppierung zählt, nicht die Seite: Tauscht man links/rechts, bleibt
    // die Lösung richtig. Jede Zone muss in sich einheitlich sein, und die
    // beiden Zonen müssen verschiedene Gruppen enthalten.
    const zoneGroups = { A: [], B: [] }
    round.images.forEach((image, index) => {
        zoneGroups[placements.value[index]].push(image.group)
    })
    const uniform = (zone) => zone.length > 0 && zone.every((group) => group === zone[0])
    const separated = zoneGroups.A.length > 0 && zoneGroups.B.length > 0
        && zoneGroups.A[0] !== zoneGroups.B[0]
    if (uniform(zoneGroups.A) && uniform(zoneGroups.B) && separated) {
        solved.value = solved.value.map((done, i) => (i === roundIndex.value ? true : done))
        checked.value = false
    } else {
        // Teilscore: Bilder, die zur Mehrheits-Gruppe ihrer Zone gehören,
        // zählen als richtig zugeordnet.
        const majorityGroup = (zone) => {
            const counts = {}
            let best = null
            let bestCount = 0
            zone.forEach((group) => {
                counts[group] = (counts[group] ?? 0) + 1
                if (counts[group] > bestCount) {
                    best = group
                    bestCount = counts[group]
                }
            })
            return best
        }
        const zoneAGroup = majorityGroup(zoneGroups.A)
        const zoneBGroup = majorityGroup(zoneGroups.B)
        lastScore.value = round.images.filter((image, index) =>
            placements.value[index] === "A"
                ? image.group === zoneAGroup
                : image.group === zoneBGroup,
        ).length
        checked.value = true
    }
}

function nextRound() {
    if (roundIndex.value < game6Data.rounds.length - 1) {
        enterRound(roundIndex.value + 1)
    } else {
        view.value = "reflection"
    }
}

function backToLastRound() {
    roundIndex.value = game6Data.rounds.length - 1
    view.value = "round"
}

function restart() {
    roundIndex.value = 0
    placements.value = []
    poolOrder.value = []
    selectedTile.value = null
    dragIndex.value = null
    checked.value = false
    lastScore.value = 0
    solved.value = game6Data.rounds.map(() => false)
    startedRounds.value = game6Data.rounds.map(() => false)
    view.value = "intro"
}

function finish() {
    emit("completed")
}

// ------------------------------------------------------------
// KI-Hilfe (Mock 6497: Outline-Pill unten rechts an y 942):
// rundenspezifischer Tipp (game6Data.kiTip) — die geheime Regel
// wird nicht vorweggenommen. Outside-Click/Escape schließt.
// ------------------------------------------------------------
const tipOpen = ref(false)

function toggleTip() {
    tipOpen.value = !tipOpen.value
}

function onDocumentClick(event) {
    const target = event.target
    const inside = (selector) =>
        target instanceof Node &&
        typeof target.closest === "function" &&
        target.closest(selector)
    if (inside(".tip-toggle, .g6-tip-pop")) return
    tipOpen.value = false
}

function onDocumentKeydown(event) {
    if (event.key === "Escape") {
        tipOpen.value = false
    }
}

onMounted(() => {
    document.addEventListener("click", onDocumentClick)
    document.addEventListener("keydown", onDocumentKeydown)
})

onBeforeUnmount(() => {
    document.removeEventListener("click", onDocumentClick)
    document.removeEventListener("keydown", onDocumentKeydown)
})
</script>

<template>
    <div class="game6-root mini-game-box">
        <!-- ══ Startscreen („Finde das Muster!“) ══ -->
        <div v-if="view === 'intro'" class="game6-overview">
            <StartTitle :text="game6Data.title" />

            <Game6StartArt class="game6-art" />

            <TaskBox :label="game6Data.task.label" :text="game6Data.task.text" />

            <StartButton
                v-if="solved.length > 0 && solved.every((done) => done)"
                @click="view = 'reflection'"
            >
                Zur Reflexion
            </StartButton>
            <StartButton v-else @click="resumeOrEnterRound">
                Los geht’s
            </StartButton>
        </div>

        <!-- ══ Runde (Level-Screen, Mock figcraft://node/6497, 1920×1080):
             „← zur Intro“ + Level-Spalte links, orangefarbene Headline,
             Bild-Pool oben (weißes Feld, grauer Rand), zwei Ablage-Zonen
             (oranger Rand), Score/Hinweis als Kanon-Toast unten mittig,
             „Alles zurücklegen“ (Outline) + „Lösung überprüfen“ (gefüllt)
             + „KI-Hilfe“ (Outline) an y 942. Bildgröße = Mock-Platzhalter
             137,7 × 137,7. ══ -->
        <div v-else-if="view === 'round'" class="g6-stage">
            <button type="button" class="g6-back" @click="view = 'intro'">
                ← zur Intro
            </button>

            <!-- Level-Spalte (Mock: „Level 1/2/3“ an x 242, y 324/384/444;
                 aktiv orange, inaktiv grau) -->
            <div class="g6-levels">
                <span
                    v-for="(round, i) in game6Data.rounds"
                    :key="round.id"
                    class="g6-level"
                    :class="{ active: i === roundIndex }"
                >Level {{ i + 1 }}</span>
            </div>

            <!-- Headline (Mock „Satz": 30 px Bold, Zeile 135 %, orange,
                 zentriert — Kanon-Position wie Game 2/3/7) -->
            <h2 class="g6-headline">Sortiere die Bilder in zwei Gruppen mit je vier Bildern. Du weißt noch nicht, wonach sortiert wird.</h2>

            <!-- Bild-Pool (Mock „Auswahlfeld“: 1243×297 an 337/174,
                 Radius 28,3, Rand #a6a6a6; Bildkacheln 137,7²) -->
            <div
                class="g6-pool"
                :class="{ 'drag-over': dragOverZone === 'pool' }"
                data-zone="pool"
                @click="onZoneClick('pool')"
                @dragover="onDragOver"
                @dragleave="onDragLeave"
                @drop="onDrop($event, 'pool')"
            >
                <template v-if="!isSolved">
                    <div
                        v-for="index in poolTiles"
                        :key="index"
                        class="g6-tile"
                        :class="{ selected: selectedTile === index, dragging: dragIndex === index }"
                        :draggable="!isSolved"
                        @click.stop="onTileClick(index)"
                        @dragstart="onDragStart($event, index)"
                        @dragend="onDragEnd($event)"
                    >
                        <img
                            :src="currentRound.images[index].src"
                            :alt="'Bild ' + (index + 1) + ' (Level ' + currentRound.id + ')'"
                            draggable="false"
                        >
                    </div>
                    <div v-if="poolTiles.length === 0" class="g6-pool-hint">
                        Alle Bilder haben eine Gruppe ✔
                    </div>
                </template>
                <!-- Gelöst: Der leere Pool zeigt die Auflösung — geheime
                     Regel, Gruppen-Legende und Lektion -->
                <div v-else class="g6-reveal">
                    <div class="g6-reveal-rule">🔑 Geheime Regel: {{ currentRound.rule }}</div>
                    <div class="g6-legend">
                        <span class="g6-chip">Gruppe A = {{ currentRound.groupA }}</span>
                        <span class="g6-chip">Gruppe B = {{ currentRound.groupB }}</span>
                    </div>
                    <p class="g6-lesson">{{ currentRound.lesson }}</p>
                </div>
            </div>

            <!-- Ablage-Zonen (Mock: 613×297 an 337/967, y 505, Radius
                 28,3, oranger Rand #f69775; Titel Lora Semi Bold 24 px
                 an y 43, Kacheln unten) -->
            <div
                v-for="which in ['A', 'B']"
                :key="which"
                class="g6-zone"
                :class="['g6-zone-' + which.toLowerCase(), {
                    armed: selectedTile !== null && !isSolved,
                    revealed: isSolved,
                    'drag-over': dragOverZone === which,
                }]"
                :data-zone="which"
                @click="onZoneClick(which)"
                @dragover="onDragOver"
                @dragleave="onDragLeave"
                @drop="onDrop($event, which)"
            >
                <div class="g6-zone-title">
                    <img
                        v-if="isSolved"
                        :src="checkCircleUrl"
                        alt=""
                        class="g6-zone-check"
                    >
                    <span>{{ zoneTitle(which) }}</span>
                </div>
                <div v-if="zoneTiles(which).length === 0" class="g6-zone-hint">
                    Bilder hierher ziehen
                </div>
                <div v-else class="g6-zone-cards">
                    <div
                        v-for="index in zoneTiles(which)"
                        :key="index"
                        class="g6-tile"
                        :class="{ selected: selectedTile === index }"
                        :draggable="!isSolved"
                        @click.stop="onTileClick(index)"
                        @dragstart="onDragStart($event, index)"
                        @dragend="onDragEnd($event)"
                    >
                        <img
                            :src="currentRound.images[index].src"
                            :alt="'Bild ' + (index + 1) + ' (Level ' + currentRound.id + ')'"
                            draggable="false"
                        >
                    </div>
                </div>
            </div>

            <!-- Score/Hinweis (Mock „Rectangle 54“ + Text an y 865:
                 Kanon-Toast, rot bei Teiltreffer — ui/FeedbackToast in
                 Originalgröße; Hinweis ohne Pill, solange Bilder fehlen) -->
            <div class="g6-toast-slot">
                <p v-if="!allAssigned && !isSolved" class="g6-slot-hint">
                    Noch {{ remaining === 1 ? "1 Bild hat" : remaining + " Bilder haben" }} keine
                    Gruppe – ordne zuerst alle {{ totalImages }} Bilder zu.
                </p>
                <FeedbackToast
                    v-else-if="checked && !isSolved"
                    kind="fail"
                    :text="lastScore + ' von ' + totalImages + ' Bildern richtig zugeordnet.'"
                />
                <FeedbackToast
                    v-else-if="isSolved"
                    kind="ok"
                    :text="'Alle ' + totalImages + ' Bilder richtig zugeordnet!'"
                />
            </div>

            <!-- Aktions-Reihe (Mock: y 942 — „Alles zurücklegen“ Outline
                 an x 648, „Lösung überprüfen“ gefüllt an x 970; gelöst
                 führt der gefüllte Button zur nächsten Runde bzw. zur
                 Reflexion. Maße/Typo aus ui/BaseButton: 79 hoch, Label
                 Cabinet Grotesk Bold 28 px) -->
            <BaseButton
                v-if="!isSolved"
                class="g6-btn g6-btn-reset"
                variant="pill"
                @click="resetRound"
            >
                Alles zurücklegen
            </BaseButton>
            <BaseButton
                class="g6-btn g6-btn-check"
                variant="primary"
                :disabled="!isSolved && !allAssigned"
                @click="isSolved ? nextRound() : checkSolution()"
            >
                {{ isSolved ? (isLastRound ? "Zur Reflexion" : "Zur nächsten Runde") : "Lösung überprüfen" }}
            </BaseButton>

            <!-- KI-Hilfe (ui/TipToggle, Mock: Outline-Pill 173×79 unten
                 rechts an y 942) + Bubble, die nach oben aufklappt -->
            <div class="g6-tip-row">
                <TipToggle :open="tipOpen" @click="toggleTip" />
                <TipBox
                    v-if="tipOpen"
                    class="g6-tip-pop"
                    :text="currentRound.kiTip"
                />
            </div>
        </div>

        <div v-else-if="view === 'reflection'" class="game-screen game6-reflection">
            <div class="ptn-header-row">
                <BackButton label="Runde 3" @click="backToLastRound" />
            </div>

            <div class="game-icon">🧩</div>
            <h2>Reflexion</h2>

            <div class="token-learn-box warn">
                <strong>⚠️ Das Wichtigste</strong>
                KI-Modelle lernen Muster aus Trainingsdaten – nicht aus Regeln, die jemand
                eintippt. Du hast es gerade selbst durchgespielt: Beispiele anschauen,
                Hypothese bilden, prüfen, bei Fehlern umsortieren, erneut prüfen. Genau so
                entsteht Vorhersage aus Daten: Das Muster steckt in den Beispielen – und
                das Modell findet es nur, wenn es in den Daten deutlich genug enthalten
                ist.
            </div>

            <div class="ptn-impulses">
                <details
                    v-for="(impulse, index) in game6Data.impulses"
                    :key="index"
                    class="ptn-impulse"
                >
                    <summary>{{ impulse.title }}</summary>
                    <p>{{ impulse.text }}</p>
                </details>
            </div>

            <div class="ptn-actions">
                <button class="game-button" type="button" @click="restart">Nochmal spielen</button>
                <button class="game-button" type="button" @click="finish">Abschließen</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game6-root {
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    background: transparent;
    box-shadow: none;
    border-radius: 0;
    padding: 0;
    padding-right: 6px;
    zoom: 1.12;
    max-height: calc(calc(100vh - 28px) / 1.12);
    overflow-y: auto;
    touch-action: pan-y;
}

/* ── Startscreen („Finde das Muster!“) ────────────────────── */
/* 1:1-Bühne wie bei Game 2/3/4: Alle Positionen sind Prozentwerte des
   Figma-Frames (1920×1080), Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Die Obergrenze folgt
   dem Game-6-Root (28 px), damit nichts scrollt. */
.game6-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.12);
    container-type: size;
    text-align: center;
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* Titel, Aufgabenkasten und Start-CTA: ui/StartTitle, ui/TaskBox,
   ui/StartButton (Kanon-Positionen wie in allen Games). */

/* Illustration: 1076×376, top 212/1080, Mittelpunkt 14 Frame-px rechts
   der Frame-Mitte — aus dem Frame-PNG vermessen und per SVG-Union
   (1078,4×378,1) abgeglichen */
.game6-overview .game6-art {
    position: absolute;
    top: 19.63%; /* 212/1080 */
    left: calc(50% + 1.296cqh); /* +14/10,8 */
    transform: translateX(-50%);
    width: 99.63cqh; /* 1076/10,8 */
    height: 34.815cqh; /* 376/10,8 */
}


.ptn-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
}

/* ── Runde (Level-Screen, Mock figcraft://node/6497) ─────── */
/* 1:1-Bühne wie Game 7: Alle Positionen sind Mock-px ÷ 10,8
   (1920×1080, 1 cqh = 10,8 Frame-px). Typo und Maße der Bausteine
   aus den ui-Komponenten: Headline 30 px Bold wie Game 2/3/7,
   Buttons 79 hoch mit 28-px-Labeln (ui/BaseButton), Score/Hinweis
   als ui/FeedbackToast in Originalgröße (27 px). Bildkacheln in
   der Größe der Mock-Platzhalter (137,7²). */
.g6-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1080;
    max-height: calc(calc(100vh - 28px) / 1.12);
    max-width: calc(calc(calc(100vh - 28px) / 1.12) * 1.77778);
    margin: 0 auto;
    container-type: size;
    text-align: center;
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* „← zur Intro“ (Mock: oranger Text an 196/208 — wie Game 7) */
.g6-back {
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
    letter-spacing: 0.009cqh; /* Mock +0,1 px */
    color: var(--pp-accent);
    cursor: pointer;
}

/* Level-Spalte (Mock: x 242, y 324/384/444 — aktiv orange,
   inaktiv #a6a6a6; Cabinet Grotesk Bold 24 px) */
.g6-levels {
    position: absolute;
    top: 30cqh; /* 324/10,8 */
    left: 22.407cqh; /* 242/10,8 */
    display: flex;
    flex-direction: column;
    gap: 3.333cqh; /* 36/10,8 — Mock: 60 px Zeilenabstand */
    text-align: left;
}

.g6-level {
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.222cqh; /* 24/10,8 */
    line-height: 1;
    letter-spacing: 0.009cqh; /* Mock +0,1 px */
    color: #a6a6a6;
}

.g6-level.active {
    color: var(--pp-accent);
}

/* Headline (Mock „Satz“: 30 px Bold, Zeile 135 %, orange,
   zentriert — Kanon-Position wie Game 2/3/7) */
.g6-headline {
    position: absolute;
    top: 7.037cqh; /* 76/10,8 */
    left: 14.074cqh; /* 152/10,8 */
    width: 149.63cqh; /* 1616/10,8 */
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.778cqh; /* 30/10,8 */
    line-height: 1.35; /* Mock-Zeile 135 % */
    letter-spacing: -0.102cqh; /* Mock −1,1 px */
    color: var(--pp-accent);
}

/* Bild-Pool (Mock „Auswahlfeld“: 1243×297 an 337/174, Radius
   28,3, Rand #a6a6a6) — 8 Kacheln mittig, Lücke 11,3 */
.g6-pool {
    position: absolute;
    top: 16.111cqh; /* 174/10,8 */
    left: 31.481cqh; /* 337/10,8 */
    width: 115.093cqh; /* 1243/10,8 */
    height: 27.5cqh; /* 297/10,8 */
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.046cqh; /* 11,3/10,8 */
    padding: 0 2.778cqh; /* 30/10,8 */
    border: 0.185cqh solid #a6a6a6; /* 2 px */
    border-radius: 2.62cqh; /* 28,3/10,8 */
    background: #ffffff;
    box-sizing: border-box;
    transition: border-color 0.12s, background 0.12s;
}

.g6-pool.drag-over {
    border-color: var(--pp-green);
    background: #eaf4ea;
}

.g6-pool-hint {
    color: #9a9a9a;
    font-size: 1.944cqh; /* 21/10,8 */
    font-style: italic;
}

/* Bildkachel (Mock-Platzhalter 137,7², Radius 28). Shrinkbar: 4
   Kacheln füllen die Zone exakt — legt der Nutzer mehr hinein,
   verkleinert sich die Reihe, statt über den Rand zu laufen. */
.g6-tile {
    flex: 0 1 auto;
    width: 12.75cqh; /* 137,7/10,8 */
    height: 12.75cqh;
    border: 0.185cqh solid transparent;
    border-radius: 2.593cqh; /* 28/10,8 */
    overflow: hidden;
    background: #fff;
    box-shadow: 0 0.093cqh 0.278cqh rgba(0, 0, 0, 0.12);
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
}

.g6-tile:active {
    cursor: grabbing;
}

.g6-tile img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
}

.g6-tile.selected {
    border-color: var(--pp-green);
    box-shadow: 0 0 0 0.278cqh rgba(79, 127, 69, 0.25);
}

.g6-tile.dragging {
    opacity: 0.45;
}

/* Gelöst: Der leere Pool zeigt Regel, Legende und Lektion */
.g6-reveal {
    padding: 0 2.778cqh; /* 30/10,8 */
}

.g6-reveal-rule {
    font-size: 2.222cqh; /* 24/10,8 */
    font-weight: 600; /* Lora Semi Bold */
    line-height: 1.35;
    color: #332c29;
}

.g6-legend {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.741cqh; /* 8/10,8 */
    margin-top: 1.111cqh; /* 12/10,8 */
}

.g6-chip {
    border: 0.093cqh solid var(--pp-green);
    border-radius: 999px;
    padding: 0.278cqh 1.111cqh; /* 3/12 */
    background: #fff;
    font-size: 1.852cqh; /* 20/10,8 */
    font-weight: 600;
    color: #2f5b28;
}

.g6-lesson {
    margin: 1.111cqh 0 0; /* 12/10,8 */
    font-size: 1.852cqh; /* 20/10,8 */
    font-style: italic;
    line-height: 1.4;
    color: #8a7a70;
}

/* Ablage-Zonen (Mock: 613×297 an 337/967, y 505, Radius 28,3,
   oranger Rand #f69775) — Titel oben (Mock y 43), Kachelreihe
   unten: 4 Kacheln 137,7² füllen die Breite bei 14 px Rand */
.g6-zone {
    position: absolute;
    top: 46.759cqh; /* 505/10,8 */
    width: 56.759cqh; /* 613/10,8 */
    height: 27.5cqh; /* 297/10,8 */
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.296cqh; /* 14/10,8 */
    border: 0.185cqh solid #f69775; /* 2 px */
    border-radius: 2.62cqh; /* 28,3/10,8 */
    background: #ffffff;
    box-sizing: border-box;
    transition: border-color 0.12s, background 0.12s;
}

.g6-zone-a { left: 31.481cqh; } /* 337/10,8 */
.g6-zone-b { left: 89.537cqh; } /* 967/10,8 */

.g6-zone.armed {
    border-color: var(--pp-green);
    background: #f3f8f3;
}

.g6-zone.drag-over {
    border-color: var(--pp-green);
    background: #eaf4ea;
}

.g6-zone.revealed {
    border-color: var(--pp-green);
    background: #f0f7f0;
}

/* Titel (Mock: Lora Semi Bold 24 px, Zeile 42 px, #332c29,
   an y 43) */
.g6-zone-title {
    margin-top: 2.685cqh; /* 29/10,8 — 43 − 14 Rand */
    font-size: 2.222cqh; /* 24/10,8 */
    font-weight: 600; /* Lora Semi Bold */
    line-height: 1.75; /* Mock-Zeile 42 px */
    color: #332c29;
}

/* Gelöst-Häkchen: Check-circle-Icon (FigCraft Node 209), inline vor dem Titel */
.g6-zone-check {
    display: inline-block;
    width: 1.667cqh; /* 18/10,8 */
    height: 1.667cqh;
    margin-right: 0.37cqh; /* 4/10,8 */
    vertical-align: -0.278cqh; /* −3/10,8 */
}

.g6-zone.revealed .g6-zone-title {
    color: #2f5b28;
}

/* Leer-Hinweis (Mock: „Bilder hierher ziehen“ — eine Mock-Zeile
   unter dem Titel) */
.g6-zone-hint {
    margin-top: 3.889cqh; /* 42/10,8 */
    font-size: 2.222cqh; /* 24/10,8 */
    line-height: 1.75; /* Mock-Zeile 42 px */
    color: #332c29;
}

.g6-zone-cards {
    margin-top: auto; /* Kachelreihe unten */
    width: 100%; /* auf Zonen-Innenbreite begrenzen — sonst nimmt die
                    Reihe ihre Max-Content-Breite an und läuft über */
    display: flex;
    justify-content: center;
    gap: 1.046cqh; /* 11,3/10,8 */
}

/* Score/Hinweis-Slot (Mock „Rectangle 54“ + Text an y 865,
   zentriert) */
.g6-toast-slot {
    position: absolute;
    top: 80.093cqh; /* 865/10,8 */
    left: 50%;
    transform: translateX(-50%);
    z-index: 45;
    white-space: nowrap;
}

.g6-slot-hint {
    margin: 0;
    font-size: 2.222cqh; /* 24/10,8 — Lora Medium */
    font-weight: 500;
    line-height: 1.2;
    color: #a6a6a6;
}

/* Aktions-Reihe (Mock: y 942 — „Alles zurücklegen“ Outline an
   x 648, „Lösung überprüfen“ gefüllt an x 970; ui/BaseButton-
   Maße: 79 hoch, Label Cabinet Grotesk Bold 28 px) */
.g6-btn {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
}

.g6-btn-reset { left: 60cqh; } /* 648/10,8 */
.g6-btn-check { left: 89.815cqh; } /* 970/10,8 */

.g6-stage :deep(.g6-btn) {
    height: 7.315cqh; /* 79/10,8 */
    border-radius: 999px;
    font-size: 2.593cqh; /* 28/10,8 */
}

.g6-stage :deep(.g6-btn-reset) {
    padding: 0 3.98cqh; /* 43/10,8 — Label 216 px in 302 */
    border: 0.185cqh solid var(--pp-accent);
    color: var(--pp-accent);
}

.g6-stage :deep(.g6-btn-reset:hover:not(:disabled)) {
    background: var(--pp-accent);
    color: #ffffff;
}

.g6-stage :deep(.g6-btn-check) {
    padding: 0 3.704cqh; /* 40/10,8 — Label 234 px in 314 */
}

/* KI-Hilfe (ui/TipToggle, Mock: Outline-Pill unten rechts an
   y 942) + Bubble, die nach oben aufklappt — Kanon-Platz wie
   Game 2/3/7/8. */
.g6-tip-row {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    right: 5cqh; /* (1920−1866)/10,8 */
}

.g6-tip-pop {
    position: absolute;
    bottom: calc(100% + 0.9cqh);
    right: 0;
    z-index: 40;
    width: 51.85cqh; /* 560/10,8 */
}

.ptn-impulses {
    max-width: 640px;
    margin: 12px auto 0;
    text-align: left;
}

.ptn-impulse {
    border: 1px solid #ddd;
    border-radius: 10px;
    background: #fff;
    padding: 8px 12px;
    margin-bottom: 6px;
    font-size: 14px;
}

.ptn-impulse summary {
    font-weight: 600;
    cursor: pointer;
}

.ptn-impulse p {
    margin: 6px 0 2px;
    color: #555;
    line-height: 1.5;
}

.ptn-actions {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 12px;
}

@media (max-width: 700px) {
    .ptn-actions {
        flex-direction: column;
        align-items: center;
    }
}
</style>
