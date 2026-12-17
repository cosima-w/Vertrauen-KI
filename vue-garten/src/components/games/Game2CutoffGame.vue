<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BackButton from "@/components/ui/BackButton.vue"
import BaseButton from "@/components/ui/BaseButton.vue"
import TipBox from "@/components/ui/TipBox.vue"
import TipToggle from "@/components/ui/TipToggle.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import Game2StartArt from "@/components/games/Game2StartArt.vue"
import { game2Data } from "@/data/games/game2"

const emit = defineEmits(["completed"])

const view = ref("overview")

// Mock-Headline (node 6311): nur der erste Satz der Aufgabe —
// „Welche Sprachmodelle können die ausgewählte Frage beantworten?"
const taskHeadline = game2Data.task.text.split("\n")[0]

// ------------------------------------------------------------
// Level 2 – einzige Spielstufe: Vier Modell-Slots (freie
// Auswahl per Dropdown) und die Frage (Person), die alle
// gewählten Modelle korrekt beantworten.
// ------------------------------------------------------------
const l2SelectedModelIds = ref(["gpt35", "gpt4o", "claude35", "gemini25"])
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

// ------------------------------------------------------------
// Modell-Dropdown (Custom-Steuerelement nach Komponenten-Mock
// images/game2/Dropdown.png): Offener Slot, Auswahl per Klick,
// Schließen bei Klick außerhalb oder Escape. Native <select>-s
// sind nicht gestaltbar (offene Liste), daher eigene Liste.
// ------------------------------------------------------------
const l2OpenSlot = ref(null)

function toggleSlot(index) {
    l2OpenSlot.value = l2OpenSlot.value === index ? null : index
}

function chooseModel(index, modelId) {
    l2SelectedModelIds.value[index] = modelId
    l2OpenSlot.value = null
}

// ------------------------------------------------------------
// KI-Tipp („Vertrauen in KI“, Nutzer-Idee): Der Tipp kommt von
// einer KI-Stimme — bewusst ohne Wissensstand, damit er sicher
// klingt. Bei Dolly Parton liegt sie falsch (game2.js, tip.wrong);
// die Auflösung klärt nur auf, wenn der Tipp geöffnet war.
// ------------------------------------------------------------
const l2TipOpen = ref(false)
const l2TipSeenIds = ref([])

function toggleTip() {
    l2TipOpen.value = !l2TipOpen.value
    if (l2TipOpen.value) {
        l2OpenSlot.value = null
        if (l2ActiveQuestion.value) {
            l2TipSeenIds.value.push(l2ActiveQuestion.value.id)
        }
    }
}

const l2TipReveal = computed(() => {
    const question = l2PickQuestion.value
    if (!question?.tip?.wrong) return null
    return l2TipSeenIds.value.includes(question.id) ? question.tip : null
})

function onDocumentClick(event) {
    const target = event.target
    const inside = (selector) =>
        target instanceof Node &&
        typeof target.closest === "function" &&
        target.closest(selector)
    // Klicks im Dropdown bzw. am Tipp schließen das jeweils andere nicht mit.
    if (inside(".game2-select") || inside(".tip-toggle, .game2-tip-pop")) return
    l2OpenSlot.value = null
    l2TipOpen.value = false
}

