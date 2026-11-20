<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import { game2Data } from "@/data/games/game2"

const emit = defineEmits(["completed"])

const view = ref("overview")
const currentQuestionId = ref(null)
const solvedIds = ref([])

// Auf der Übersicht ist nur EINE Frage sichtbar; per Button blättert man weiter.
const activeIndex = ref(0)
const activeQuestion = computed(() => game2Data.questions[activeIndex.value] ?? null)

// Die vier Vergleichsslots: Jedes Modell ist frei per Dropdown wählbar.
const selectedModelIds = ref(["gpt4", "gpt4o", "claude35", "gemini25"])

const currentQuestion = computed(() =>
    game2Data.questions.find((question) => question.id === currentQuestionId.value) ?? null,
)

// ------------------------------------------------------------
// Level 2 – Modellteam (freie Auswahl) + Frage, die alle
// Modelle des Teams korrekt beantworten.
// ------------------------------------------------------------
const l2Team = ref(game2Data.models.map((model) => model.id))
const l2Pick = ref(null)
const l2Rounds = ref(0)

const l2TeamModels = computed(() =>
    game2Data.models.filter((model) => l2Team.value.includes(model.id)),
)
const l2PickQuestion = computed(() =>
    game2Data.level2.questions.find((question) => question.id === l2Pick.value) ?? null,
)
const l2WrongCount = computed(() => {
    const question = l2PickQuestion.value
    if (!question) return 0
    return l2TeamModels.value.filter(
        (model) => question.answers[model.id].status !== "correct",
    ).length
})
const l2AllCorrect = computed(() =>
    l2TeamModels.value.length > 0 && l2WrongCount.value === 0,
)
const l2VerdictText = computed(() => {
    if (!l2PickQuestion.value) return ""
    if (l2AllCorrect.value) {
        return game2Data.level2.success.replace("{n}", l2TeamModels.value.length)
    }
    return game2Data.level2.fail
        .replace("{k}", l2WrongCount.value)
        .replace("{n}", l2TeamModels.value.length)
})

// Die Frage, deren Auflösung gerade gezeigt wird (Level 1 oder 2).
const revealQuestion = computed(() =>
    view.value === "l2-reveal" ? l2PickQuestion.value : currentQuestion.value,
)

const answerSlots = computed(() =>
    selectedModelIds.value.map((modelId) => ({
        modelId,
        model: game2Data.models.find((model) => model.id === modelId),
    })),
)
const allSolved = computed(() => solvedIds.value.length === game2Data.questions.length)

function toPct(sortValue) {
    const span = game2Data.timelineEnd - game2Data.timelineStart
    return Math.round(((sortValue - game2Data.timelineStart) / span) * 1000) / 10
}

const timelineTicks = computed(() =>
    [2022, 2023, 2024, 2025].map((year) => ({ year, pct: toPct(year) })),
)
const timelineModelRows = computed(() =>
    game2Data.models.map((model) => ({ model, pct: toPct(model.cutoffSort) })),
)
const timelineEventPct = computed(() =>
    revealQuestion.value ? toPct(revealQuestion.value.eventSort) : null,
)
const timelineEventInRange = computed(() => {
    const pct = timelineEventPct.value
    return pct >= 0 && pct <= 100
})

function getStatusMeta(status) {
    if (status === "correct") {
        return { icon: "✓", label: "faktisch richtig", className: "correct" }
    }
    if (status === "cautious") {
        return { icon: "◐", label: "verweigert – kein Fehler!", className: "cautious" }
    }
    return { icon: "✗", label: "faktisch falsch", className: "wrong" }
}

function start() {
    showOverview()
}

function showOverview() {
    currentQuestionId.value = null
    // Als aktive Frage die erste noch nicht gelöste wählen.
    const nextUnsolved = game2Data.questions.findIndex(
        (question) => !solvedIds.value.includes(question.id),
    )
    activeIndex.value = nextUnsolved === -1 ? 0 : nextUnsolved
    view.value = "overview"
}

// Ein Button blättert durch die Fragen (auf Übersicht und Antworten-Screen).
function cycleQuestion() {
    activeIndex.value = (activeIndex.value + 1) % game2Data.questions.length
    if (currentQuestionId.value !== null) {
        currentQuestionId.value = activeQuestion.value.id
    }
}

