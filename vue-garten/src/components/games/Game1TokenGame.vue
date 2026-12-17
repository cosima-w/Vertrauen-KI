<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import FeedbackToast from "@/components/ui/FeedbackToast.vue"
import Game1StartScreen from "./Game1StartScreen.vue"
import { game1Data } from "@/data/games/game1"

const props = defineProps({ skipIntro: Boolean })
const emit = defineEmits(["completed"])

const view = ref("intro")
const currentRound = ref(0)
const currentStep = ref(0)
const revealed = ref(false)
const chosen = ref(null)
const newTokenKey = ref(null)
const roundPicks = ref([])

// Level-Navigation (Kanon Game 5/8/9): Freischaltungen gelten nur
// innerhalb der Sitzung, Start bei Level 1.
const unlocked = ref(1)

// Runden-Ende: Kanon Game 9 — die Bühne hält an, der Weiter-Button
// wird durch „Nächstes Level“ ersetzt und der Rückmelde-Toast
// (ui/FeedbackToast) steht darüber, bis der Button weiterklickt.
const roundDone = ref(false)
const toast = ref(null)

function showRoundToast(roundIndex) {
    const picks = roundPicks.value[roundIndex] || []
    const hits = picks.filter((pick) => pick.isTarget).length
    const perfect = picks.length > 0 && hits === picks.length
    toast.value = {
        kind: perfect ? "ok" : "miss",
        text: `Runde ${roundIndex + 1}: ${hits} von ${picks.length} Tokens am Zielsatz`,
    }
}

function clearRoundFeedback() {
    toast.value = null
    roundDone.value = false
}

const letters = ["A", "B", "C", "D", "E"]

const currentRoundData = computed(() => game1Data.rounds[currentRound.value] ?? game1Data.rounds[0])
const currentStepData = computed(() => currentRoundData.value.steps[currentStep.value])
const maxP = computed(() => Math.max(...currentStepData.value.options.map((option) => option.p)))
const totalSteps = computed(() =>
    game1Data.rounds.reduce((sum, round) => sum + round.steps.length, 0),
)
const currentPicks = computed(() => roundPicks.value[currentRound.value] || [])
const isLastRound = computed(() => currentRound.value === game1Data.rounds.length - 1)

// Gesamt-Treffer immer aus den Runden-Picks abgeleitet — so stimmen
// die Stats auch, wenn man per Level-Chip eine Runde wiederholt
const targetHits = computed(() =>
    roundPicks.value.reduce(
        (sum, picks) => sum + (picks || []).filter((pick) => pick.isTarget).length,
        0,
    ),
)

// Panorama-Modus: Der Startscreen hängt außerhalb im Panorama
// (Game1Panorama) – mit skipIntro startet die Komponente direkt in Runde 1.
if (props.skipIntro) {
    startRounds()
}

function buildAnswer(round, picks) {
    let text = round.seed
    picks.forEach((pick) => {
        const word = pick.option.word.trim()
        text += (/^[.,!?]/.test(word) ? "" : " ") + word
    })
    if (!/[.!?]$/.test(text)) text += "."
    return text
}

const finalQuote = computed(() => {
    if (targetHits.value >= Math.ceil(totalSteps.value * 0.7)) {
        return "Du bist eng am Zielsatz entlanggehangelt: Fast alle deine Tokens waren Ziel-Tokens – auch dort, wo das wahrscheinlichste Wort nicht das richtige war."
    }
    if (targetHits.value >= Math.ceil(totalSteps.value * 0.4)) {
        return "Ein Mix: Teils hältst du dich an die wahrscheinlichste Fortsetzung, teils weichst du ab – schon kleine Abweichungen lenken den Satz in andere Richtungen."
    }
    return "Du hast oft gegen die Wahrscheinlichkeit gebastelt: Deine Sätze weichen teils deutlich vom Zielsatz ab – jede einzelne Wahl verschiebt die Verteilung der nächsten Token."
})

function startRounds() {
    // Einstieg auf dem höchsten freigeschalteten Level (Kanon Game 8)
    roundPicks.value = []
    newTokenKey.value = null
    enterLevel(unlocked.value - 1)
}

// ── Navigation (Kanon Game 5/8): Level-Chips + „← zur Intro“ ──
function enterLevel(index) {
    if (index < 0 || index >= game1Data.rounds.length) return
    if (index + 1 > unlocked.value) return
    clearRoundFeedback()
    currentRound.value = index
    startRound()
}