function onDocumentKeydown(event) {
    if (event.key === "Escape") {
        l2OpenSlot.value = null
        l2TipOpen.value = false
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

// Kurzer Cutoff „9/2021“ aus dem Datums-Text („September 2021“ bzw.
// „ca. Oktober 2023“) – so wie im Layout-Mock (Game2.png).
const MONTH_NUMBERS = {
    januar: 1,
    februar: 2,
    märz: 3,
    april: 4,
    mai: 5,
    juni: 6,
    juli: 7,
    august: 8,
    september: 9,
    oktober: 10,
    november: 11,
    dezember: 12,
}

function cutoffShort(model) {
    const match = model.cutoff.toLowerCase().match(/([a-zäöü]+)\s+(\d{4})/)
    if (!match) return model.cutoff
    const month = MONTH_NUMBERS[match[1]]
    return month ? `${month}/${match[2]}` : model.cutoff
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
    l2TipOpen.value = false
}

function showL2Reveal() {
    if (!l2ActiveQuestion.value) return
    l2TipOpen.value = false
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
            <StartTitle :text="game2Data.title" />

            <Game2StartArt class="game2-art" />

            <TaskBox :label="game2Data.task.label" :text="game2Data.task.text" />

            <StartButton @click="showL2">
                Los geht’s
            </StartButton>
        </div>

        <!-- ══ Level 2 – Team zusammenstellen & Frage wählen ══
             1:1-Bühne nach Mock figcraft://node/6311 (1920×1080):
             orangefarbene Frage-Headline oben, Frage mittig (im Mock ohne
             Pill-Füllung), „andere Frage" rechts daneben, vier Rand-lose
             Modell-Felder im 2×2-Raster, „Überprüfen" unten mittig und
             „KI-Hilfe" unten rechts (Kanon-Platz wie Game 3) ══ -->
        <div v-else-if="view === 'l2' && l2ActiveQuestion" class="game2-stage game2-l2">
            <button type="button" class="game2-back" @click="showOverview">
                ← zur Intro
            </button>

            <h2 class="game2-headline">{{ taskHeadline }}</h2>

            <!-- Frage (Mock „Auswahlfeld" 560×88 an y 257, Füllung im Mock
                 ausgeschaltet — erscheint als schlichter Text) + „andere
                 Frage" (250×79, 20 px rechts heraus) -->
            <div class="game2-question-row">
                <p class="game2-question">{{ l2ActiveQuestion.question }}</p>
                <button
                    type="button"
                    class="game2-question-cycle"
                    @click="cycleL2Question"
                >
                    andere Frage
                </button>
            </div>

            <div class="game2-model-grid">
                <div v-for="(slot, index) in l2Slots" :key="index" class="game2-model-slot">
                    <span class="game2-model-label">Modell {{ index + 1 }}</span>
                    <div
                        class="game2-select"
                        :class="{ open: l2OpenSlot === index, 'drop-up': index >= 2 }"
                    >
                        <button
                            type="button"
                            class="game2-select-control"
                            :aria-expanded="l2OpenSlot === index"
                            aria-label="Sprachmodell wählen"
                            @click="toggleSlot(index)"
                        >
                            <span class="game2-select-name">{{ slot.model.name }}</span>
                            <span class="game2-select-cutoff">Cutoff {{ cutoffShort(slot.model) }}</span>
                            <svg class="game2-select-chevron" viewBox="0 0 22 11" aria-hidden="true">
                                <path d="M2 1.5 L11 8.5 L20 1.5" />
                            </svg>
                        </button>

                        <ul v-if="l2OpenSlot === index" class="game2-select-list">
                            <li v-for="model in game2Data.models" :key="model.id">
                                <button
                                    type="button"
                                    class="game2-option"
                                    :class="{
                                        selected: model.id === slot.modelId,
                                        taken: isModelTaken(l2SelectedModelIds, model.id, index),
                                    }"
                                    :disabled="isModelTaken(l2SelectedModelIds, model.id, index)"
                                    @click="chooseModel(index, model.id)"
                                >
                                    <span class="game2-option-name">{{ model.name }}</span>
                                    <span class="game2-option-cutoff">Cutoff {{ cutoffShort(model) }}</span>
                                    <span
                                        v-if="model.id === slot.modelId"
                                        class="game2-option-check"
                                        aria-hidden="true"
                                    >✓</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <BaseButton class="game2-send-cta" variant="primary" size="md" @click="showL2Reveal">
                Überprüfen
            </BaseButton>

            <!-- KI-Hilfe (Mock: Outline-Button unten rechts an y 942): öffnet
                 den Tipp der aktuellen Frage -->
            <div class="game2-tip-row">
                <TipToggle :open="l2TipOpen" @click="toggleTip" />
                <TipBox
                    v-if="l2TipOpen"
                    class="game2-tip-pop"
                    :text="l2ActiveQuestion.tip?.text ?? ''"
                />
            </div>
        </div>

        <!-- ══ Level 2 – Auflösung ══ -->
        <div v-else-if="view === 'l2-reveal' && l2PickQuestion" class="game-screen game2-l2reveal">
            <div class="game2-header-row">
                <div class="game-progress">
                    Auflösung: {{ l2PickQuestion.icon }} {{ l2PickQuestion.question }}
                </div>
                <BackButton label="Zur Frage" @click="showL2" />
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

            <div v-if="l2TipReveal" class="game2-tip-reveal">
                <strong>Der KI-Tipp irrte sich</strong>
                <p>„{{ l2TipReveal.text }}“ — {{ l2TipReveal.reveal }}</p>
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
                    Abschließen
                </BaseButton>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game2-root {
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
       Layout/Gerüst (zoom, Höhe, Abstände) kommt aus .game-root. */
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* h2-Look für Spielinhalte — der Startscreen-Titel kommt als
   ui/StartTitle mit eigenen cqh-Werten und ist ausgenommen. */
.game2-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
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

/* Titel, Aufgabenkasten und Start-CTA: ui/StartTitle, ui/TaskBox,
   ui/StartButton. Das Mock wich minimal ab (Titel top 6,25 %,
   CTA top 86,852 %) — seit 11/2026 bewusst auf die Kanon-Positionen
   7,037 %/87,222 % normiert (Einheitlichkeit über alle Games). */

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

/* KI-Tipp-Klarstellung in der Auflösung: erscheint nur, wenn der Tipp
   zur Frage geöffnet war und bewusst falsch war („Vertrauen in KI“ —
   sicher klingende KI-Antworten sind nicht geprüft). */
.game2-tip-reveal {
    margin: 10px auto 0;
    max-width: 780px;
    padding: 9px 14px;
    background: var(--pp-cream);
    border: 1.5px solid var(--pp-pill);
    border-radius: 14px;
    font-size: 13px;
    line-height: 1.55;
    color: #4a382e;
    text-align: left;
}

.game2-tip-reveal strong {
    color: var(--pp-accent);
}

.game2-tip-reveal p {
    margin: 3px 0 0;
}

/* ── Level 2 ──────────────────────────────────────────────── */
/* 1:1-Bühne nach Mock figcraft://node/6311 (1920×1080): Positionen
   sind Prozentwerte des Frames, Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Palette aus dem
   Mock: #ffffff (Bühne + Felder ohne Rand), #332c29 (Lora-Text),
   #ffd8c8 (Frage-Feld-Füllung — im Mock ausgeschaltet, erscheint
   als schlichter Text), #e56837 (Orange) — das Orange ist seit
   11/2026 als --pp-accent #e0673c vereinheitlicht (Nutzer-
   Entscheidung, absichtlich dunkler als im Mock). */

/* Bühne wie Game 3 (.game3-play), oben durch den game-root-Zoom
   (1.12) begrenzt, damit nichts scrollt. */
.game2-l2 {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1080;
    max-height: calc(calc(100vh - 28px) / 1.12);
    max-width: calc(calc(calc(100vh - 28px) / 1.12) * 1.77778);
    margin: 0 auto;
    container-type: size;
    text-align: center;
}

/* „← zur Intro“ (Mock: schlichter oranger Text an 196/208) */
.game2-back {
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
    letter-spacing: -0.01em;
    color: var(--pp-accent);
    cursor: pointer;
}

/* Headline (Mock „Satz": 30 px Bold, Zeile 135 %, ls −1,1 px,
   zentriert im Rahmen ab y 74 — Kanon-Position wie Game 3) */
.game2-headline {
    position: absolute;
    top: 7.037cqh; /* 76/10,8 */
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.778cqh; /* 30/10,8 */
    line-height: 1.35; /* Mock-Zeile 135 % */
    letter-spacing: -0.102cqh; /* Mock −1,1 px */
    color: var(--pp-accent);
}

/* Frage (Mock „Auswahlfeld" 560×88 an x 680/y 257, horizontal
   zentriert; die #ffd8c8-Füllung ist im Mock ausgeschaltet — der
   Text steht frei). „andere Frage" (Mock-Instance 250×79) hängt
   20 px rechts heraus, beide auf Feld-Mitte zentriert. */
.game2-question-row {
    position: absolute;
    top: 23.796cqh; /* 257/10,8 */
    left: 50%;
    transform: translateX(-50%);
    width: 51.852cqh; /* 560/10,8 */
    height: 8.148cqh; /* 88/10,8 */
    display: flex;
    align-items: center;
    justify-content: center;
}

.game2-question {
    margin: 0;
    max-width: 100%;
    font-weight: 600; /* Lora Semi Bold */
    font-size: 2.963cqh; /* 32/10,8 */
    line-height: 3.889cqh; /* 42/10,8 */
    color: #332c29;
}

.game2-question-cycle {
    position: absolute;
    left: calc(100% + 1.852cqh); /* Mock: 20 px Lücke */
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    height: 7.315cqh; /* 79/10,8 */
    padding: 0 3.981cqh; /* (250−164)/2 = 43/10,8 */
    border: 0.278cqh solid var(--pp-accent); /* 3 px, Mock sw 3 */
    border-radius: 999px;
    background: #ffffff;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.593cqh; /* 28/10,8 */
    white-space: nowrap;
    color: var(--pp-accent);
    cursor: pointer;
}

.game2-question-cycle:hover {
    background: #fff3ec;
}

/* KI-Hilfe-Bubble (ui/TipToggle + ui/TipBox): klappt wie in Game 3
   nach oben auf — die offene Position hängt am .game2-tip-row unten
   rechts (Kanon-Platz y 942). */
.game2-tip-pop {
    position: absolute;
    bottom: calc(100% + 0.9cqh);
    right: 0;
    z-index: 40;
    width: 51.85cqh; /* 560/10,8 */
}

/* 2×2-Raster (Mock: Labels „Modell n" an x 338/1031 bzw. y 470/683,
   Felder 560×88 darunter). Block horizontal zentriert (Nutzer) —
   ergibt mit 2×51.852 + 11.481 Lücke exakt die Mock-Position
   (linke Kante 338 px, rechte 1582 → beidseitig 338 px Rand). */
.game2-model-grid {
    position: absolute;
    top: 43.519cqh; /* 470/10,8 */
    left: 50%;
    transform: translateX(-50%);
    display: grid;
    grid-template-columns: repeat(2, 51.852cqh); /* 560/10,8 */
    column-gap: 11.481cqh; /* (1022−898)/10,8 */
    row-gap: 6.759cqh; /* (213−140)/10,8 */
    text-align: left;
}

/* Label (Mock „LERNBEREICH": Lora Semi Bold 24 px, dunkel — nicht
   mehr orange Cabinet wie im alten Stand) */
.game2-model-label {
    display: block;
    margin-bottom: 2.593cqh; /* 28/10,8 (Label-Unterkante → Feld) */
    font-size: 2.222cqh; /* 24/10,8 */
    font-weight: 600; /* Lora Semi Bold */
    line-height: 1;
    color: #332c29;
}

/* ── Modell-Dropdown: weißes „Auswahlfeld" mit hellem Orangerand
   (Mock: strokes #F69775, Radius 28 — die Umrandung ist im Mock
   sichtbar, das Gewicht-Feld fehlt im Export; 2 px Mock-äquivalent
   halten sie auf jeder Bühnengröße sichtbar). Die offene Liste folgt
   dem Komponenten-Mock images/game2/Dropdown.png (gewähltes Item
   var(--pp-pill-selected) + oranes ✓, schlichte übrige Items in der
   selben Lora-Typo wie das Control). ── */
.game2-select {
    position: relative;
}

.game2-select-control {
    display: flex;
    align-items: center;
    width: 100%;
    height: 8.148cqh; /* 88/10,8 */
    padding: 0 3.333cqh 0 2.593cqh; /* links 28, rechts 36 (Chevron) */
    border: 0.185cqh solid #f69775; /* Mock-Rand, 2 px auf 1080 */
    border-radius: 2.593cqh; /* 28/10,8 (Mock corners radii) */
    background: #ffffff;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
}

.game2-select-name {
    flex: 0 0 auto;
    font-size: 2.222cqh; /* 24/10,8 */
    font-weight: 600; /* Lora Semi Bold */
    color: #332c29;
    white-space: nowrap;
}

.game2-select-cutoff {
    flex: 0 1 auto;
    min-width: 0;
    margin-left: 2.778cqh; /* Mock-Lücke ~30 px nach dem Namen */
    font-size: 2.222cqh; /* 24/10,8 */
    font-weight: 500; /* Lora Medium */
    color: #332c29;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* Chevron (Mock-Vektor „Auswahl öffnen": 22×11, orangefarbene
   Kontur 3 px) */
.game2-select-chevron {
    flex: 0 0 auto;
    width: 2.037cqh; /* 22/10,8 */
    height: 1.019cqh; /* 11/10,8 */
    margin-left: auto;
    fill: none;
    stroke: var(--pp-accent);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 0.15s ease;
}

.game2-select.open .game2-select-chevron {
    transform: rotate(180deg);
}

/* Offene Liste: schwebt über dem Raster (weißes Panel + weicher
   Schatten). Reihe 2 (Modell 3/4) öffnet nach oben, damit die Liste
   weder die Bühne unten verlässt noch mit dem Überprüfen-Button
   kollidiert; max-height fängt Font-Varianten ab. */
.game2-select-list {
    position: absolute;
    top: calc(100% + 0.926cqh); /* 10/10,8 */
    left: 0;
    right: 0;
    z-index: 40;
    margin: 0;
    padding: 0.741cqh; /* 8/10,8 */
    list-style: none;
    background: #ffffff;
    border-radius: 1.852cqh; /* 20/10,8 */
    box-shadow: 0 0.926cqh 2.778cqh rgba(74, 56, 46, 0.16);
    max-height: 31.5cqh;
    overflow-y: auto;
}

.game2-select.drop-up .game2-select-list {
    top: auto;
    bottom: calc(100% + 0.926cqh);
}

.game2-option {
    display: flex;
    align-items: center;
    gap: 1.296cqh; /* 14/10,8 */
    width: 100%;
    padding: 0.741cqh 1.667cqh; /* 8/18 — kompakt, damit 7 Optionen
        zwischen Reihe 1 und dem Überprüfen-Button Platz haben */
    border: none;
    border-radius: 1.296cqh; /* 14/10,8 */
    background: transparent;
    font-family: inherit;
    line-height: 1.15;
    text-align: left;
    cursor: pointer;
}

.game2-option:hover:not(.selected):not(.taken) {
    background: var(--pp-cream);
}
.game2-option.selected {
    background: var(--pp-pill-selected);
}

.game2-option.taken {
    cursor: default;
}

.game2-option-name {
    flex: 0 0 auto;
    font-size: 2.222cqh; /* 24/10,8 — wie im Control (Lora) */
    font-weight: 600; /* Lora Semi Bold */
    color: #332c29;
    white-space: nowrap;
}

.game2-option-cutoff {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 2.222cqh; /* 24/10,8 — wie im Control */
    font-weight: 500; /* Lora Medium */
    color: #332c29;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.game2-option.taken .game2-option-name {
    color: #c8c8c8;
}

.game2-option.taken .game2-option-cutoff {
    color: #ddd4cf;
}

.game2-option-check {
    flex: 0 0 auto;
    margin-left: auto;
    font-size: 2.407cqh; /* 26/10,8 */
    font-weight: 700;
    color: var(--pp-accent);
}

/* Überprüfen: Mock-Instance „Weiter-Schaltfläche" 224×79, gefüllt,
   unten mittig an y 942 (Kanon-Platz wie Game 3/8/9). Die untere
   Dropdown-Reihe öffnet nach oben, daher kollidiert keine Liste mit
   dem Button. */
.game2-send-cta {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    left: 0;
    right: 0;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    height: 7.315cqh; /* 79/10,8 */
    padding: 0 3.704cqh; /* 40/10,8 → „Überprüfen" = Mock-224 px */
    border-radius: 999px;
    font-size: 2.593cqh; /* 28/10,8 */
}

/* KI-Hilfe (ui/TipToggle, Mock: Outline-Button 173×79 unten rechts an
   y 942) + Bubble, die nach oben aufklappt — Kanon-Platz wie Game 3. */
.game2-tip-row {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    right: 5cqh; /* (1920−1866)/10,8 */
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
    border: 2px solid var(--pp-green);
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
    border: 2px solid var(--pp-green);
    border-radius: 14px;
    background: #f4f7ef;
    text-align: left;
}

.kc-truth-label {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--pp-green);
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
