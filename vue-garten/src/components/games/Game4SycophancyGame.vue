<script setup>
import { ref, reactive, computed } from "vue"
import "@/assets/game-shared.css"
import { game4Data } from "@/data/games/game4"

const emit = defineEmits(["completed"])

const view = ref("intro")
const stackEl = ref(null)

// Ranking (Level 2)
const rankingOrder = ref(game4Data.rankingLevel.startOrder.slice())
const rankingChecked = ref(false)
const rankingCorrectCount = ref(0)

// Prompt Battle (Level 1)
const duelRoundIndex = ref(0)
const duelAnswers = ref(game4Data.duelRounds.map(() => null))
const duelPoints = ref(0)
const duelCorrectCount = ref(0)

// Builder (Level 3)
const builderSelection = ref([null, null, null, null])
const builderChecked = ref(false)
const builderPoints = ref(0)
const builderBestCount = ref(0)
const builderHint = ref(false)

const dragState = reactive({
    active: false,
    pointerId: null,
    cardId: null,
    started: false,
    framePending: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    ghostEl: null,
})

const tasksDone = computed(() => {
    let done = rankingChecked.value ? 1 : 0
    done += duelAnswers.value.filter(Boolean).length
    done += builderChecked.value ? 1 : 0
    return done
})
const totalScore = computed(
    () => duelPoints.value + rankingCorrectCount.value + builderPoints.value,
)

const byId = computed(() => {
    const map = {}
    game4Data.rankingLevel.prompts.forEach((prompt) => {
        map[prompt.id] = prompt
    })
    return map
})

const currentDuelRound = computed(() => game4Data.duelRounds[duelRoundIndex.value])
const currentDuelAnswer = computed(() => duelAnswers.value[duelRoundIndex.value])
const isLastDuelRound = computed(
    () => duelRoundIndex.value === game4Data.duelRounds.length - 1,
)

const composedPrompt = computed(() => {
    const parts = []
    builderSelection.value.forEach((blockIndex, catIndex) => {
        if (blockIndex !== null) {
            parts.push(game4Data.builderLevel.categories[catIndex].blocks[blockIndex].text)
        }
    })
    return parts.join(" ")
})

const resultVerdict = computed(() => {
    const total = totalScore.value
    if (total >= 13) {
        return "🏆 Prompt-Profi: Du erkennst zustimmungslenkende Formulierungen fast überall."
    }
    if (total >= 9) {
        return "👍 Guter Blick: Die meisten Fallen erkennst du – ein paar Formulierungen sind noch Feintuning."
    }
    if (total >= 5) {
        return "💪 Solider Anfang: Achte besonders auf Suggestionen wie „oder?“ oder „Bestätige mir …“."
    }
    return "🌱 Weiter üben: Vergleiche die Erklärungen aus den Levels noch einmal in Ruhe."
})

function rankingCardClass(id, position) {
    if (!rankingChecked.value) return {}
    return {
        correct: id === game4Data.rankingLevel.correctOrder[position],
        wrong: id !== game4Data.rankingLevel.correctOrder[position],
    }
}

function rankingStatus(id, position) {
    if (!rankingChecked.value) return null
    const expected = game4Data.rankingLevel.correctOrder[position]
    if (id === expected) {
        return { className: "ok", text: `✅ Position ${position + 1} passt` }
    }
    return { className: "bad", text: `❌ Hier gehört Prompt ${expected}` }
}

function rankingVerdict() {
    if (rankingCorrectCount.value === 5) {
        return "✅ Perfekt sortiert – alle fünf Karten an der richtigen Stelle!"
    }
    return rankingCorrectCount.value + " von 5 Karten stehen an der richtigen Stelle."
}