function backToIntro() {
    clearRoundFeedback()
    view.value = "intro"
}

function startRound() {
    currentStep.value = 0
    revealed.value = false
    chosen.value = null
    newTokenKey.value = null
    roundDone.value = false
    roundPicks.value[currentRound.value] = []
    view.value = "step"
}

function optionClasses(index) {
    const classes = ["token-option"]
    if (!revealed.value) return classes
    classes.push("revealed")
    const isChosen = index === chosen.value
    classes.push(isChosen ? "selected" : "dimmed")
    if (currentStepData.value.options[index].target) classes.push("top")
    return classes
}

function isNewToken(stepIndex) {
    return currentRound.value + "-" + stepIndex === newTokenKey.value
}

function choose(optionIndex) {
    if (revealed.value) return
    const step = currentStepData.value
    const stepMaxP = maxP.value
    const option = step.options[optionIndex]
    const targetOption = step.options.find((candidate) => candidate.target)

    chosen.value = optionIndex
    revealed.value = true
    newTokenKey.value = currentRound.value + "-" + currentStep.value

    currentPicks.value.push({
        index: optionIndex,
        option,
        isTarget: !!option.target,
        targetWord: targetOption ? targetOption.word.trim() : "",
    })
}

function nextStep() {
    // Letzte Wahl der Runde: hier anhalten (Auflösung bleibt sichtbar),
    // nächste Stufe freischalten (Kanon Game 8), Rückmelde-Toast +
    // „Nächstes Level“ an derselben Stelle
    if (currentStep.value + 1 >= currentRoundData.value.steps.length) {
        roundDone.value = true
        const next = Math.min(game1Data.rounds.length, currentRound.value + 2)
        if (next > unlocked.value) {
            unlocked.value = next
        }
        showRoundToast(currentRound.value)
        return
    }

    revealed.value = false
    chosen.value = null
    newTokenKey.value = null
    currentStep.value += 1
    view.value = "step"
}

function continueRound() {
    if (isLastRound.value) {
        // Letzte Runde fertig — direkt zum Ergebnis
        clearRoundFeedback()
        view.value = "final"
        return
    }
    enterLevel(currentRound.value + 1)
}

function roundMatches(roundIndex) {
    const picks = roundPicks.value[roundIndex] || []
    return picks.length > 0 && picks.every((pick) => pick.isTarget)
}
</script>