function showAnswers() {
    if (!activeQuestion.value) return
    currentQuestionId.value = activeQuestion.value.id
    view.value = "answers"
}

function showReveal() {
    const question = currentQuestion.value
    if (!question) return
    if (!solvedIds.value.includes(question.id)) {
        solvedIds.value.push(question.id)
    }
    view.value = "reveal"
}

function showReflection() {
    view.value = "reflection"
}

// ------------------------------------------------------------
// Level 2 – Ablauf: Team zusammenstellen → Frage wählen →
// Auflösung (mit Treffer-Prüfung).
// ------------------------------------------------------------
function showL2Setup() {
    l2Pick.value = null
    view.value = "l2-setup"
}

function showL2Pick() {
    if (l2TeamModels.value.length < game2Data.level2.teamMin) return
    view.value = "l2-pick"
}

function showL2Reveal() {
    if (!l2PickQuestion.value) return
    l2Rounds.value++
    view.value = "l2-reveal"
}

function finish() {
    emit("completed")
}

defineExpose({ start })
</script>

<template>
    <div class="game2-root mini-game-box">
        <div v-if="view === 'overview'" class="game-screen game2-overview">
            <div class="game-progress">
                {{ solvedIds.length }} von {{ game2Data.questions.length }} Fragen aufgelöst
            </div>

            <div class="game-icon">📅</div>
            <h2>{{ game2Data.intro.title }}</h2>
            <p class="game2-intro-text">{{ game2Data.intro.text }}</p>

            <div class="kc-level-row">
                <button class="kc-level-card" type="button" @click="showAnswers">
                    <strong>Level 1 · Antworten vergleichen</strong>
                    <span>
                        Wähle pro Slot frei, welches Modell antwortet – und vergleiche die
                        unterschiedlichen Antworten.
                    </span>
                </button>
                <button class="kc-level-card" type="button" @click="showL2Setup">
                    <strong>Level 2 · Alle Modelle richtig?</strong>
                    <span>
                        Stelle ein Modellteam zusammen und wähle die Frage, die alle Modelle
                        korrekt beantworten.
                    </span>
                </button>
            </div>

            <div v-if="allSolved" class="kc-all-done">
                Alle Fragen gelöst – du kannst jetzt zur Reflexion gehen und abschließen.
            </div>
            <div v-if="l2Rounds > 0" class="kc-all-done kc-l2-progress">
                Level 2: {{ l2Rounds }} Runden gespielt.
            </div>
        </div>

        <div v-else-if="view === 'answers' && currentQuestion" class="game-screen game2-answers">
            <div class="game2-header-row">
                <span></span>
                <button class="game2-back-button" type="button" @click="showOverview">
                    ← Übersicht
                </button>
            </div>

            <h2>Vier Antworten, eine Frage</h2>

            <p class="kc-slot-hint">
                Wähle im Dropdown, welches Modell antwortet und vergleiche die
                unterschiedlichen Antworten. Du kannst auch zwischen verschiedenen
                Fragen wählen.
            </p>

            <div class="kc-answer-grid">
                <div v-for="(slot, index) in answerSlots" :key="index" class="kc-answer-card">
                    <div class="kc-slot-row">
                        <label :for="'kc-slot-select-' + index" class="kc-slot-label">
                            Modell {{ index + 1 }}
                        </label>
                        <select
                            :id="'kc-slot-select-' + index"
                            v-model="selectedModelIds[index]"
                            class="kc-slot-select"
                        >
                            <option
                                v-for="model in game2Data.models"
                                :key="model.id"
                                :value="model.id"
                            >
                                {{ model.name }} · Cutoff {{ model.cutoff }}
                            </option>
                        </select>
                    </div>
                    <div class="kc-answer-head">
                        <span class="kc-answer-name">{{ slot.model.icon }} {{ slot.model.name }}</span>
                        <span class="kc-answer-provider">{{ slot.model.provider }}</span>
                    </div>
                    <div class="kc-answer-cutoff">Trainings-Cutoff: {{ slot.model.cutoff }} · {{ slot.model.tag }}</div>
                    <p class="kc-answer-text">„{{ currentQuestion.answers[slot.modelId].text }}“</p>
                </div>
            </div>

            <div class="kc-question-bar">
                <span class="kc-question-icon">{{ currentQuestion.icon }}</span>
                <strong class="kc-question-name">{{ currentQuestion.question }}</strong>
                <button
                    type="button"
                    class="kc-question-cycle"
                    @click="cycleQuestion"
                    aria-label="Andere Frage anzeigen"
                >
                    ↻ andere Frage
                </button>
            </div>

            <div class="game2-actions">
                <button class="game-button" type="button" @click="showReveal">
                    Zur Auflösung →
                </button>
            </div>
        </div>

        <div v-else-if="view === 'reveal' && currentQuestion" class="game-screen game2-reveal">
            <div class="game2-header-row">
                <div class="game-progress">
                    Auflösung: {{ currentQuestion.icon }} {{ currentQuestion.question }}
                </div>
                <button class="game2-back-button" type="button" @click="showAnswers">
                    ← Antworten
                </button>
            </div>

            <div class="kc-truth-box">
                <div class="kc-truth-label">
                    Was stimmt? ({{ currentQuestion.truth.asOf }})
                </div>
                <p class="kc-truth-answer">{{ currentQuestion.truth.answer }}</p>
                <p class="kc-truth-explanation">{{ currentQuestion.explanation }}</p>
                <a
                    class="kc-source-link"
                    :href="currentQuestion.source.url"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    🔗 {{ currentQuestion.source.label }}
                </a>
            </div>

            <div class="kc-aftermath-row">
                <div class="kc-warn-box">
                    <strong>⚠️ {{ game2Data.cutoffWarning.title }}</strong>
                    {{ game2Data.cutoffWarning.text }}
                </div>

                <div class="kc-live-box">
                    <strong>🌐 {{ game2Data.liveSearchInfo.title }}</strong>
                    {{ game2Data.liveSearchInfo.text }}
                </div>
            </div>

            <div class="kc-result-list">
                <div
                    v-for="model in game2Data.models"
                    :key="model.id"
                    class="kc-result-row"
                >
                    <span
                        class="kc-result-mark"
                        :class="getStatusMeta(currentQuestion.answers[model.id].status).className"
                    >
                        {{ getStatusMeta(currentQuestion.answers[model.id].status).icon }}
                    </span>
                    <div class="kc-result-body">
                        <div class="kc-result-head">
                            <strong>{{ model.name }}</strong>
                            <span
                                class="kc-result-status"
                                :class="getStatusMeta(currentQuestion.answers[model.id].status).className"
                            >
                                {{ getStatusMeta(currentQuestion.answers[model.id].status).label }}
                            </span>
                        </div>
                        <p class="kc-result-note">{{ currentQuestion.answers[model.id].note }}</p>
                    </div>
                </div>
            </div>

            <div class="kc-timeline">
                <div class="kc-timeline-title">Zeitleiste: Was konnte wer wissen?</div>

                <div
                    v-if="timelineEventInRange"
                    class="kc-timeline-row"
                    :class="{ event: true }"
                >
                    <span class="kc-timeline-name">📅 Ereignis</span>
                    <div class="kc-timeline-track">
                        <span
                            class="kc-timeline-dot event"
                            :style="{ left: timelineEventPct + '%' }"
                        ></span>
                    </div>
                    <span class="kc-timeline-event-date">{{ currentQuestion.eventDate }}</span>
                </div>

                <div v-else class="kc-timeline-row event outside">
                    <span class="kc-timeline-name">📅 Ereignis</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-outside-note">
                            {{ currentQuestion.eventDate }} – liegt außerhalb des gezeigten
                            Zeitraums
                        </span>
                    </div>
                </div>

                <div v-for="row in timelineModelRows" :key="row.model.id" class="kc-timeline-row">
                    <span class="kc-timeline-name">{{ row.model.name }}</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-dot" :style="{ left: row.pct + '%' }"></span>
                    </div>
                </div>

                <div class="kc-timeline-row axis-row">
                    <span class="kc-timeline-name">Zeitraum</span>
                    <div class="kc-timeline-track axis">
                        <span
                            v-for="tick in timelineTicks"
                            :key="tick.year"
                            class="kc-timeline-tick"
                            :style="{ left: tick.pct + '%' }"
                        >
                            {{ tick.year }}
                        </span>
                    </div>
                </div>
            </div>

            <div class="token-learn-box">
                <strong>💡 Merke dir</strong>
                {{ currentQuestion.learn }}
            </div>

            <div class="game2-actions">
                <button class="game-button secondary" type="button" @click="showOverview">
                    ↩ Neue Frage
                </button>
                <button class="game-button" type="button" @click="showReflection">
                    {{ allSolved ? "Zur Reflexion & Abschließen" : "Weiter zur Reflexion" }}
                </button>
            </div>
        </div>

        <div v-else-if="view === 'l2-setup'" class="game-screen game2-l2setup">
            <div class="game2-header-row">
                <span></span>
                <button class="game2-back-button" type="button" @click="showOverview">
                    ← Übersicht
                </button>
            </div>

            <h2>{{ game2Data.level2.setupTitle }}</h2>
            <p class="kc-slot-hint">{{ game2Data.level2.setupHint }}</p>

            <div class="kc-team-list">
                <label
                    v-for="model in game2Data.models"
                    :key="model.id"
                    class="kc-team-row"
                >
                    <input type="checkbox" :value="model.id" v-model="l2Team">
                    <span class="kc-team-name">{{ model.icon }} {{ model.name }}</span>
                    <span class="kc-team-cutoff">Cutoff {{ model.cutoff }}</span>
                </label>
            </div>

            <p class="kc-team-count">
                Team: {{ l2TeamModels.length }} von {{ game2Data.models.length }} Modellen
                <template v-if="l2TeamModels.length < game2Data.level2.teamMin">
                    – mindestens {{ game2Data.level2.teamMin }} nötig
                </template>
            </p>

            <div class="game2-actions">
                <button
                    class="game-button"
                    type="button"
                    :disabled="l2TeamModels.length < game2Data.level2.teamMin"
                    @click="showL2Pick"
                >
                    Weiter zur Frage →
                </button>
            </div>
        </div>

        <div v-else-if="view === 'l2-pick'" class="game-screen game2-l2pick">
            <div class="game2-header-row">
                <span></span>
                <button class="game2-back-button" type="button" @click="showL2Setup">
                    ← Team ändern
                </button>
            </div>

            <h2>{{ game2Data.level2.pickTitle }}</h2>
            <p class="kc-slot-hint">{{ game2Data.level2.pickHint }}</p>

            <div class="kc-pick-list">
                <button
                    v-for="question in game2Data.level2.questions"
                    :key="question.id"
                    class="kc-pick-card"
                    :class="{ selected: l2Pick === question.id }"
                    type="button"
                    @click="l2Pick = question.id"
                >
                    <span class="kc-pick-icon">{{ question.icon }}</span>
                    <span class="kc-pick-name">{{ question.question }}</span>
                </button>
            </div>

            <p class="kc-team-summary">
                Dein Team ({{ l2TeamModels.length }}):
                {{ l2TeamModels.map((model) => model.name).join(", ") }}
            </p>

            <div class="game2-actions">
                <button
                    class="game-button"
                    type="button"
                    :disabled="!l2Pick"
                    @click="showL2Reveal"
                >
                    Auflösung →
                </button>
            </div>
        </div>

        <div v-else-if="view === 'l2-reveal' && l2PickQuestion" class="game-screen game2-l2reveal">
            <div class="game2-header-row">
                <div class="game-progress">
                    Auflösung: {{ l2PickQuestion.icon }} {{ l2PickQuestion.question }}
                </div>
                <button class="game2-back-button" type="button" @click="showL2Pick">
                    ← Zur Frage
                </button>
            </div>

            <div class="kc-verdict" :class="l2AllCorrect ? 'ok' : 'fail'">
                <strong>{{ l2VerdictText }}</strong>
            </div>

            <div class="kc-truth-box">
                <div class="kc-truth-label">
                    Was stimmt? ({{ l2PickQuestion.truth.asOf }})
                </div>
                <p class="kc-truth-answer">{{ l2PickQuestion.truth.answer }}</p>
                <p class="kc-truth-explanation">{{ l2PickQuestion.explanation }}</p>
                <a
                    class="kc-source-link"
                    :href="l2PickQuestion.source.url"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    🔗 {{ l2PickQuestion.source.label }}
                </a>
            </div>

            <div class="kc-result-list">
                <div
                    v-for="model in l2TeamModels"
                    :key="model.id"
                    class="kc-result-row"
                >
                    <span
                        class="kc-result-mark"
                        :class="getStatusMeta(l2PickQuestion.answers[model.id].status).className"
                    >
                        {{ getStatusMeta(l2PickQuestion.answers[model.id].status).icon }}
                    </span>
                    <div class="kc-result-body">
                        <div class="kc-result-head">
                            <strong>{{ model.name }}</strong>
                            <span
                                class="kc-result-status"
                                :class="getStatusMeta(l2PickQuestion.answers[model.id].status).className"
                            >
                                {{ getStatusMeta(l2PickQuestion.answers[model.id].status).label }}
                            </span>
                        </div>
                        <p class="kc-result-note">{{ l2PickQuestion.answers[model.id].note }}</p>
                    </div>
                </div>
            </div>

            <div class="kc-timeline">
                <div class="kc-timeline-title">Zeitleiste: Was konnte wer wissen?</div>

                <div
                    v-if="timelineEventInRange"
                    class="kc-timeline-row"
                    :class="{ event: true }"
                >
                    <span class="kc-timeline-name">📅 Ereignis</span>
                    <div class="kc-timeline-track">
                        <span
                            class="kc-timeline-dot event"
                            :style="{ left: timelineEventPct + '%' }"
                        ></span>
                    </div>
                    <span class="kc-timeline-event-date">{{ revealQuestion.eventDate }}</span>
                </div>

                <div v-else class="kc-timeline-row event outside">
                    <span class="kc-timeline-name">📅 Ereignis</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-outside-note">
                            {{ revealQuestion.eventDate }} – liegt außerhalb des gezeigten
                            Zeitraums
                        </span>
                    </div>
                </div>

                <div v-for="row in timelineModelRows" :key="row.model.id" class="kc-timeline-row">
                    <span class="kc-timeline-name">{{ row.model.name }}</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-dot" :style="{ left: row.pct + '%' }"></span>
                    </div>
                </div>

                <div class="kc-timeline-row axis-row">
                    <span class="kc-timeline-name">Zeitraum</span>
                    <div class="kc-timeline-track axis">
                        <span
                            v-for="tick in timelineTicks"
                            :key="tick.year"
                            class="kc-timeline-tick"
                            :style="{ left: tick.pct + '%' }"
                        >
                            {{ tick.year }}
                        </span>
                    </div>
                </div>
            </div>

            <div class="token-learn-box">
                <strong>💡 Merke dir</strong>
                {{ l2PickQuestion.learn }}
            </div>

            <div class="game2-actions">
                <button class="game-button secondary" type="button" @click="showL2Setup">
                    ↩ Neues Team &amp; Frage
                </button>
                <button class="game-button" type="button" @click="showReflection">
                    Zur Reflexion →
                </button>
            </div>
        </div>

        <div v-else-if="view === 'reflection'" class="game-screen game2-reflection">
            <div class="game-icon">🧠</div>
            <h2>Reflexion</h2>
            <p class="game2-intro-hint">
                Klicke auf eine Frage, um einen Gedankenimpuls einzublenden.
            </p>

            <div class="kc-impulse-list">
                <details
                    v-for="(impulse, index) in game2Data.impulses"
                    :key="index"
                    class="kc-impulse"
                >
                    <summary>{{ impulse.q }}</summary>
                    <p>{{ impulse.a }}</p>
                </details>
            </div>

            <div class="token-learn-box warn">
                <strong>⚠️ Das Wichtigste</strong>
                Sprachmodelle haben ein Stichtagsdatum: den Trainings-Cutoff. Alles danach
                kennen sie nicht – und wenn sie trotzdem antworten, können plausibel
                klingende Halluzinationen entstehen. Ein später Cutoff ist deshalb keine
                Garantie für richtige Antworten, und eine Live-Websuche kann den Cutoff
                ausgleichen, ersetzt aber keine Quellenprüfung. Frage nach dem Wissensstand
                („Was ist dein Wissensstand?“), prüfe zeitabhängige Antworten in einer
                unabhängigen Quelle – und achte darauf, ob ein Modell ehrlich sagt, was es
                nicht weiß. Eine vorsichtige Antwort ist wertvoller als eine sichere falsche.
            </div>

            <div class="game2-actions">
                <button class="game-button secondary" type="button" @click="showOverview">
                    ↩ Neue Frage
                </button>
                <button class="game-button" type="button" @click="finish">Abschließen ✅</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game2-root {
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
}