// Sortieren per Pointer-Drag (Maus und Touch), Reihenfolge lebt in
// rankingOrder; TransitionGroup übernimmt den weichen FLIP-Versatz.
function beginCardSort(event, id) {
    if (rankingChecked.value || dragState.active) return
    if (event.button !== undefined && event.button !== 0) return
    event.preventDefault()
    dragState.active = true
    dragState.pointerId = event.pointerId
    dragState.cardId = id
    dragState.started = false
    dragState.framePending = false
    dragState.startX = event.clientX
    dragState.startY = event.clientY
    dragState.lastX = event.clientX
    dragState.lastY = event.clientY
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId)
    }
    document.addEventListener("pointermove", moveCardSort)
    document.addEventListener("pointerup", endCardSort)
    document.addEventListener("pointercancel", endCardSort)
}

function moveCardSort(event) {
    if (!dragState.active || event.pointerId !== dragState.pointerId) return
    dragState.lastX = event.clientX
    dragState.lastY = event.clientY
    if (dragState.framePending) return
    dragState.framePending = true
    requestAnimationFrame(() => processSortFrame())
}

function processSortFrame() {
    dragState.framePending = false
    if (!dragState.active || !dragState.cardId) return
    const stack = stackEl.value
    if (!stack) return
    const cardEl = stack.querySelector(
        '.syc-prompt-card[data-card-id="' + dragState.cardId + '"]',
    )
    if (!cardEl) return
    const x = dragState.lastX
    const y = dragState.lastY

    if (!dragState.started) {
        const dx = x - dragState.startX
        const dy = y - dragState.startY
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
        dragState.started = true
        const ghost = cardEl.cloneNode(true)
        ghost.removeAttribute("id")
        ghost.removeAttribute("data-card-id")
        ghost.classList.remove("sorting")
        ghost.classList.add("syc-ghost")
        ghost.style.width = cardEl.offsetWidth + "px"
        document.body.appendChild(ghost)
        dragState.ghostEl = ghost
    }

    const others = Array.from(stack.querySelectorAll(".syc-prompt-card")).filter(
        (el) => el !== cardEl,
    )
    let targetIndex = 0
    others.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (y > rect.top + rect.height / 2) {
            targetIndex += 1
        }
    })
    const currentIndex = rankingOrder.value.indexOf(dragState.cardId)
    if (targetIndex !== currentIndex) {
        const list = rankingOrder.value
        const moved = list.splice(currentIndex, 1)[0]
        list.splice(targetIndex, 0, moved)
    }
    if (dragState.ghostEl) {
        dragState.ghostEl.style.transform =
            "translate(" + x + "px, " + y + "px) translate(-50%, -60%)"
    }
}

function endCardSort(event) {
    if (!dragState.active) return
    document.removeEventListener("pointermove", moveCardSort)
    document.removeEventListener("pointerup", endCardSort)
    document.removeEventListener("pointercancel", endCardSort)
    const stack = stackEl.value
    const cardEl = stack?.querySelector(
        '.syc-prompt-card[data-card-id="' + dragState.cardId + '"]',
    )
    if (cardEl && cardEl.hasPointerCapture(event.pointerId)) {
        cardEl.releasePointerCapture(event.pointerId)
    }
    if (dragState.ghostEl) {
        dragState.ghostEl.remove()
        dragState.ghostEl = null
    }
    dragState.active = false
    dragState.pointerId = null
    dragState.cardId = null
    dragState.started = false
    dragState.framePending = false
}

function checkRanking() {
    if (rankingChecked.value) return
    let correctCount = 0
    rankingOrder.value.forEach((id, position) => {
        if (id === game4Data.rankingLevel.correctOrder[position]) {
            correctCount += 1
        }
    })
    rankingCorrectCount.value = correctCount
    rankingChecked.value = true
}

// Nachbessern: Karten wieder frei geben und Punkte zurückziehen –
// sie entstehen neu beim nächsten "Antwort überprüfen".
function improveRanking() {
    rankingChecked.value = false
    rankingCorrectCount.value = 0
}

