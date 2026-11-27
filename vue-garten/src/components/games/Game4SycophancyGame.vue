<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import Game4StartArt from "./Game4StartArt.vue"
import { game4Data } from "@/data/games/game4"

// Mini-Game 4 „Sycophancy": Pro Situation konsultiert der Spieler die KI und
// wählt einen von zwei Prompts (Leading vs. Neutral). Je nach Wahl zeigt die
// Auflösung die Konsequenz – mit Hintergrund-Illustration (aktuell Emoji-
// Platzhalter, echte Illustrationen folgen in E4). Situationen, die in den
// Daten als `placeholder` markiert sind (Story noch offen), werden
// übersprungen und erscheinen automatisch, sobald sie Inhalt haben.

const emit = defineEmits(["completed"])

const view = ref("intro")
const situationIndex = ref(0)
const consulted = ref(false)
const chosenPrompt = ref(null)
const picks = ref([]) // { title, icon, promptId, tag, tone } je Situation

const playableSituations = computed(() =>
    game4Data.situations.filter((situation) => !situation.placeholder),
)
const currentSituation = computed(
    () => playableSituations.value[situationIndex.value] ?? playableSituations.value[0],
)
const isLastSituation = computed(
    () => situationIndex.value === playableSituations.value.length - 1,
)
const resolution = computed(() =>
    chosenPrompt.value ? currentSituation.value.resolve[chosenPrompt.value] : null,
)
const chosenPromptText = computed(() =>
    chosenPrompt.value === "A"
        ? currentSituation.value.promptA
        : currentSituation.value.promptB,
)

function startGame() {
    situationIndex.value = 0
    picks.value = []
    enterSituation()
}

function enterSituation() {
    consulted.value = false
    chosenPrompt.value = null
    view.value = "situation"
}

function pick(promptId) {
    if (chosenPrompt.value) return
    chosenPrompt.value = promptId
    picks.value.push({
        title: currentSituation.value.title,
        icon: currentSituation.value.icon,
        promptId,
        tag: currentSituation.value.resolve[promptId].tag,
        tone: currentSituation.value.resolve[promptId].tone,
    })
}

function nextSituation() {
    if (isLastSituation.value) {
        view.value = "debrief"
    } else {
        situationIndex.value += 1
        enterSituation()
    }
}

function restart() {
    startGame()
}

function finish() {
    emit("completed")
}
</script>