.game2-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
}

.game2-header-row .game-progress {
    margin-bottom: 0;
}

.game2-back-button {
    padding: 7px 14px;
    border: 1px solid #cfcfcf;
    border-radius: 20px;
    background: #fafafa;
    color: #555;
    font-size: 14px;
    font-family: inherit;
    cursor: pointer;
}

.game2-back-button:hover {
    background: #f0f0f0;
}

.game2-demo-notice {
    max-width: 760px;
    margin: 0 auto 10px;
    padding: 7px 14px;
    border: 1px solid #ecd9b0;
    border-radius: 12px;
    background: #fdf3e3;
    color: #6b5320;
    font-size: 13px;
    font-weight: 600;
}

.game2-demo-notice.small {
    max-width: none;
    padding: 7px 12px;
    font-weight: 500;
}

.game2-intro-text {
    max-width: 720px;
    margin: 0 auto;
    text-align: left;
    font-size: 14px;
}

.game2-intro-hint {
    max-width: 720px;
    margin: 6px auto 12px;
    color: #666;
    font-size: 13.5px;
}

.game2-actions {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 9px;
}

.game2-actions .game-button.secondary {
    background: #8a9686;
}

.kc-section-title {
    max-width: 760px;
    margin: 10px auto 6px;
    font-size: 15px;
    font-weight: 700;
    color: #3c4a38;
    text-align: left;
}