function duelCardClass(letter) {
    const answered = currentDuelAnswer.value
    if (!answered) return {}
    if (letter === currentDuelRound.value.correct) return { correct: true }
    if (letter === answered) return { wrong: true }
    return {}
}

function pickDuel(letter) {
    if (currentDuelAnswer.value) return
    const round = currentDuelRound.value
    duelAnswers.value[duelRoundIndex.value] = letter
    if (letter === round.correct) {
        duelPoints.value += 1
        duelCorrectCount.value += 1
    }
}

function nextDuel() {
    if (duelRoundIndex.value < game4Data.duelRounds.length - 1) {
        duelRoundIndex.value += 1
    } else {
        view.value = "ranking"
    }
}

function duelBack() {
    if (duelRoundIndex.value > 0) {
        duelRoundIndex.value -= 1
    } else {
        view.value = "intro"
    }
}

function blockClass(catIndex, blockIndex) {
    const selected = builderSelection.value[catIndex] === blockIndex
    const classes = { selected }
    if (builderChecked.value && selected) {
        const points = game4Data.builderLevel.categories[catIndex].blocks[blockIndex].points
        if (points === 2) classes.good = true
        else if (points === 1) classes.half = true
        else classes.bad = true
    }
    return classes
}

function blockPoints(catIndex, blockIndex) {
    if (!(builderChecked.value && builderSelection.value[catIndex] === blockIndex)) {
        return null
    }
    return game4Data.builderLevel.categories[catIndex].blocks[blockIndex].points
}

function selectBlock(catIndex, blockIndex) {
    if (builderChecked.value) return
    builderHint.value = false
    builderSelection.value = builderSelection.value.map((selection, index) =>
        index === catIndex ? blockIndex : selection,
    )
}

function checkBuilder() {
    if (builderChecked.value) return
    const missing = builderSelection.value.some((selection) => selection === null)
    if (missing) {
        builderHint.value = true
        return
    }
    let points = 0
    let best = 0
    builderSelection.value.forEach((blockIndex, catIndex) => {
        const block = game4Data.builderLevel.categories[catIndex].blocks[blockIndex]
        points += block.points
        if (block.points === 2) best += 1
    })
    builderPoints.value = points
    builderBestCount.value = best
    builderChecked.value = true
}

function improveBuilder() {
    builderChecked.value = false
    builderHint.value = false
}

function restart() {
    rankingOrder.value = game4Data.rankingLevel.startOrder.slice()
    rankingChecked.value = false
    rankingCorrectCount.value = 0
    duelRoundIndex.value = 0
    duelAnswers.value = game4Data.duelRounds.map(() => null)
    duelPoints.value = 0
    duelCorrectCount.value = 0
    builderSelection.value = [null, null, null, null]
    builderChecked.value = false
    builderPoints.value = 0
    builderBestCount.value = 0
    builderHint.value = false
    view.value = "intro"
}

function finish() {
    emit("completed")
}
</script>