<template>
    <div class="game1-root mini-game-box game-root">
        <!-- ══ Startscreen (Figma 31:83, Modal-Pfad); im Panorama-Modus
             zeigt Game1Panorama denselben Startscreen außerhalb ══ -->
        <div v-if="view === 'intro'" class="game1-overview">
            <Game1StartScreen @start="startRounds" />
        </div>

        <div v-else-if="view === 'step'" class="game-screen game1-step">
            <!-- Navigation links (Kanon Game 6): „← zur Intro“ über der
                 vertikalen Level-Spalte — aktuell orange, freigeschaltet
                 terracotta, gesperrt grau; Freischalten per Rundenabschluss -->
            <div class="game1-nav">
                <button type="button" class="game1-back" @click="backToIntro">
                    ← zur Intro
                </button>
                <div class="game1-levels">
                    <button
                        v-for="(round, index) in game1Data.rounds"
                        :key="round.target"
                        type="button"
                        class="game1-level"
                        :class="{ current: index === currentRound, locked: index + 1 > unlocked }"
                        :disabled="index + 1 > unlocked"
                        @click="enterLevel(index)"
                    >
                        Level {{ index + 1 }}
                    </button>
                </div>
            </div>

            <div class="game1-main">
            <div class="token-prompt-card">
                <div class="token-prompt-label">Zielsatz – bastle ihn nach</div>
                <p class="token-prompt-text">{{ currentRoundData.target }}</p>
            </div>

            <div class="token-answer-card">
                <div class="token-prompt-label">Dein Nachbau</div>
                <div class="token-chips">
                    <span class="token-chip token-seed">{{ currentRoundData.seed }}</span>
                    <span
                        v-for="(pick, pickIndex) in currentPicks"
                        :key="pickIndex"
                        class="token-chip"
                        :class="{ 'token-chip-new': isNewToken(pickIndex) }"
                    >
                        {{ pick.option.word.trim() }}
                    </span>
                    <span v-if="!revealed" class="token-cursor"></span>
                </div>
            </div>

            <p class="token-choice-question">
                {{
                    revealed
                        ? "Auflösung – dein gewähltes Token wurde in die Antwort eingesetzt."
                        : "Welches Token setzt du als Nächstes ein?"
                }}
            </p>

            <div class="token-options">
                <button
                    v-for="(option, index) in currentStepData.options"
                    :key="index"
                    type="button"
                    :class="optionClasses(index)"
                    :disabled="revealed"
                    @click="choose(index)"
                >
                    <span class="token-option-head">
                        <span class="token-letter" :class="{ small: revealed }">{{ letters[index] }}</span>
                        <span class="token-prob">{{ option.p }}&nbsp;%</span>
                    </span>
                    <span class="token-prob-bar">
                        <span class="token-prob-fill" :style="{ width: option.p + '%' }"></span>
                    </span>
                    <span class="token-slot">
                        <span v-if="revealed" class="token-word">{{ option.word.trim() }}</span>
                        <span v-else class="token-word token-hidden">Wort verborgen</span>
                    </span>
                </button>
            </div>

            <template v-if="revealed">
                <div v-if="currentStepData.options[chosen].p <= 10" class="token-rare-hint">
                    Sehr unwahrscheinliche Wahl – seltene Tokens lenken die Antwort in
                    unerwartete Richtungen.
                </div>

                <!-- Runde fertig: Rückmelde-Toast über dem Button, der
                     Weiter-Button wird zu „Nächstes Level“ (Kanon Game 9);
                     in der letzten Runde führt er zum Ergebnis -->
                <template v-if="roundDone">
                    <div v-if="toast" class="game1-round-toast">
                        <FeedbackToast :kind="toast.kind" :text="toast.text" />
                    </div>
                    <BaseButton class="game1-cta" variant="primary" size="md" @click="continueRound">
                        {{ isLastRound ? "Zum Ergebnis" : "Nächstes Level" }}
                    </BaseButton>
                </template>
                <BaseButton v-else class="game1-cta" variant="primary" size="md" @click="nextStep">Weiter</BaseButton>
            </template>
            </div>
        </div>

        <div v-else class="game-screen game1-final">
            <h2>Deine Sätze sind gebastelt</h2>

            <div
                v-for="(round, roundIndex) in game1Data.rounds"
                :key="roundIndex"
                class="token-final-answer"
            >
                <div
                    class="token-final-prompt"
                    :class="roundMatches(roundIndex) ? 'match' : 'miss'"
                >
                    {{ roundMatches(roundIndex) ? "✓ Zielsatz getroffen" : "✗ Vom Zielsatz abgewichen" }}
                    · „{{ round.target }}“
                </div>
                <div class="token-final-text">„{{ buildAnswer(round, roundPicks[roundIndex] || []) }}“</div>
            </div>

            <div class="token-final-stats">
                Du hast <strong>{{ targetHits }} von {{ totalSteps }}</strong> Tokens genau
                entlang des Zielsatzes gewählt.
            </div>

            <p class="token-final-quote">{{ finalQuote }}</p>

            <div class="token-learn-box warn">
                <strong>⚠️ Das Wichtigste</strong>
                Eine hohe Wahrscheinlichkeit bedeutet nicht, dass eine Aussage wahr ist.
                Sprachmodelle setzen fortlaufend das plausibelste Token ein – deshalb können
                überzeugend klingende Fehler entstehen (Halluzinationen). Prüfe KI-Antworten
                immer nach, bevor du sie weiterverwendest.
            </div>

            <BaseButton class="game1-cta" variant="primary" size="md" @click="emit('completed')">Abschließen</BaseButton>
        </div>
    </div>
</template>