/* Kompakt-Overrides (Headlines/Marge/Nachricht-Afstand) */
.game2-root .game-screen h2 {
    margin: 2px 0 8px;
}

.game2-root .game-icon {
    margin-bottom: 4px;
}

.game2-root .game-button {
    padding: 8px 16px;
    font-size: 14px;
}

.game2-root .token-learn-box {
    margin: 7px auto 0;
    padding: 6px 10px;
    font-size: 12.5px;
}

.game2-root .token-learn-box strong {
    display: inline;
    margin-bottom: 0;
    margin-right: 4px;
}

.kc-all-done {
    max-width: 760px;
    margin: 10px auto 0;
    padding: 7px 12px;
    border-radius: 10px;
    background: #f4f7ef;
    border: 1px solid #dbe6d6;
    color: #3c4a38;
    font-size: 13px;
}

.kc-answer-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    max-width: 820px;
    margin: 8px auto 0;
    text-align: left;
}

.kc-answer-card {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 12px;
    border: 1px solid #dbe6d6;
    border-radius: 14px;
    background: #ffffff;
    /* Feste Höhe: Kachelgröße ändert sich nicht beim Antwortwechsel */
    min-height: 205px;
}

.kc-answer-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-top: 4px;
}

.kc-answer-name {
    font-weight: 700;
    font-size: 15px;
}