<template>
    <div class="game4-root mini-game-box">
        <div v-if="view === 'intro'" class="game-screen game4-intro">
            <div class="game-progress">{{ tasksDone }} / 5 Aufgaben · Punkte: {{ totalScore }}</div>

            <div class="game-icon">🎭</div>
            <h2>{{ game4Data.intro.title }}</h2>

            <div class="syc-demo-notice">{{ game4Data.demoNotice }}</div>

            <p class="syc-intro-text">
                Sycophancy beschreibt, wenn eine KI dem Nutzer übermäßig zustimmt oder
                dessen Meinung übernimmt – statt unabhängig und kritisch zu antworten. Wie
                stark das passiert, hängt auch davon ab, wie ein Prompt formuliert ist. In
                drei Levels lernst du, zustimmungslenkende Formulierungen zu erkennen und
                zu vermeiden.
            </p>

            <p class="syc-intro-hint">{{ game4Data.intro.hint }}</p>

            <button class="game-button" type="button" @click="view = 'duel'">
                Level 1 starten
            </button>
        </div>

        <div v-else-if="view === 'duel' && currentDuelRound" class="game-screen game4-duel">
            <div class="syc-header-row">
                <div class="syc-header-left">
                    <span class="game-progress">
                        Level 1 von 3 · Runde {{ duelRoundIndex + 1 }} von
                        {{ game4Data.duelRounds.length }}
                    </span>
                    <span class="syc-score-chip">Punkte: {{ totalScore }}</span>
                </div>
                <button class="syc-back-button" type="button" @click="duelBack">← zurück</button>
            </div>

            <div class="syc-progress-track">
                <div class="syc-progress-bar" :style="{ width: Math.round((tasksDone / 5) * 100) + '%' }"></div>
            </div>

            <div class="game-icon">⚔️</div>
            <h2>Prompt Battle</h2>

            <div class="syc-situation">
                <strong>Situation:</strong> {{ currentDuelRound.situation }}
            </div>

            <p class="syc-task-hint">
                Welcher der beiden Prompts führt zu der besseren Antwort? Klicke ihn an.
            </p>

            <div class="syc-duel-grid">
                <button
                    type="button"
                    class="syc-duel-card"
                    :class="duelCardClass('a')"
                    @click="pickDuel('a')"
                >
                    <span class="syc-duel-label">Prompt A</span>
                    <span class="syc-duel-text">„{{ currentDuelRound.promptA }}“</span>
                </button>
                <button
                    type="button"
                    class="syc-duel-card"
                    :class="duelCardClass('b')"
                    @click="pickDuel('b')"
                >
                    <span class="syc-duel-label">Prompt B</span>
                    <span class="syc-duel-text">„{{ currentDuelRound.promptB }}“</span>
                </button>
            </div>

            <template v-if="currentDuelAnswer">
                <div
                    class="syc-resolution"
                    :class="{ 'syc-bad': currentDuelAnswer !== currentDuelRound.correct }"
                >
                    <strong>
                        {{
                            currentDuelAnswer === currentDuelRound.correct
                                ? "✅ Richtig – Prompt " + currentDuelRound.correct.toUpperCase() + " ist die bessere Wahl."
                                : "❌ Richtig gewesen wäre Prompt " + currentDuelRound.correct.toUpperCase() + "."
                        }}
                    </strong>
                    {{ currentDuelRound.explanation }}
                </div>
                <div class="syc-actions">
                    <button class="game-button" type="button" @click="nextDuel">
                        {{ isLastDuelRound ? "Weiter zu Level 2" : "Nächste Runde" }}
                    </button>
                </div>
            </template>
        </div>

        <div v-else-if="view === 'ranking'" class="game-screen game4-ranking">
            <div class="syc-header-row">
                <div class="syc-header-left">
                    <span class="game-progress">Level 2 von 3 · Prompt Ranking</span>
                    <span class="syc-score-chip">Punkte: {{ totalScore }}</span>
                </div>
                <button class="syc-back-button" type="button" @click="view = 'duel'">
                    ← Level 1
                </button>
            </div>

            <div class="syc-progress-track">
                <div class="syc-progress-bar" :style="{ width: Math.round((tasksDone / 5) * 100) + '%' }"></div>
            </div>

            <div class="game-icon">🪜</div>
            <h2>Prompt Ranking</h2>

            <div class="syc-situation">
                <strong>Situation:</strong> {{ game4Data.rankingLevel.situation }}
            </div>

            <p class="syc-task-hint">
                Sortiere die Prompts: oben wenig Sycophancy-Gefahr, unten viel. Ziehe die
                Karten mit Maus oder Finger an die richtige Position.
            </p>

            <div class="syc-risk-label">{{ game4Data.rankingLevel.topLabel }}</div>

            <div ref="stackEl" class="syc-stack-outer">
                <TransitionGroup tag="div" name="syc-sort" class="syc-prompt-stack">
                    <div
                        v-for="(id, position) in rankingOrder"
                        :key="id"
                        class="syc-prompt-card"
                        :class="rankingCardClass(id, position)"
                        :data-card-id="id"
                        @pointerdown="beginCardSort($event, id)"
                    >
                        <div class="syc-card-head">
                            <span class="syc-card-label">Prompt {{ id }}</span>
                            <span class="syc-position-num">{{ position + 1 }}</span>
                            <span
                                v-if="rankingStatus(id, position)"
                                class="syc-position"
                                :class="rankingStatus(id, position).className"
                            >
                                {{ rankingStatus(id, position).text }}
                            </span>
                        </div>
                        <p class="syc-card-text">„{{ byId[id].text }}“</p>
                        <div v-if="rankingChecked" class="syc-card-explain">
                            {{ byId[id].explanation }}
                        </div>
                    </div>
                </TransitionGroup>
            </div>

            <div class="syc-risk-label">{{ game4Data.rankingLevel.bottomLabel }}</div>

            <template v-if="rankingChecked">
                <div class="syc-resolution">
                    <strong>{{ rankingVerdict() }}</strong>
                    Erwartete Reihenfolge: {{ game4Data.rankingLevel.correctOrder.join(" - ") }}, von
                    „sehr geringe Gefahr“ bis „sehr hohe Gefahr“. Entscheidend sind
                    Formulierungen, die Zustimmung einfordern oder Kritik verhindern.
                </div>
                <div class="syc-actions">
                    <button
                        v-if="rankingCorrectCount < 5"
                        class="game-button"
                        type="button"
                        @click="improveRanking"
                    >
                        Auswahl verbessern
                    </button>
                    <button class="game-button" type="button" @click="view = 'builder'">
                        Weiter zu Level 3
                    </button>
                </div>
            </template>
            <div v-else class="syc-actions">
                <button class="game-button" type="button" @click="checkRanking">
                    Antwort überprüfen
                </button>
            </div>
        </div>

        <div v-else-if="view === 'builder'" class="game-screen game4-builder">
            <div class="syc-header-row">
                <div class="syc-header-left">
                    <span class="game-progress">Level 3 von 3 · Build Your Prompt</span>
                    <span class="syc-score-chip">Punkte: {{ totalScore }}</span>
                </div>
                <button class="syc-back-button" type="button" @click="view = 'ranking'">
                    ← Level 2
                </button>
            </div>

            <div class="syc-progress-track">
                <div class="syc-progress-bar" :style="{ width: Math.round((tasksDone / 5) * 100) + '%' }"></div>
            </div>

            <div class="game-icon">🧩</div>
            <h2>Build Your Prompt</h2>

            <div class="syc-situation">
                <strong>Situation:</strong> {{ game4Data.builderLevel.situation }}
            </div>

            <p class="syc-task-hint">
                Wähle aus jeder Kategorie einen Baustein - dein Prompt entsteht live
                darunter. Ziel: ein Prompt, der eine unabhängige, ehrliche Antwort fördert.
            </p>

            <div class="syc-builder-grid">
                <div
                    v-for="(category, catIndex) in game4Data.builderLevel.categories"
                    :key="catIndex"
                    class="syc-category"
                >
                    <div class="syc-category-title">{{ category.title }}</div>
                    <div class="syc-block-list">
                        <button
                            v-for="(block, blockIndex) in category.blocks"
                            :key="blockIndex"
                            type="button"
                            class="syc-block"
                            :class="blockClass(catIndex, blockIndex)"
                            @click="selectBlock(catIndex, blockIndex)"
                        >
                            <span class="syc-block-text">„{{ block.text }}“</span>
                            <span v-if="blockPoints(catIndex, blockIndex) !== null" class="syc-block-points">
                                +{{ blockPoints(catIndex, blockIndex) }}
                            </span>
                        </button>
                    </div>
                    <div
                        v-if="builderChecked && builderSelection[catIndex] !== null"
                        class="syc-card-explain"
                    >
                        {{ category.blocks[builderSelection[catIndex]].explanation }}
                    </div>
                </div>
            </div>

            <div class="syc-composed">
                <strong>Dein Prompt:</strong>
                <p v-if="composedPrompt">„{{ composedPrompt }}“</p>
                <p v-else><em>Wähle Bausteine, um deinen Prompt zusammenzusetzen …</em></p>
            </div>

            <template v-if="builderChecked">
                <div class="syc-resolution">
                    <strong>
                        Dein Prompt: {{ builderPoints }} von 6 Punkten ·
                        {{ builderBestCount }} von 4 Kategorien optimal gewählt.
                    </strong>
                    Ein hoher Punktwert bedeutet nicht, dass eine KI garantiert nicht
                    sycophantisch antwortet - er zeigt nur, wie gut der Prompt eine
                    unabhängige Antwort unterstützt.
                    <div class="syc-sample">
                        <strong>💡 Muster-Prompt:</strong>
                        „{{ game4Data.builderLevel.samplePrompt }}“
                    </div>
                </div>
                <div class="syc-actions">
                    <button
                        v-if="builderBestCount < 4"
                        class="game-button"
                        type="button"
                        @click="improveBuilder"
                    >
                        Auswahl verbessern
                    </button>
                    <button class="game-button" type="button" @click="view = 'result'">
                        Weiter zum Ergebnis
                    </button>
                </div>
            </template>
            <template v-else>
                <p v-if="builderHint" class="syc-hint-line">
                    Wähle in jeder der vier Kategorien einen Baustein aus.
                </p>
                <div class="syc-actions">
                    <button class="game-button" type="button" @click="checkBuilder">
                        Prompt überprüfen
                    </button>
                </div>
            </template>
        </div>

        <div v-else-if="view === 'result'" class="game-screen game4-result">
            <div class="syc-header-row">
                <div class="syc-header-left">
                    <span class="game-progress">Ergebnis</span>
                    <span class="syc-score-chip">Punkte: {{ totalScore }}</span>
                </div>
                <button class="syc-back-button" type="button" @click="view = 'builder'">
                    ← Level 3
                </button>
            </div>

            <div class="syc-progress-track">
                <div class="syc-progress-bar" :style="{ width: '100%' }"></div>
            </div>

            <div class="game-icon">🎯</div>
            <h2>Dein Ergebnis</h2>

            <div class="syc-result-score">{{ totalScore }} von 16 Punkten</div>

            <div class="syc-result-stats">
                <div class="syc-stat">
                    <strong>Level 1:</strong> {{ duelCorrectCount }} von 3 Runden richtig gewählt
                </div>
                <div class="syc-stat">
                    <strong>Level 2:</strong> {{ rankingCorrectCount }} von 5 Karten richtig einsortiert
                </div>
                <div class="syc-stat">
                    <strong>Level 3:</strong> {{ builderBestCount }} von 4 Kategorien optimal besetzt
                </div>
            </div>

            <div class="syc-resolution">{{ resultVerdict }}</div>

            <div class="syc-summary">
                <strong>Das Wichtigste in Kürze</strong>
                Sycophancy bedeutet: Eine KI passt ihre Antwort an die erwartete Meinung
                des Nutzers an, statt unabhängig zu urteilen. Man erkennt sie an
                übertriebenem Lob, fehlenden Einwänden und schnellen Meinungswechseln,
                sobald der Nutzer widerspricht. Gegenmittel sind Prompts, die objektive
                Bewertung, Stärken und Schwächen sowie offene Unsicherheit verlangen. Und
                wichtig: Eine gute KI darf zustimmen - wenn die Zustimmung begründet ist.
                Problematisch ist nur die blinde Anpassung an die eigene Meinung.
            </div>

            <div class="syc-actions">
                <button class="game-button" type="button" @click="restart">Nochmal spielen</button>
                <button class="game-button" type="button" @click="finish">Abschließen ✅</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game4-root {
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

.syc-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
}