<style scoped>
.game1-root {
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
       Layout/Gerüst (zoom, Höhe, Abstände) kommt aus .game-root. */
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* ── Navigation links (Kanon Game 6): „← zur Intro“ über der
   vertikalen Level-Spalte, Elemente untereinander. Im Fluss-Layout
   als linke Spalte neben dem Spielinhalt (game1-main bleibt zentriert);
   Game 6 nutzt cqh-Größen — hier das px-Äquivalent im .game-root-Maß. */
.game1-step {
    display: flex;
    align-items: flex-start;
    gap: 20px;
}

.game1-nav {
    flex: 0 0 auto;
    display: flex;
    flex-direction: column;
    align-items: flex-end; /* rechtsbündig aneinander (Nutzer) */
    gap: 28px;
    text-align: right;
}

.game1-back {
    padding: 0;
    border: none;
    background: none;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 14px;
    line-height: 1;
    color: var(--pp-accent);
    cursor: pointer;
}

.game1-levels {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 14px;
    text-align: right;
}

.game1-level {
    padding: 0;
    border: none;
    background: none;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 14px;
    line-height: 1;
    color: #b45a33; /* freigeschaltet — wie Game 6/8 */
    cursor: pointer;
}

.game1-level:hover:not(:disabled) {
    color: var(--pp-accent);
}

.game1-level.current {
    color: var(--pp-accent);
}

.game1-level.locked {
    color: #a6a6a6;
    cursor: not-allowed;
}

.game1-main {
    flex: 1;
    min-width: 0;
}

/* ── Runden-Rückmeldung + „Nächstes Level“ (Kanon Game 9): Der Toast
   steht unten am Content-Ende direkt über dem Button. Game 1 hat
   keine cqh-Bühne (Fluss-Layout) — die Pille läuft daher im
   px-Maßstab des .game-root-Texttokens statt 2,5cqh. */
.game1-round-toast {
    margin: 12px auto 0;
    text-align: center;
}

.game1-round-toast :deep(.feedback-toast) {
    padding: 6px 16px;
    font-size: 14.5px; /* --game-text */
    line-height: 1.35;
}

.game1-root h2 {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 700;
    letter-spacing: -0.3px;
}

/* ── Startscreen (Figma 31:83, Modal-Pfad) ────────────────── */
/* cqh-Bühne wie bei Game 2/3/4: aspect-ratio + max-height passen die
   Bühne ins Modal-Panel, ohne zu scrollen. Inhalt und 1:1-Positionen
   liegen in Game1StartScreen.vue; im Panorama-Modus (expanded) zeigt
   Game1Panorama denselben Startscreen über der Spiel-Bühne und startet
   das Spiel per skipIntro direkt in Runde 1. */
.game1-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 32px) / 1.12);
}

.token-prompt-card {
    padding: 14px 18px;
    border-radius: 16px;
    background: #f4f7ef;
    text-align: left;
}

.token-prompt-label,
.token-answer-label {
    margin-bottom: 6px;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 700;
    opacity: 0.55;
}

.token-prompt-text {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.45;
}

.token-answer-card {
    padding: 12px 16px;
    margin: 10px 0;
    border: 1px solid #e3e3e3;
    border-radius: 16px;
    background: #fff;
    text-align: left;
}

.token-chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
}

.token-chip {
    display: inline-block;
    padding: 5px 10px;
    border: 1px solid #d5e3d2;
    border-radius: 10px;
    background: #eef4ec;
    color: #2f5c39;
    font-size: 14.5px;
    font-weight: 600;
    line-height: 1.3;
}

.token-chip.token-seed {
    border-color: #ddd;
    background: #f1f1f1;
    color: #666;
    font-weight: 500;
}

.token-chip.token-chip-new {
    background: #d9eedd;
    animation: token-pop 0.5s cubic-bezier(0.22, 1.2, 0.36, 1);
}

@keyframes token-pop {
    from {
        opacity: 0;
        transform: translateY(10px) scale(0.8);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.token-cursor {
    display: inline-block;
    width: 10px;
    height: 22px;
    border-radius: 3px;
    background: var(--pp-green);
    animation: token-blink 1s steps(2) infinite;
}

@keyframes token-blink {
    0%,
    49% {
        opacity: 1;
    }
    50%,
    100% {
        opacity: 0.15;
    }
}

.token-choice-question {
    margin: 10px 0 8px;
    font-size: 15.5px;
    font-weight: 600;
}

.token-options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    text-align: left;
}

.token-option {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 12px;
    border: 1px solid #d8d8d8;
    border-radius: 14px;
    background: #fff;
    cursor: pointer;
    font: inherit;
    text-align: left;
    transition:
        transform 0.15s ease,
        box-shadow 0.15s ease;
}

.token-option:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

.token-option:disabled {
    cursor: default;
}

.token-option-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}

.token-letter {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #f0f0f0;
    color: #444;
    font-size: 14px;
    font-weight: 700;
}

.token-letter.small {
    width: 24px;
    height: 24px;
    font-size: 12px;
}

.token-prob {
    color: var(--pp-ink);
    font-size: 16px;
    font-weight: 700;
}

.token-prob-bar {
    display: block;
    height: 6px;
    border-radius: 6px;
    background: #ececec;
    overflow: hidden;
}

.token-prob-fill {
    display: block;
    height: 100%;
    border-radius: 6px;
    background: #7aa871;
}

