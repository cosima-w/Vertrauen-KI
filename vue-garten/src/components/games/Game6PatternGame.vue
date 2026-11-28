<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import Game6StartArt from "./Game6StartArt.vue"
import { game6Data } from "@/data/games/game6"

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
        const name = zoneGroup(which)
        return name ? `✅ ${name}` : "✅ Gruppe"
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
</script>

<template>
    <div class="game6-root mini-game-box">
        <!-- ══ Startscreen („Finde das Muster!“) ══ -->
        <div v-if="view === 'intro'" class="game6-overview">
            <h2 class="game6-title">{{ game6Data.title }}</h2>

            <Game6StartArt class="game6-art" />

            <div class="game6-task-box">
                <div class="game6-task-inner">
                    <span class="game6-task-label">{{ game6Data.task.label }}</span>
                    <p class="game6-task-text">{{ game6Data.task.text }}</p>
                </div>
            </div>

            <BaseButton
                v-if="solved.length > 0 && solved.every((done) => done)"
                class="game6-cta"
                variant="primary"
                size="md"
                @click="view = 'reflection'"
            >
                Zur Reflexion
            </BaseButton>
            <BaseButton v-else class="game6-cta" variant="primary" size="md" @click="resumeOrEnterRound">
                Los geht’s
            </BaseButton>
        </div>

        <div v-else-if="view === 'round'" class="game-screen game6-round">
            <div class="ptn-header-row">
                <button class="ptn-back-button" type="button" @click="view = 'intro'">
                    ← Intro
                </button>
            </div>

            <div class="game-icon">🗂️</div>
            <h2>{{ currentRound.headline }}: Finde das Muster</h2>

            <p class="game6-intro-hint">
                Runde {{ roundIndex + 1 }} von {{ game6Data.rounds.length }}: Sortiere die
                {{ totalImages }} Bilder in die zwei Gruppen – {{ totalImages / 2 }} Bilder
                gehören in jede Gruppe. Du weißt noch nicht, wonach sortiert wird.
            </p>

            <div class="ptn-board">
                <div
                    class="ptn-pool"
                    :class="{ 'drag-over': dragOverZone === 'pool' }"
                    data-zone="pool"
                    @click="onZoneClick('pool')"
                    @dragover="onDragOver"
                    @dragleave="onDragLeave"
                    @drop="onDrop($event, 'pool')"
                >
                    <div
                        v-for="index in poolTiles"
                        :key="index"
                        class="ptn-tile"
                        :class="{ selected: selectedTile === index, dragging: dragIndex === index }"
                        :draggable="!isSolved"
                        @click.stop="onTileClick(index)"
                        @dragstart="onDragStart($event, index)"
                        @dragend="onDragEnd($event)"
                    >
                        <img
                            :src="currentRound.images[index].src"
                            :alt="'Bild ' + (index + 1) + ' (Runde ' + currentRound.id + ')'"
                            draggable="false"
                        >
                    </div>
                    <div v-if="poolTiles.length === 0" class="ptn-pool-empty-hint">
                        Alle Bilder haben eine Gruppe ✔
                    </div>
                </div>

                <div class="ptn-groups">
                    <div
                        v-for="which in ['A', 'B']"
                        :key="which"
                        class="ptn-zone"
                        :class="{
                            armed: selectedTile !== null && !isSolved,
                            revealed: isSolved,
                            'drag-over': dragOverZone === which,
                        }"
                        :data-zone="which"
                        @click="onZoneClick(which)"
                        @dragover="onDragOver"
                        @dragleave="onDragLeave"
                        @drop="onDrop($event, which)"
                    >
                        <div class="ptn-zone-title">{{ zoneTitle(which) }}</div>
                        <div class="ptn-zone-cards">
                            <div
                                v-for="index in zoneTiles(which)"
                                :key="index"
                                class="ptn-tile"
                                :class="{ selected: selectedTile === index }"
                                :draggable="!isSolved"
                                @click.stop="onTileClick(index)"
                                @dragstart="onDragStart($event, index)"
                                @dragend="onDragEnd($event)"
                            >
                                <img
                                    :src="currentRound.images[index].src"
                                    :alt="'Bild ' + (index + 1) + ' (Runde ' + currentRound.id + ')'"
                                    draggable="false"
                                >
                            </div>
                            <div v-if="zoneTiles(which).length === 0" class="ptn-empty-hint">
                                Bilder hierher ziehen
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <template v-if="isSolved">
                <div class="ptn-reveal">
                    <strong>✅ Gelöst – {{ totalImages }} von {{ totalImages }} Bildern richtig!</strong>
                    <div class="ptn-reveal-rule">🔑 Geheime Regel: {{ currentRound.rule }}</div>
                    <div class="ptn-legend">
                        <span class="ptn-legend-chip">Gruppe A = {{ currentRound.groupA }}</span>
                        <span class="ptn-legend-chip">Gruppe B = {{ currentRound.groupB }}</span>
                    </div>
                    <p class="ptn-lesson">{{ currentRound.lesson }}</p>
                </div>
                <div class="ptn-check-row">
                    <button class="game-button" type="button" @click="nextRound">
                        {{ isLastRound ? "Zur Reflexion" : "Zur nächsten Runde" }}
                    </button>
                </div>
            </template>
            <template v-else>
                <div class="ptn-check-row">
                    <button
                        class="game-button"
                        type="button"
                        :disabled="!allAssigned"
                        @click="checkSolution"
                    >
                        Lösung überprüfen
                    </button>
                    <button class="ptn-mini-button" type="button" @click="resetRound">
                        ↩︎ Alles zurücklegen
                    </button>
                </div>
                <div class="ptn-feedback">
                    <p v-if="!allAssigned" class="ptn-hint-line">
                        Noch {{ remaining === 1 ? "1 Bild hat" : remaining + " Bilder haben" }} keine
                        Gruppe – ordne zuerst alle {{ totalImages }} Bilder zu.
                    </p>
                    <div
                        v-else-if="checked"
                        class="ptn-score-line"
                    >
                        <strong>⚠️ {{ lastScore }} von {{ totalImages }} Bildern richtig zugeordnet.</strong>
                        Nicht aufgeben: Tausche Bilder zwischen den Gruppen und prüfe erneut.
                        Tipp: Welche Gemeinsamkeit teilen die Bilder innerhalb einer Gruppe –
                        und was unterscheidet die andere Gruppe?
                    </div>
                </div>
            </template>
        </div>

        <div v-else-if="view === 'reflection'" class="game-screen game6-reflection">
            <div class="ptn-header-row">
                <button class="ptn-back-button" type="button" @click="backToLastRound">
                    ← Runde 3
                </button>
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
                <button class="game-button" type="button" @click="finish">Abschließen ✅</button>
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
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert */
.game6-overview .game6-title {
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

/* Aufgabe-Box („Zielsatz“): 1243×254, Creme, Radius 32 */
.game6-overview .game6-task-box {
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
.game6-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Probiere es selbst aus!“ + Fließtext: Lora 27, einheitliche
   42-px-Zeilenhöhe */
.game6-overview .game6-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game6-overview .game6-task-text {
    margin: 0;
    font-size: 2.5cqh;
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
}

/* CTA „Los geht’s“: Orange-Pill, Text 28 Extrabold */
.game6-overview .game6-cta {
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

.ptn-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
}

.ptn-back-button {
    border: 1px solid #c9c9c9;
    background: #f4f4f4;
    color: #444;
    border-radius: 999px;
    padding: 5px 12px;
    font-size: 12.5px;
    cursor: pointer;
}

.ptn-back-button:hover {
    background: #eaeaea;
}

.game6-intro-hint {
    color: #555;
    font-size: 14px;
    margin: 8px auto 10px;
}

.ptn-board {
    max-width: 1000px;
    margin: 0 auto;
}

.ptn-pool {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 8px;
    max-width: 1000px;
    margin: 0 auto 10px;
    padding: 8px;
    background: #f7f7f7;
    border: 2px dashed #d0d0d0;
    border-radius: 12px;
    min-height: 72px;
    align-content: start;
    transition: border-color 0.12s, background 0.12s;
}

.ptn-pool-empty-hint {
    grid-column: 1 / -1;
    color: #9a9a9a;
    font-size: 12.5px;
    text-align: center;
    padding: 10px 0;
    font-style: italic;
}

.ptn-tile {
    border: 2px solid transparent;
    border-radius: 10px;
    overflow: hidden;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
}

.ptn-tile:active {
    cursor: grabbing;
}

.ptn-tile img {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    pointer-events: none;
}

.ptn-tile.selected {
    border-color: #4f7f45;
    box-shadow: 0 0 0 3px rgba(79, 127, 69, 0.25);
}

.ptn-tile.dragging {
    opacity: 0.45;
}

.ptn-groups {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    max-width: 1000px;
    margin: 0 auto;
}

.ptn-zone {
    border: 2px dashed #b5b5b5;
    border-radius: 12px;
    background: #fbfbfb;
    padding: 8px;
    min-height: 110px;
    text-align: center;
    transition: border-color 0.12s, background 0.12s;
}

.ptn-zone.armed {
    border-color: #4f7f45;
    background: #f3f8f3;
}

.ptn-zone.drag-over {
    border-color: #4f7f45;
    background: #eaf4ea;
}

.ptn-zone.revealed {
    border-style: solid;
    border-color: #4f7f45;
    background: #f0f7f0;
}

.ptn-zone-title {
    font-weight: 700;
    font-size: 14px;
    margin-bottom: 8px;
}

.ptn-zone.revealed .ptn-zone-title {
    color: #2f5b28;
}

.ptn-zone-cards {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
    align-content: start;
}

.ptn-empty-hint {
    grid-column: 1 / -1;
    color: #a5a5a5;
    font-size: 12.5px;
    padding: 16px 0;
    font-style: italic;
}

.ptn-check-row {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 10px;
    flex-wrap: wrap;
}

.ptn-check-row .game-button:disabled {
    opacity: 0.45;
    cursor: default;
}

.ptn-mini-button {
    padding: 8px 14px;
    background: #f4f4f4;
    border: 1px solid #c9c9c9;
    border-radius: 999px;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
}

.ptn-mini-button:hover {
    background: #eaeaea;
}

.ptn-feedback {
    min-height: 24px;
    margin-top: 10px;
}

.ptn-score-line {
    max-width: 620px;
    margin: 0 auto 8px;
    padding: 10px 14px;
    background: #fff7e0;
    border: 1px solid #f0e2b0;
    border-radius: 12px;
    text-align: left;
    font-size: 14px;
    line-height: 1.5;
}

.ptn-hint-line {
    color: #8a6d1a;
    font-size: 13.5px;
    margin: 0 0 6px;
}

.ptn-reveal {
    max-width: 640px;
    margin: 0 auto;
    padding: 12px 16px;
    background: #eef6ee;
    border: 1px solid #cfe6cf;
    border-radius: 12px;
    text-align: left;
    font-size: 14px;
    line-height: 1.55;
}

.ptn-reveal strong {
    display: block;
    margin-bottom: 4px;
}

.ptn-reveal-rule {
    font-size: 15px;
    font-weight: 600;
    margin: 4px 0 8px;
}

.ptn-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 8px;
}

.ptn-legend-chip {
    background: #fff;
    border: 1px solid #cfe6cf;
    border-radius: 999px;
    padding: 3px 12px;
    font-size: 13px;
    font-weight: 600;
}

.ptn-lesson {
    color: #555;
    font-style: italic;
    margin: 0;
    font-size: 13.5px;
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
    .ptn-pool {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .ptn-groups {
        grid-template-columns: 1fr;
    }

    .ptn-actions {
        flex-direction: column;
        align-items: center;
    }
}
</style>