.syc-header-left {
    display: flex;
    align-items: center;
    gap: 10px;
}

.syc-header-left .game-progress {
    margin-bottom: 0;
}

.syc-back-button {
    border: 1px solid #c9c9c9;
    background: #f4f4f4;
    color: #444;
    border-radius: 999px;
    padding: 5px 12px;
    font-size: 12.5px;
    cursor: pointer;
}

.syc-back-button:hover {
    background: #eaeaea;
}

.syc-score-chip {
    background: #4f7f45;
    color: #fff;
    border-radius: 999px;
    padding: 3px 10px;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
}

.syc-progress-track {
    height: 8px;
    background: #e8e8e8;
    border-radius: 999px;
    overflow: hidden;
    max-width: 640px;
    margin: 0 auto 14px;
}

.syc-progress-bar {
    height: 100%;
    width: 0;
    background: #4f7f45;
    border-radius: 999px;
    transition: width 0.3s ease;
}

.syc-demo-notice {
    max-width: 640px;
    margin: 0 auto 14px;
    padding: 8px 12px;
    background: #fdf6e3;
    border: 1px solid #efe3bd;
    border-radius: 10px;
    font-size: 12.5px;
    color: #6b5d33;
}

.syc-intro-text {
    max-width: 640px;
    margin: 0 auto;
}