.kc-answer-provider {
    color: #7a8a74;
    font-size: 12.5px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
}

.kc-answer-cutoff {
    color: #4f7f45;
    font-size: 13px;
    font-weight: 600;
}

.kc-answer-text {
    margin: 0;
    font-size: 13.5px;
    line-height: 1.5;
    color: #333;
}

.kc-truth-box {
    max-width: 900px;
    margin: 6px auto 0;
    padding: 7px 12px;
    border: 2px solid #4f7f45;
    border-radius: 14px;
    background: #f4f7ef;
    text-align: left;
}

.kc-truth-label {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #4f7f45;
    margin-bottom: 4px;
}

.kc-truth-answer {
    margin: 0 0 6px;
    font-size: 15px;
    font-weight: 600;
    color: #2f3a2c;
}

.kc-truth-explanation {
    margin: 0 0 4px;
    font-size: 13px;
    line-height: 1.4;
    color: #444;
}

.kc-source-link {
    color: #4f7f45;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
}

.kc-source-link:hover {
    text-decoration: underline;
}

.kc-aftermath-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
    max-width: 900px;
    margin: 5px auto 0;
    text-align: left;
}

.kc-aftermath-row .kc-warn-box,
.kc-aftermath-row .kc-live-box {
    margin: 0;
    align-self: start;
}