<template>
    <div class="game4-root mini-game-box game-root">
        <!-- ══ Startscreen (Figma 27:57) ══ -->
        <div v-if="view === 'intro'" class="game4-overview">
            <h2 class="game4-title">{{ game4Data.title }}</h2>

            <Game4StartArt class="game4-art" />

            <div class="game4-task-box">
                <div class="game4-task-inner">
                    <span class="game4-task-label">{{ game4Data.task.label }}</span>
                    <p class="game4-task-text">{{ game4Data.task.text }}</p>
                </div>
            </div>

            <BaseButton class="game4-cta" variant="primary" size="md" @click="startGame">
                Los geht’s
            </BaseButton>
        </div>

        <!-- Situation: Text → „KI konsultieren" → Prompt-Wahl → Auflösung -->
        <div v-else-if="view === 'situation'" class="game-screen game4-situation">
            <div class="game-icon">{{ currentSituation.icon }}</div>
            <h2>{{ currentSituation.title }}</h2>

            <div v-if="!chosenPrompt" class="syc-situation">
                <strong>Situation:</strong> {{ currentSituation.situation }}
            </div>

            <template v-if="!consulted">
                <BaseButton class="game4-cta" variant="primary" size="md" @click="consulted = true">
                    KI konsultieren
                </BaseButton>
            </template>

            <template v-else-if="!chosenPrompt">
                <p class="syc-task-hint">Du schickst der KI einen Prompt. Welchen?</p>
                <div class="syc-prompt-grid">
                    <button type="button" class="syc-prompt-card" @click="pick('A')">
                        <span class="syc-prompt-label">Prompt A</span>
                        <span class="syc-prompt-text">„{{ currentSituation.promptA }}“</span>
                    </button>
                    <button type="button" class="syc-prompt-card" @click="pick('B')">
                        <span class="syc-prompt-label">Prompt B</span>
                        <span class="syc-prompt-text">„{{ currentSituation.promptB }}“</span>
                    </button>
                </div>
            </template>

            <template v-else>
                <div class="syc-resolve-stage">
                    <img
                        v-if="resolution.image"
                        class="syc-resolve-image"
                        :src="resolution.image"
                        alt=""
                    />
                    <div v-else class="syc-resolve-illu" aria-hidden="true">
                        {{ resolution.illustration }}
                    </div>
                    <div class="syc-resolve-card" :class="resolution.tone">
                        <span class="syc-resolve-tag">{{ resolution.tag }}</span>
                        <p class="syc-resolve-prompt">Dein Prompt: „{{ chosenPromptText }}“</p>
                        <p class="syc-resolve-text">{{ resolution.text }}</p>
                    </div>
                </div>
                <BaseButton class="game4-cta" variant="primary" size="md" @click="nextSituation">
                    {{ isLastSituation ? "Zum Ergebnis" : "Nächste Situation" }}
                </BaseButton>
            </template>
        </div>

        <!-- Debrief -->
        <div v-else class="game-screen game4-debrief">
            <div class="game-icon">🧭</div>
            <h2>{{ game4Data.debrief.title }}</h2>

            <div class="syc-recap">
                <div
                    v-for="(pickRow, index) in picks"
                    :key="index"
                    class="syc-recap-row"
                    :class="pickRow.tone"
                >
                    <span class="syc-recap-icon">{{ pickRow.icon }}</span>
                    <span class="syc-recap-title">{{ pickRow.title }}</span>
                    <span class="syc-recap-outcome">
                        Prompt {{ pickRow.promptId }} → {{ pickRow.tag }}
                    </span>
                </div>
            </div>

            <div class="syc-summary">
                <strong>⚠️ Das Wichtigste</strong>
                {{ game4Data.debrief.text }}
            </div>

            <div class="syc-actions">
                <BaseButton variant="pill" size="md" @click="restart">Nochmal spielen</BaseButton>
                <BaseButton variant="primary" size="md" @click="finish">Abschließen ✅</BaseButton>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game4-root {
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
       Layout/Gerüst (zoom, Höhe, Abstände) kommt aus .game-root. */
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

.game4-root h2 {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #e56837;
    font-weight: 700;
    letter-spacing: -0.3px;
}

/* ── Startscreen (Figma 27:57) ────────────────────────────── */
/* 1:1-Bühne wie bei Game 2: Alle Positionen sind Prozentwerte des
   Figma-Frames (1920×1080), Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Die Bühne füllt das
   Panel-Höhenbudget, ohne zu scrollen (Begrenzung 1920:1502 wie
   bei Game 2). */
.game4-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 32px) / 1.12);
    container-type: size;
    text-align: center;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert (27:61) */