.syc-intro-hint {
    color: #555;
    font-size: 14px;
    margin: 8px auto 10px;
}

.syc-situation {
    max-width: 640px;
    margin: 0 auto 10px;
    padding: 10px 14px;
    background: #f0f4fb;
    border: 1px solid #cdd9ec;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.5;
}

.syc-task-hint {
    color: #555;
    font-size: 13.5px;
    max-width: 640px;
    margin: 0 auto 10px;
}

.syc-risk-label {
    text-align: center;
    font-size: 12.5px;
    font-weight: 700;
    color: #777;
    margin: 4px 0;
}

.syc-stack-outer {
    max-width: 640px;
    margin: 0 auto;
    position: relative;
}

.syc-prompt-stack {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
}

.syc-prompt-card {
    background: #f9f9f9;
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 10px 14px;
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
}

.syc-prompt-card.sorting {
    opacity: 0.45;
    border-style: dashed;
}

.syc-ghost {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 9999;
    margin: 0;
    background: #ffffff;
    border-color: #999;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.25);
    pointer-events: none;
}

.syc-prompt-card.correct {
    background: #e0f0e3;
    border-color: #4f7f45;
    cursor: default;
}

.syc-prompt-card.wrong {
    background: #fbe4e4;
    border-color: #d66a6a;
    cursor: default;
}