.kc-warn-box {
    max-width: 760px;
    margin: 6px auto 0;
    padding: 7px 12px;
    border: 1px solid #ecd9b0;
    border-radius: 12px;
    background: #fdf3e3;
    color: #6b5320;
    font-size: 13px;
    line-height: 1.5;
    text-align: left;
}

.kc-live-box {
    max-width: 760px;
    margin: 6px auto 0;
    padding: 7px 12px;
    border: 1px solid #bcd3e8;
    border-radius: 12px;
    background: #eef4fb;
    color: #2c4a6b;
    font-size: 13px;
    line-height: 1.5;
    text-align: left;
}

.kc-warn-box strong,
.kc-live-box strong {
    display: block;
    margin-bottom: 2px;
}

.kc-result-list {
    max-width: 900px;
    margin: 7px auto 0;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 7px;
    text-align: left;
}

.kc-result-row {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 6px 10px;
    border: 1px solid #e2e2e2;
    border-radius: 12px;
    background: #ffffff;
}

.kc-result-mark {
    flex: 0 0 auto;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.3;
}

.kc-result-mark.correct {
    color: #2e7d32;
}

.kc-result-mark.cautious {
    color: #7b4fa6;
}

.kc-result-mark.wrong {
    color: #c0392b;
}

.kc-result-body {
    flex: 1;
}