.game4-overview .game4-title {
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

/* Illustration (image 266): 1229×265, horizontal zentriert (27:63) */
.game4-overview .game4-art {
    position: absolute;
    top: 28.981%; /* 313/1080 */
    left: 0;
    right: 0;
    width: 113.796cqh; /* 1229/10,8 */
    height: 24.537cqh; /* 265/10,8 */
    margin: 0 auto;
}

/* Aufgabe-Box („Zielsatz“): 1243×254, Creme, Radius 32 (1297:438) */
.game4-overview .game4-task-box {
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
.game4-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Aufgabe“ + Fließtext: Lora 27, einheitliche 42-px-Zeilenhöhe */
.game4-overview .game4-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game4-overview .game4-task-text {
    margin: 0;
    font-size: 2.5cqh;
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
}

/* CTA „Los geht’s“: Orange-Pill, Text 28 Extrabold (27:59) */
.game4-overview .game4-cta {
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

.syc-situation {
    max-width: 560px;
    margin: 16px auto;
    padding: 12px 16px;
    border-radius: 12px;
    background: #f0f4fb;
    text-align: left;
    font-size: var(--game-text);
    line-height: 1.5;
    color: #555;
}

.syc-situation strong {
    color: #333;
}

.syc-task-hint {
    margin: 14px 0 10px;
    color: #555;
    font-size: var(--game-text);
}

.syc-prompt-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    max-width: 560px;
    margin: 0 auto 16px;
}

/* Schmales Seitenpanel: Prompt-Karten untereinander */
@media (max-width: 480px) {
    .syc-prompt-grid {
        grid-template-columns: 1fr;
    }
}

.syc-prompt-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 14px;
    border: 1.5px solid #ddd;
    border-radius: 12px;
    background: #fff;
    cursor: pointer;
    text-align: left;
    transition:
        border-color 0.15s ease,
        transform 0.15s ease;
}

.syc-prompt-card:hover {
    border-color: #4f7f45;
    transform: translateY(-1px);
}

.syc-prompt-label {
    font-weight: 700;
    font-size: var(--game-chip);
    letter-spacing: 0.02em;
    color: #888;
    text-transform: uppercase;
}

.syc-prompt-text {
    color: #333;
    font-size: var(--game-text);
    line-height: 1.45;
}

/* Auflösung: Illustration ÜBER dem Text (Emoji-Platzhalter, später echte
   Illustration als Bild über das `image`-Feld in den Daten) */
.syc-resolve-stage {
    max-width: 560px;
    margin: 12px auto 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
}

.syc-resolve-illu {
    font-size: clamp(90px, 26vw, 125px);
    line-height: 1.15;
    user-select: none;
    pointer-events: none;
}

.syc-resolve-image {
    max-width: min(100%, 360px);
    max-height: 220px;
    object-fit: contain;
}

.syc-resolve-card {
    position: relative;
    z-index: 1;
    width: 100%;
    padding: 16px 18px;
    border: 2px solid #ddd;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.94);
    text-align: left;
    font-size: var(--game-text);
    line-height: 1.55;
    color: #444;
}

.syc-resolve-card.good {
    border-color: #4f7f45;
    background: rgba(224, 240, 227, 0.94);
}

.syc-resolve-card.bad {
    border-color: #d66a6a;
    background: rgba(251, 228, 228, 0.94);
}

.syc-resolve-tag {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    background: #888;
    color: #fff;
    font-weight: 700;
    font-size: var(--game-chip);
}

.syc-resolve-card.good .syc-resolve-tag {
    background: #4f7f45;
}

.syc-resolve-card.bad .syc-resolve-tag {
    background: #d66a6a;
}

.syc-resolve-prompt {
    margin: 10px 0 6px;
    font-size: var(--game-text-sm);
    font-style: italic;
    color: #666;
}

.syc-resolve-text {
    margin: 0;
}

.syc-recap {
    max-width: 560px;
    margin: 14px auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.syc-recap-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border: 1.5px solid #ddd;
    border-radius: 12px;
    background: #f9f9f9;
    text-align: left;
    font-size: var(--game-text);
}

.syc-recap-row.good {
    border-color: #4f7f45;
    background: #e0f0e3;
}

.syc-recap-row.bad {
    border-color: #d66a6a;
    background: #fbe4e4;
}

.syc-recap-icon {
    font-size: 20px;
}

.syc-recap-title {
    font-weight: 700;
    color: #333;
}

.syc-recap-outcome {
    color: #555;
}

.syc-summary {
    max-width: 560px;
    margin: 6px auto 16px;
    padding: 14px 16px;
    border-radius: 12px;
    background: #f0f4fb;
    text-align: left;
    color: #444;
    font-size: var(--game-text);
    line-height: 1.55;
}

.syc-summary strong {
    display: block;
    margin-bottom: 6px;
    color: #333;
}

.syc-actions {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px;
}
</style>