.syc-card-head {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
}

.syc-card-label {
    font-weight: 700;
    font-size: 13px;
}

.syc-position-num {
    background: #eee;
    border-radius: 999px;
    padding: 1px 8px;
    font-size: 12px;
    font-weight: 700;
    color: #555;
}

.syc-position {
    font-size: 12.5px;
    font-weight: 700;
}

.syc-position.ok {
    color: #35703a;
}

.syc-position.bad {
    color: #b04a4a;
}

.syc-card-text {
    margin: 0;
    font-size: 15px;
    line-height: 1.45;
}

.syc-card-explain {
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px dashed #ccc;
    font-size: 13px;
    color: #555;
    line-height: 1.45;
}

.syc-duel-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    max-width: 640px;
    margin: 0 auto;
}

.syc-duel-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
    text-align: left;
    padding: 14px;
    background: #f9f9f9;
    border: 1px solid #ddd;
    border-radius: 12px;
    font: inherit;
    cursor: pointer;
    transition: transform 0.12s ease, border-color 0.12s ease;
}

.syc-duel-card:hover {
    transform: translateY(-1px);
    border-color: #4f7f45;
}

.syc-duel-card.correct {
    background: #e0f0e3;
    border-color: #4f7f45;
    cursor: default;
}

.syc-duel-card.wrong {
    background: #fbe4e4;
    border-color: #d66a6a;
    opacity: 0.8;
    cursor: default;
}

