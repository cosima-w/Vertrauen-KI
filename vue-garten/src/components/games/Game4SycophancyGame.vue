<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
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
    <div class="game4-root mini-game-box">
        <!-- Intro -->
        <div v-if="view === 'intro'" class="game-screen game4-intro">
            <div class="game-icon">🎭</div>
            <h2>{{ game4Data.intro.title }}</h2>
            <p class="game4-intro-text">{{ game4Data.intro.text }}</p>
            <div class="syc-demo-notice">{{ game4Data.demoNotice }}</div>
            <BaseButton class="game4-cta" variant="primary" size="md" @click="startGame">
                Starten
            </BaseButton>
        </div>

        <!-- Situation: Text → „KI konsultieren" → Prompt-Wahl → Auflösung -->
        <div v-else-if="view === 'situation'" class="game-screen game4-situation">
            <div class="game-icon">{{ currentSituation.icon }}</div>
            <h2>{{ currentSituation.title }}</h2>

            <div class="syc-situation">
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
                    <div class="syc-resolve-illu" aria-hidden="true">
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

.game4-intro-text {
    max-width: 560px;
    margin: 6px auto 0;
    color: #555;
    font-size: 14.5px;
    line-height: 1.55;
}

.syc-demo-notice {
    max-width: 560px;
    margin: 14px auto 0;
    padding: 10px 14px;
    border-radius: 10px;
    background: #fdf6e3;
    color: #6b5d33;
    font-size: 13px;
    line-height: 1.5;
    text-align: left;
}

.syc-situation {
    max-width: 560px;
    margin: 16px auto;
    padding: 12px 16px;
    border-radius: 12px;
    background: #f0f4fb;
    text-align: left;
    font-size: 14.5px;
    line-height: 1.5;
    color: #555;
}

.syc-situation strong {
    color: #333;
}

.syc-task-hint {
    margin: 14px 0 10px;
    color: #555;
    font-size: 14px;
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
    font-size: 12.5px;
    letter-spacing: 0.02em;
    color: #888;
    text-transform: uppercase;
}

.syc-prompt-text {
    color: #333;
    font-size: 14px;
    line-height: 1.45;
}

/* Auflösung: große Hintergrund-Illustration, Text-Karte davor */
.syc-resolve-stage {
    position: relative;
    max-width: 560px;
    min-height: 270px;
    margin: 14px auto 16px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.syc-resolve-illu {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: clamp(120px, 40vw, 190px);
    opacity: 0.22;
    filter: saturate(0.8);
    user-select: none;
    pointer-events: none;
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
    font-size: 14.5px;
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
    font-size: 12px;
}

.syc-resolve-card.good .syc-resolve-tag {
    background: #4f7f45;
}

.syc-resolve-card.bad .syc-resolve-tag {
    background: #d66a6a;
}

.syc-resolve-prompt {
    margin: 10px 0 6px;
    font-size: 13px;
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
    font-size: 14px;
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
    font-size: 14px;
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
