<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import Game1StartArt from "./Game1StartArt.vue"
import { game1Data } from "@/data/games/game1"

const emit = defineEmits(["completed"])

const view = ref("intro")
const currentRound = ref(0)
const currentStep = ref(0)
const revealed = ref(false)
const chosen = ref(null)
const newTokenKey = ref(null)
const roundPicks = ref([])
const targetHits = ref(0)

const letters = ["A", "B", "C", "D", "E"]

const currentRoundData = computed(() => game1Data.rounds[currentRound.value] ?? game1Data.rounds[0])
const currentStepData = computed(() => currentRoundData.value.steps[currentStep.value])
const maxP = computed(() => Math.max(...currentStepData.value.options.map((option) => option.p)))
const totalSteps = computed(() =>
    game1Data.rounds.reduce((sum, round) => sum + round.steps.length, 0),
)
const currentPicks = computed(() => roundPicks.value[currentRound.value] || [])
const isLastRound = computed(() => currentRound.value === game1Data.rounds.length - 1)

function buildAnswer(round, picks) {
    let text = round.seed
    picks.forEach((pick) => {
        const word = pick.option.word.trim()
        text += (/^[.,!?]/.test(word) ? "" : " ") + word
    })
    if (!/[.!?]$/.test(text)) text += "."
    return text
}

const summaryAnswer = computed(() => buildAnswer(currentRoundData.value, currentPicks.value))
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
    currentRound.value = 0
    targetHits.value = 0
    roundPicks.value = []
    newTokenKey.value = null
    startRound()
}

function startRound() {
    currentStep.value = 0
    revealed.value = false
    chosen.value = null
    newTokenKey.value = null
    roundPicks.value[currentRound.value] = []
    view.value = "step"
}

function nextRound() {
    currentRound.value++
    startRound()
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

    if (option.target) {
        targetHits.value++
    }
}

function nextStep() {
    revealed.value = false
    chosen.value = null
    newTokenKey.value = null
    currentStep.value++

    if (currentStep.value < currentRoundData.value.steps.length) {
        view.value = "step"
    } else {
        view.value = "summary"
    }
}

function continueFromSummary() {
    if (isLastRound.value) {
        view.value = "final"
    } else {
        nextRound()
    }
}

function roundMatches(roundIndex) {
    const picks = roundPicks.value[roundIndex] || []
    return picks.length > 0 && picks.every((pick) => pick.isTarget)
}
</script>

<template>
    <div class="game1-root mini-game-box game-root">
        <!-- ══ Startscreen (Figma 31:83) ══ -->
        <div v-if="view === 'intro'" class="game1-overview">
            <h2 class="game1-title">{{ game1Data.title }}</h2>

            <Game1StartArt class="game1-art" />

            <div class="game1-task-box">
                <div class="game1-task-inner">
                    <span class="game1-task-label">{{ game1Data.task.label }}</span>
                    <p class="game1-task-text">{{ game1Data.task.text }}</p>
                </div>
            </div>

            <BaseButton class="game1-cta" variant="primary" size="md" @click="startRounds">
                Los geht’s
            </BaseButton>
        </div>

        <div v-else-if="view === 'step'" class="game-screen game1-step">
            <div class="token-prompt-card">
                <div class="token-prompt-label">Zielsatz – bastle ihn nach</div>
                <p class="token-prompt-text">{{ currentRoundData.icon }} {{ currentRoundData.target }}</p>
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
                    ⚡ Sehr unwahrscheinliche Wahl – seltene Tokens lenken die Antwort in
                    unerwartete Richtungen.
                </div>

                <BaseButton class="game1-cta" variant="primary" size="md" @click="nextStep">Weiter</BaseButton>
            </template>
        </div>

        <div v-else-if="view === 'summary'" class="game-screen game1-round-summary">
            <div class="game-icon">{{ currentRoundData.icon }}</div>
            <h2>Runde {{ currentRound + 1 }} geschafft</h2>

            <p class="token-summary-answer">„{{ summaryAnswer }}“</p>

            <div class="token-summary-list">
                <div
                    v-for="(pick, pickIndex) in currentPicks"
                    :key="pickIndex"
                    class="token-summary-row"
                    :class="{ 'off-top': !pick.isTarget }"
                >
                    <span class="token-summary-step">{{ pickIndex + 1 }}</span>
                    <span class="token-summary-word">
                        {{ pick.option.word.trim() }}
                        <span v-if="!pick.isTarget" class="token-summary-alt">
                            Ziel-Token wäre gewesen: „{{ pick.targetWord }}"
                        </span>
                    </span>
                    <span class="token-summary-p">{{ pick.option.p }} %</span>
                </div>
            </div>

            <div class="token-learn-box">
                <strong>💡 Merke dir</strong>
                {{ currentRoundData.takeaway }}
            </div>

            <BaseButton class="game1-cta" variant="primary" size="md" @click="continueFromSummary">
                {{ isLastRound ? "Zum Ergebnis" : "Nächste Runde" }}
            </BaseButton>
        </div>

        <div v-else class="game-screen game1-final">
            <div class="game-icon">✅</div>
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
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