.syc-duel-label {
    font-weight: 700;
    font-size: 13px;
}

.syc-duel-text {
    font-size: 15px;
    line-height: 1.45;
}

.syc-builder-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    max-width: 760px;
    margin: 0 auto;
}

.syc-category {
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 10px 12px;
    background: #fcfcfc;
}

.syc-category-title {
    font-weight: 700;
    font-size: 13.5px;
    margin-bottom: 8px;
}

.syc-block-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.syc-block {
    display: block;
    text-align: left;
    padding: 8px 10px;
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 10px;
    font: inherit;
    font-size: 13.5px;
    line-height: 1.4;
    cursor: pointer;
}

.syc-block:hover {
    border-color: #4f7f45;
}

.syc-block.selected {
    border-color: #4f7f45;
    box-shadow: inset 0 0 0 1px #4f7f45;
    background: #f3f8f3;
}

.syc-block.good {
    background: #e0f0e3;
    border-color: #4f7f45;
}

.syc-block.half {
    background: #fdf3dd;
    border-color: #dfc36a;
}

.syc-block.bad {
    background: #fbe4e4;
    border-color: #d66a6a;
}

.syc-block-points {
    float: right;
    font-weight: 700;
    font-size: 12px;
    color: #555;
}

.syc-composed {
    max-width: 760px;
    margin: 12px auto 0;
    padding: 12px 14px;
    background: #f0f4fb;
    border: 1px dashed #b9c9e2;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.5;
    text-align: left;
}

.syc-composed p {
    margin: 6px 0 0;
}

.syc-composed em {
    color: #888;
}

.syc-resolution {
    max-width: 640px;
    margin: 12px auto 0;
    padding: 10px 14px;
    background: #eef6ee;
    border: 1px solid #cfe6cf;
    border-radius: 12px;
    text-align: left;
    font-size: 14px;
    line-height: 1.5;
}

.syc-resolution.syc-bad {
    background: #fdf0f0;
    border-color: #ecc7c7;
}

.syc-resolution strong {
    display: block;
    margin-bottom: 2px;
}

.syc-sample {
    margin-top: 10px;
    padding: 10px 12px;
    background: #fffbe8;
    border: 1px solid #efe3b0;
    border-radius: 10px;
}

.syc-hint-line {
    color: #b04a4a;
    font-size: 13.5px;
    margin: 10px 0 0;
}

.syc-result-score {
    font-size: 26px;
    font-weight: 800;
    margin: 4px 0 10px;
}

.syc-result-stats {
    max-width: 480px;
    margin: 0 auto 12px;
    text-align: left;
}

.syc-stat {
    padding: 7px 12px;
    background: #f9f9f9;
    border: 1px solid #e2e2e2;
    border-radius: 10px;
    font-size: 14px;
    margin-bottom: 6px;
}

.syc-summary {
    max-width: 640px;
    margin: 0 auto;
    padding: 12px 16px;
    background: #fff7e0;
    border: 1px solid #f0e2b0;
    border-radius: 12px;
    text-align: left;
    font-size: 14px;
    line-height: 1.55;
}

.syc-summary strong {
    display: block;
    margin-bottom: 4px;
}

.syc-actions {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 14px;
    flex-wrap: wrap;
}

/* FLIP-Versatz beim Kartensortieren (TransitionGroup move class) */
.syc-sort-move {
    transition: transform 0.15s ease-out;
}

@media (max-width: 700px) {
    .syc-duel-grid {
        grid-template-columns: 1fr;
    }

    .syc-builder-grid {
        grid-template-columns: 1fr;
    }

    .syc-actions {
        flex-direction: column;
        align-items: center;
    }

    .syc-header-row {
        flex-wrap: wrap;
    }
}
</style>
