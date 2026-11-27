<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import Game2StartArt from "@/components/games/Game2StartArt.vue"
import { game2Data } from "@/data/games/game2"

const emit = defineEmits(["completed"])

const view = ref("overview")

// ------------------------------------------------------------
// Level 2 – einzige Spielstufe: Vier Modell-Slots (freie
// Auswahl per Dropdown) und die Frage (Person), die alle
// gewählten Modelle korrekt beantworten.
// ------------------------------------------------------------
const l2SelectedModelIds = ref(["gpt4", "gpt4o", "claude35", "gemini25"])
const l2Pick = ref(null)
const l2Rounds = ref(0)

const l2Slots = computed(() =>
    l2SelectedModelIds.value.map((modelId) => ({
        modelId,
        model: game2Data.models.find((model) => model.id === modelId),
    })),
)
// Eindeutige Modelle des Teams – für Treffer-Prüfung („Alle {n} Modelle“)
// und Zeitleiste. Die Ergebnisliste zeigt dagegen alle vier Slots, damit
// in der Auflösung nie eine Antwort fehlen kann.
const l2TeamModels = computed(() => {
    const models = l2SelectedModelIds.value
        .map((id) => game2Data.models.find((model) => model.id === id))
        .filter(Boolean)
    return models.filter(
        (model, index) => models.findIndex((m) => m.id === model.id) === index,
    )
})
const l2PickQuestion = computed(() =>
    game2Data.level2.questions.find((question) => question.id === l2Pick.value) ?? null,
)
// Eine Frage ist gleichzeitig sichtbar; per Button blättert man weiter.
const l2ActiveIndex = ref(0)
const l2ActiveQuestion = computed(
    () => game2Data.level2.questions[l2ActiveIndex.value] ?? null,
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

// ------------------------------------------------------------
// Zeitleiste in der Auflösung: Team-Modelle + Ereignis.
// ------------------------------------------------------------
function toPct(sortValue) {
    const span = game2Data.timelineEnd - game2Data.timelineStart
    return Math.round(((sortValue - game2Data.timelineStart) / span) * 1000) / 10
}

const timelineTicks = computed(() =>
    [2022, 2023, 2024, 2025, 2026, 2027].map((year) => ({ year, pct: toPct(year) })),
)
const timelineModelRows = computed(() =>
    l2TeamModels.value.map((model) => ({ model, pct: toPct(model.cutoffSort) })),
)
const timelineEventPct = computed(() =>
    l2PickQuestion.value ? toPct(l2PickQuestion.value.eventSort) : null,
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

// Doppel-Wahl verhindern: Ein Modell, das in einem anderen Slot bereits
// gewählt ist, wird im Dropdown der übrigen Slots gesperrt – die vier
// Slots zeigen immer vier verschiedene Modelle.
function isModelTaken(ids, modelId, slotIndex) {
    return ids.some((id, index) => index !== slotIndex && id === modelId)
}

// Einstieg (Startscreen mit Animation); „Los geht’s“ startet direkt Level 2.
function start() {
    view.value = "overview"
}

function showOverview() {
    view.value = "overview"
}

// ------------------------------------------------------------
// Level 2 – Ablauf: Vier Slots einstellen → Frage (Person)
// durchblättern und wählen → Auflösung (mit Treffer-Prüfung).
// ------------------------------------------------------------
function showL2() {
    l2Pick.value = null
    view.value = "l2"
}

function cycleL2Question() {
    const count = game2Data.level2.questions.length
    l2ActiveIndex.value = (l2ActiveIndex.value + 1) % count
}

function showL2Reveal() {
    if (!l2ActiveQuestion.value) return
    l2Pick.value = l2ActiveQuestion.value.id
    l2Rounds.value++
    view.value = "l2-reveal"
}

function finish() {
    emit("completed")
}

defineExpose({ start })
</script>

<template>
    <div class="game2-root mini-game-box game-root">
        <!-- ══ Startscreen (Figma 23:40) ══ -->
        <div v-if="view === 'overview'" class="game2-overview">
            <h2 class="game2-title">{{ game2Data.title }}</h2>

            <Game2StartArt class="game2-art" />

            <div class="game2-task-box">
                <div class="game2-task-inner">
                    <span class="game2-task-label">{{ game2Data.task.label }}</span>
                    <p class="game2-task-text">{{ game2Data.task.text }}</p>
                </div>
            </div>

            <BaseButton class="game2-cta" variant="primary" size="md" @click="showL2">
                Los geht’s
            </BaseButton>
        </div>

        <!-- ══ Level 2 – Team zusammenstellen & Person wählen ══ -->
        <div v-else-if="view === 'l2' && l2ActiveQuestion" class="game-screen game2-l2">
            <div class="game2-header-row">
                <span></span>
                <button class="game2-back-button" type="button" @click="showOverview">
                    ← Start
                </button>
            </div>

            <h2>{{ game2Data.level2.title }}</h2>

            <p class="kc-slot-hint">{{ game2Data.level2.hint }}</p>

            <div class="kc-question-bar">
                <span class="kc-question-icon">{{ l2ActiveQuestion.icon }}</span>
                <strong class="kc-question-name">{{ l2ActiveQuestion.question }}</strong>
                <button
                    type="button"
                    class="kc-question-cycle"
                    @click="cycleL2Question"
                    aria-label="Andere Frage anzeigen"
                >
                    ↻ andere Frage
                </button>
            </div>

            <div class="kc-answer-grid">
                <div v-for="(slot, index) in l2Slots" :key="index" class="kc-answer-card">
                    <div class="kc-slot-row">
                        <label :for="'kc-l2-select-' + index" class="kc-slot-label">
                            Modell {{ index + 1 }}
                        </label>
                        <select
                            :id="'kc-l2-select-' + index"
                            v-model="l2SelectedModelIds[index]"
                            class="kc-slot-select"
                        >
                            <option
                                v-for="model in game2Data.models"
                                :key="model.id"
                                :value="model.id"
                                :disabled="isModelTaken(l2SelectedModelIds, model.id, index)"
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
                    <p class="kc-answer-text kc-answer-hidden">Antwort verborgen – zeigt dir die Auflösung.</p>
                </div>
            </div>

            <div class="game2-actions">
                <BaseButton variant="primary" size="md" @click="showL2Reveal">
                    Zur Auflösung →
                </BaseButton>
            </div>
        </div>

        <!-- ══ Level 2 – Auflösung ══ -->
        <div v-else-if="view === 'l2-reveal' && l2PickQuestion" class="game-screen game2-l2reveal">
            <div class="game2-header-row">
                <div class="game-progress">
                    Auflösung: {{ l2PickQuestion.icon }} {{ l2PickQuestion.question }}
                </div>
                <button class="game2-back-button" type="button" @click="showL2">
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
            </div>

            <div class="kc-result-list">
                <div
                    v-for="(slot, index) in l2Slots"
                    :key="index"
                    class="kc-result-row"
                >
                    <span
                        class="kc-result-mark"
                        :class="getStatusMeta(l2PickQuestion.answers[slot.modelId].status).className"
                    >
                        {{ getStatusMeta(l2PickQuestion.answers[slot.modelId].status).icon }}
                    </span>
                    <div class="kc-result-body">
                        <div class="kc-result-head">
                            <strong>Modell {{ index + 1 }} · {{ slot.model.name }}</strong>
                            <span
                                class="kc-result-status"
                                :class="getStatusMeta(l2PickQuestion.answers[slot.modelId].status).className"
                            >
                                {{ getStatusMeta(l2PickQuestion.answers[slot.modelId].status).label }}
                            </span>
                        </div>
                        <p class="kc-result-answer">„{{ l2PickQuestion.answers[slot.modelId].text }}“</p>
                        <p class="kc-result-note">{{ l2PickQuestion.answers[slot.modelId].note }}</p>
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
                    <span class="kc-timeline-event-date">{{ l2PickQuestion.eventDate }}</span>
                </div>

                <div v-else class="kc-timeline-row event outside">
                    <span class="kc-timeline-name">📅 Ereignis</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-outside-note">
                            {{ l2PickQuestion.eventDate }} – liegt außerhalb des gezeigten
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
                <BaseButton variant="primary" size="md" @click="showL2">
                    ↩ Neue Runde
                </BaseButton>
                <BaseButton variant="primary" size="md" @click="finish">
                    Abschließen ✅
                </BaseButton>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game2-root {
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
       Layout/Gerüst (zoom, Höhe, Abstände) kommt aus .game-root. */
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

.game2-root h2 {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #e56837;
    font-weight: 700;
    letter-spacing: -0.3px;
}

/* ── Startscreen (Figma 23:40) ────────────────────────────── */
/* 1:1-Bühne: Alle Positionen sind Prozentwerte des Figma-Frames
   (1920×1080), Maße und Typografie hängen an cqh (1 cqh = 1 % der
   Bühnenhöhe = 10,8 Frame-px). Die Bühne füllt das gesamte Panel-
   Höhenbudget – im Vollbild erreichen die Elemente damit nahezu die
   Pixelmaße aus Figma. Nach unten ist die Bühne auf 1920:1502
   begrenzt (die Aufgabe-Box als größtes Element bleibt im Panel),
   nach oben durch dasselbe Budget, damit nie gescrollt wird. */
.game2-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 32px) / 1.12);
    container-type: size;
    text-align: center;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert (Text 23:45) */
.game2-overview .game2-title {
    position: absolute;
    top: 6.25%; /* 67,5/1080 */
    left: 0;
    right: 0;
    margin: 0;
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.1cqh; /* -1,08/10,8 */
}

/* Illustration (image 264): 462×231, horizontal zentriert (23:47) */
.game2-overview .game2-art {
    position: absolute;
    top: 27.222%; /* 294/1080 */
    left: 0;
    right: 0;
    width: 42.778cqh; /* 462/10,8 */
    height: 21.389cqh; /* 231/10,8 */
    margin: 0 auto;
}

/* Aufgabe-Box („Zielsatz“): 1243×254, Creme, Radius 32 (1297:438) */
.game2-overview .game2-task-box {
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
.game2-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Aufgabe“ + Fließtext: Lora 27/26, einheitliche 42-px-Zeilenhöhe */
.game2-overview .game2-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game2-overview .game2-task-text {
    margin: 0;
    font-size: 2.5cqh;
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
    white-space: pre-line;
}

/* CTA „Los geht’s“: Orange-Pill 205×79, Text 28 Extrabold (23:42) */
.game2-overview .game2-cta {
    position: absolute;
    top: 86.852%; /* 938/1080 */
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

/* ── Kopfzeilen / Navigation ──────────────────────────────── */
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

.game2-actions {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 9px;
}

/* Kompakt-Overrides (Headlines/Marge/Merke-Kasten) */
.game2-root .game-screen h2 {
    margin: 2px 0 8px;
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

/* ── Level 2 ──────────────────────────────────────────────── */
/* Frage ueber den Kacheln */
.kc-question-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: 820px;
    margin: 2px auto 12px;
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

/* Bereits in einem anderen Slot gewählte Modelle: deutlich heller grau */
.kc-slot-select option:disabled {
    color: #c8c8c8;
}

.kc-slot-select:focus {
    outline: none;
    border-color: #4f7f45;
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

.kc-answer-text.kc-answer-hidden {
    font-style: italic;
    color: #98a294;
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

.kc-result-answer {
    margin: 6px 0 0;
    font-size: 13px;
    line-height: 1.45;
    color: #333;
}

.kc-result-note {
    margin: 4px 0 0;
    font-size: 12.5px;
    line-height: 1.4;
    color: #555;
}

/* Zeitleiste */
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

@media (max-width: 700px) {
    .kc-answer-grid {
        grid-template-columns: 1fr;
    }

    .kc-result-list {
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