.token-slot {
    min-height: 24px;
    font-size: 15px;
    color: #333;
}

.token-word {
    color: var(--pp-ink);
    font-size: 15.5px;
    font-weight: 600;
    line-height: 1.4;
}

.token-word.token-hidden {
    color: #b5b5b5;
    font-size: 13px;
    font-weight: 400;
    font-style: italic;
}

.token-option.selected {
    border-color: var(--pp-green);
    background: #e0f0e3;
}

.token-option.selected .token-word {
    color: #2f5c39;
    font-weight: 700;
}

.token-option.top:not(.selected) {
    box-shadow: inset 0 0 0 2px #c9d8c5;
}

.token-option.dimmed {
    opacity: 0.55;
}

.token-rare-hint {
    max-width: 760px;
    margin: 10px auto 0;
    padding: 8px 12px;
    border-radius: 10px;
    background: #fdf3e3;
    color: #8a6d1f;
    font-size: 13px;
}

.token-final-answer {
    max-width: 760px;
    margin: 10px auto;
    padding: 12px 16px;
    border: 1px solid #e3e3e3;
    border-radius: 14px;
    background: #fff;
    text-align: left;
}

.token-final-prompt {
    margin-bottom: 6px;
    color: #999;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.token-final-prompt.match {
    color: #2e7d32;
}

.token-final-prompt.miss {
    color: #c0392b;
}

.token-final-text {
    color: var(--pp-ink);
    font-size: 15.5px;
    font-weight: 600;
    line-height: 1.5;
}

.token-final-stats {
    margin: 12px 0 6px;
    font-size: 16px;
}

.token-final-quote {
    max-width: 720px;
    margin: 10px auto;
    color: #555;
    font-size: 14px;
}

@media (max-width: 700px) {
    .token-options {
        grid-template-columns: 1fr;
    }
}

/* ── Figma-Design-Overrides (Palette & Typo aus „Desktop - 54", Node 1:24) ──
   Fonts: Cabinet Grotesk (Headings) + Lora (Body) via CSS-Variablen des
   Panoramas; außerhalb (Storybook) greifen die Fallbacks.
   game-shared.css bleibt unberührt — Spiele 2-7 behalten ihr Aussehen. */

.game-screen h2 {
    font-family: var(--pp-heading-font);
    font-weight: 500;
    color: var(--pp-accent);
    font-size: 26px;
    letter-spacing: -0.3px;
}

.game-screen p {
    font-family: var(--pp-body-font);
}

/* CTA-Button (BaseButton variant="primary"): Abstand wie beim alten .game-button */
.game1-cta {
    margin-top: 16px;
}

.game1-intro-text {
    color: #5c4a40;
}

.token-prompt-card {
    background: var(--pp-cream);
    border: 1px solid var(--pp-pill-selected);
}

.token-prompt-text {
    color: #4a382e;
}

.token-prompt-label {
    color: #c4552e;
    opacity: 1;
}

.token-answer-card {
    border-color: #f3ded3;
    background: #fff;
}

.token-chip {
    border-color: var(--pp-pill);
    background: #ffefe8;
    color: #b3552e;
}

.token-chip.token-seed {
    border-color: #e9ddd5;
    background: #f7f1ec;
    color: #8a7568;
}

.token-chip.token-chip-new {
    border-color: #ffc4ab;
    background: var(--pp-pill-selected);
    color: #c4552e;
}

.token-cursor {
    background: var(--pp-accent);
}

.token-choice-question {
    color: #5c4a40;
}

.token-option {
    border-color: #f3ded3;
    background: #fff;
}

.token-letter {
    background: #fff1ea;
    color: var(--pp-accent);
}

.token-prob {
    color: #4a382e;
}

.token-prob-fill {
    background: var(--pp-accent);
}

.token-word {
    color: #4a382e;
}

.token-option.selected {
    border-color: var(--pp-accent);
    background: #fff3ec;
}

.token-option.selected .token-word {
    color: #b3552e;
}

.token-option.top:not(.selected) {
    box-shadow: inset 0 0 0 2px var(--pp-pill);
}

.token-rare-hint {
    background: #fff4e2;
    color: #a5761c;
}

.token-learn-box {
    border-color: var(--pp-pill);
    background: #fff6f0;
    color: #7a4a33;
}

.token-final-answer {
    border-color: #f3ded3;
}

.token-final-text {
    color: #4a382e;
}

.token-final-quote {
    color: #8a7568;
}
</style>