.game1-root h2 {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #e56837;
    font-weight: 700;
    letter-spacing: -0.3px;
}

/* ── Startscreen (Figma 31:83) ────────────────────────────── */
/* 1:1-Bühne wie bei Game 2/3/4: Alle Positionen sind Prozentwerte des
   Figma-Frames (1920×1080), Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Die Bühne füllt das
   Panel-Höhenbudget, ohne zu scrollen (Begrenzung 1920:1502 wie
   bei Game 2). */
.game1-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 32px) / 1.12);
    container-type: size;
    text-align: center;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert (31:87) */
.game1-overview .game1-title {
    position: absolute;
    top: 7.037%; /* 76/1080 */
    left: 0;
    right: 0;
    margin: 0;
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.1cqh; /* -1,08/10,8 */
}

/* Illustration (image 267): 725×301, top 253/1080, Mittelpunkt
   86,5 Frame-px rechts der Frame-Mitte (31:91) */
.game1-overview .game1-art {
    position: absolute;
    top: 23.426%; /* 253/1080 */
    left: calc(50% + 8.009cqh); /* +86,5/10,8 */
    transform: translateX(-50%);
    width: 67.13cqh; /* 725/10,8 */
    height: 27.87cqh; /* 301/10,8 */
}

/* Aufgabe-Box („Zielsatz“): 1243×254, Creme, Radius 32 (31:89) */
.game1-overview .game1-task-box {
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
.game1-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Aufgabe“ + Fließtext: Lora, einheitliche 42-px-Zeilenhöhe;
   Text hier 26 px (Figma 31:90) mit Absatzumbruch per \n */
.game1-overview .game1-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game1-overview .game1-task-text {
    margin: 0;
    font-size: 2.407cqh; /* 26/10,8 */
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
    white-space: pre-line;
}

/* CTA „Los geht’s“: Orange-Pill, Text 28 Extrabold (31:85) */
.game1-overview .game1-cta {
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
    background: #4f7f45;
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
    color: #222;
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
    color: #222;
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
    border-color: #4f7f45;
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

.token-summary-answer {
    max-width: 720px;
    margin: 0 auto;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.5;
}

.token-summary-list {
    max-width: 720px;
    margin: 12px auto;
    text-align: left;
}

.token-summary-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 6px;
    padding: 7px 12px;
    border: 1px solid #e6e6e6;
    border-radius: 10px;
    background: #fff;
}

.token-summary-step {
    width: 22px;
    color: #999;
    font-weight: 700;
}

.token-summary-word {
    flex: 1;
    font-size: 15px;
    font-weight: 600;
}

.token-summary-alt {
    display: block;
    margin-top: 4px;
    color: #8a6d1f;
    font-size: 12.5px;
    font-weight: 400;
}

.token-summary-p {
    color: #4f7f45;
    font-weight: 700;
}

.token-summary-row.off-top .token-summary-p {
    color: #b3701f;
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
    color: #222;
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
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif);
    font-weight: 500;
    color: #e0673c;
    font-size: 26px;
    letter-spacing: -0.3px;
}

.game-screen p {
    font-family: var(--pp-body-font, Lora, Georgia, "Times New Roman", serif);
}

.game-icon {
    font-size: 36px;
}

/* CTA-Button (BaseButton variant="primary"): Abstand wie beim alten .game-button */
.game1-cta {
    margin-top: 16px;
}

.game1-intro-text {
    color: #5c4a40;
}

.token-prompt-card {
    background: #fff5ef;
    border: 1px solid #ffe2d4;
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
    border-color: #ffd8c9;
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
    background: #ffe3d4;
    color: #c4552e;
}

.token-cursor {
    background: #e0673c;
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
    color: #e0673c;
}

.token-prob {
    color: #4a382e;
}

.token-prob-fill {
    background: #e0673c;
}

.token-word {
    color: #4a382e;
}

.token-option.selected {
    border-color: #e0673c;
    background: #fff3ec;
}

.token-option.selected .token-word {
    color: #b3552e;
}

.token-option.top:not(.selected) {
    box-shadow: inset 0 0 0 2px #ffd8c9;
}

.token-rare-hint {
    background: #fff4e2;
    color: #a5761c;
}

.token-learn-box {
    border-color: #ffd8c9;
    background: #fff6f0;
    color: #7a4a33;
}

.token-summary-answer {
    color: #4a382e;
}

.token-summary-row {
    border-color: #f3ded3;
}

.token-summary-p {
    color: #e0673c;
}

.token-summary-alt {
    color: #a5761c;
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