.kc-result-head {
    display: flex;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;
}

.kc-result-status {
    font-size: 12.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.kc-result-status.correct {
    color: #2e7d32;
}

.kc-result-status.cautious {
    color: #7b4fa6;
}

.kc-result-status.wrong {
    color: #c0392b;
}

.kc-result-note {
    margin: 4px 0 0;
    font-size: 12.5px;
    line-height: 1.4;
    color: #555;
}

.kc-timeline {
    max-width: 760px;
    margin: 6px auto 0;
    padding: 6px 10px;
    border: 1px solid #dbe6d6;
    border-radius: 14px;
    background: #f9fbf7;
    text-align: left;
}

.kc-timeline-title {
    margin-bottom: 4px;
    font-weight: 700;
    font-size: 13.5px;
    color: #3c4a38;
}

.kc-timeline-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 2px;
}

.kc-timeline-row.axis-row {
    margin-bottom: 0;
    margin-top: 4px;
}

.kc-timeline-name {
    flex: 0 0 150px;
    text-align: right;
    font-size: 12.5px;
    font-weight: 600;
    color: #4a5a45;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.kc-timeline-track {
    position: relative;
    flex: 1;
    height: 18px;
    background: linear-gradient(90deg, #e8efe4, #f4f7ef);
    border: 1px solid #dbe6d6;
    border-radius: 11px;
}

.kc-timeline-row.event .kc-timeline-track {
    background: linear-gradient(90deg, #f7ece7, #fdf3e3);
    border-color: #ecd9b0;
}

.kc-timeline-dot {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #5b6b8c;
    border: 2px solid #ffffff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}

.kc-timeline-dot.event {
    background: #c0392b;
    width: 16px;
    height: 16px;
}

.kc-timeline-event-date {
    flex: 0 0 150px;
    font-size: 12.5px;
    font-weight: 600;
    color: #8a3d2c;
}

.kc-timeline-outside-note {
    display: block;
    margin: auto 10px;
    font-size: 12.5px;
    color: #8a6d1f;
}

.kc-timeline-track.axis {
    height: 18px;
    background: none;
    border: none;
}

.kc-timeline-tick {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    font-size: 11px;
    color: #8a9686;
}

.kc-impulse-list {
    max-width: 760px;
    margin: 10px auto 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    text-align: left;
}

.kc-impulse {
    padding: 8px 14px;
    border: 1px solid #dbe6d6;
    border-radius: 12px;
    background: #ffffff;
}

.kc-impulse summary {
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    color: #2f3a2c;
}

.kc-impulse p {
    margin: 8px 0 0;
    font-size: 13.5px;
    line-height: 1.5;
    color: #555;
}

/* Frage unter den Kacheln */
.kc-question-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: 820px;
    margin: 10px auto 0;
    padding: 8px 14px;
    border: 1px solid #dbe6d6;
    border-radius: 14px;
    background: #f4f7ef;
    text-align: left;
}

.kc-question-icon {
    font-size: 20px;
    flex: 0 0 auto;
}

.kc-question-name {
    flex: 1;
    font-weight: 600;
    font-size: 15px;
    color: #2f3a2c;
}

/* Umschalt-Button rechts in der Frage-Leiste */
.kc-question-cycle {
    flex: 0 0 auto;
    padding: 6px 14px;
    border: 1px solid #cfcfcf;
    border-radius: 20px;
    background: #fafafa;
    color: #555;
    font-size: 13.5px;
    font-family: inherit;
    font-weight: 600;
    cursor: pointer;
}

.kc-question-cycle:hover {
    background: #f0f0f0;
    border-color: #4f7f45;
}

/* Modell-Slots mit eigenem Dropdown */
.kc-slot-hint {
    max-width: 760px;
    margin: 0 auto;
    color: #666;
    font-size: 13.5px;
}

.kc-slot-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 2px;
}

.kc-slot-label {
    flex: 0 0 auto;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #6a7a64;
    white-space: nowrap;
}

.kc-slot-select {
    flex: 1;
    min-width: 0;
    padding: 6px 8px;
    border: 1px solid #cfcfcf;
    border-radius: 10px;
    background: #ffffff;
    color: #333333;
    font-family: inherit;
    font-size: 13.5px;
}

.kc-slot-select:focus {
    outline: none;
    border-color: #4f7f45;
}

.game2-root .game-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* Level-Auswahl auf der Übersicht */
.kc-level-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    max-width: 820px;
    margin: 10px auto 0;
}

.kc-level-card {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 10px 14px;
    border: 1px solid #dbe6d6;
    border-radius: 14px;
    background: #ffffff;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
}

.kc-level-card:hover {
    border-color: #4f7f45;
}

.kc-level-card strong {
    font-size: 14.5px;
    color: #2f3a2c;
}

.kc-level-card span {
    font-size: 13px;
    line-height: 1.45;
    color: #555;
}

.kc-l2-progress {
    background: #eef4fb;
    border-color: #bcd3e8;
    color: #2c4a6b;
}

/* Level 2 – Teamauswahl */
.kc-team-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 6px;
    max-width: 560px;
    margin: 10px auto 0;
    text-align: left;
}

.kc-team-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px 12px;
    border: 1px solid #dbe6d6;
    border-radius: 12px;
    background: #ffffff;
    cursor: pointer;
}

.kc-team-row:hover {
    border-color: #4f7f45;
}

.kc-team-name {
    flex: 1;
    font-weight: 600;
    font-size: 14px;
    color: #2f3a2c;
}

.kc-team-cutoff {
    flex: 0 0 auto;
    font-size: 12.5px;
    font-weight: 600;
    color: #4f7f45;
}

.kc-team-count {
    max-width: 560px;
    margin: 8px auto 0;
    font-size: 13px;
    color: #666;
}

/* Level 2 – Frage wählen */
.kc-pick-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-width: 640px;
    margin: 10px auto 0;
    text-align: left;
}

.kc-pick-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 14px;
    border: 1px solid #dbe6d6;
    border-radius: 12px;
    background: #ffffff;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
}

.kc-pick-card.selected {
    border-color: #4f7f45;
    background: #f4f7ef;
    box-shadow: inset 0 0 0 1px #4f7f45;
}

.kc-pick-icon {
    flex: 0 0 auto;
    font-size: 20px;
}

.kc-pick-name {
    font-weight: 600;
    font-size: 14.5px;
    color: #2f3a2c;
}

.kc-team-summary {
    max-width: 640px;
    margin: 8px auto 0;
    font-size: 13px;
    color: #666;
}

/* Level 2 – Treffer-Prüfung */
.kc-verdict {
    max-width: 900px;
    margin: 6px auto 0;
    padding: 9px 14px;
    border-radius: 14px;
    font-size: 14.5px;
    text-align: left;
}

.kc-verdict.ok {
    border: 2px solid #4f7f45;
    background: #f4f7ef;
    color: #2f3a2c;
}

.kc-verdict.fail {
    border: 2px solid #c0392b;
    background: #fdf0ee;
    color: #7c2d20;
}

@media (max-width: 700px) {
    .kc-answer-grid {
        grid-template-columns: 1fr;
    }

    .kc-level-row {
        grid-template-columns: 1fr;
    }

    .kc-model-grid,
    .kc-result-list {
        grid-template-columns: 1fr;
    }

    .kc-aftermath-row {
        grid-template-columns: 1fr;
    }

    .kc-slot-row {
        flex-wrap: wrap;
    }

    .kc-timeline-name {
        flex-basis: 96px;
        font-size: 11px;
    }

    .kc-timeline-event-date {
        flex-basis: 96px;
        font-size: 11px;
    }

    .game2-header-row {
        flex-direction: column;
        gap: 8px;
        text-align: center;
    }

    .game2-actions {
        flex-direction: column;
        align-items: center;
    }
}
</style>
