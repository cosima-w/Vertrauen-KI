<script setup>
import { ref, computed } from "vue"
import "@/assets/game-shared.css"
import BackButton from "@/components/ui/BackButton.vue"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import Game4StartArt from "./Game4StartArt.vue"
import { game4Data } from "@/data/games/game4"

// Mini-Game 4 „Sycophancy": Pro Situation konsultiert der Spieler die KI und
// wählt einen von zwei Prompts (Leading vs. Neutral). Je nach Wahl zeigt die
// Auflösung die Konsequenz – mit Level-Illustration (Nutzer-SVGs 12/2026,
// public/images/game4/). Die Auswahl ist zweistufig (Mock Game4-L1-2): Klick
// markiert den Prompt mit blauer Umrandung (#0b27c6 = „ausgewählt“),
// „Abschicken“ bestätigt. Situationen, die in den Daten als `placeholder`
// markiert sind (Story noch offen), werden übersprungen und erscheinen
// automatisch, sobald sie Inhalt haben.

const emit = defineEmits(["completed"])

const view = ref("intro")
const situationIndex = ref(0)
const consulted = ref(false)
const chosenPrompt = ref(null) // Auswahl-Status der Prompt-Karten
const confirmed = ref(false) // erst „Abschicken“ löst die Auflösung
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

function startGame() {
    situationIndex.value = 0
    picks.value = []
    enterSituation()
}

function enterSituation() {
    consulted.value = false
    chosenPrompt.value = null
    confirmed.value = false
    view.value = "situation"
}

function pick(promptId) {
    // Nur markieren (blaue Umrandung) — bestätigt wird per „Abschicken“
    chosenPrompt.value = promptId
}

function confirmPrompt() {
    if (!chosenPrompt.value || confirmed.value) return
    confirmed.value = true
    picks.value.push({
        title: currentSituation.value.title,
        icon: currentSituation.value.icon,
        promptId: chosenPrompt.value,
        tag: currentSituation.value.resolve[chosenPrompt.value].tag,
        tone: currentSituation.value.resolve[chosenPrompt.value].tone,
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
            <StartTitle :text="game4Data.title" />

            <Game4StartArt class="game4-art" />

            <TaskBox :label="game4Data.task.label" :text="game4Data.task.text" />

            <StartButton @click="startGame">
                Los geht’s
            </StartButton>
        </div>

        <!-- Situation: Text → „KI fragen" → Prompt-Wahl → Auflösung
             (Mock-Screens Game4-L1-1/2/3.png) -->
        <div v-else-if="view === 'situation'" class="game-screen game4-situation">
            <div class="game4-header-row">
                <BackButton label="Intro" @click="view = 'intro'" />
            </div>

            <h2>{{ currentSituation.title }}</h2>

            <!-- Level-Illustration (Start-SVG), nur im Situations-Schritt
                 (Mock PNG 2/3 zeigen sie nicht); Icons nur als Fallback -->
            <img
                v-if="currentSituation.image && !consulted"
                class="syc-scene"
                :src="currentSituation.image"
                alt=""
            />
            <div v-else-if="!currentSituation.image && !consulted" class="game-icon">
                {{ currentSituation.icon }}
            </div>

            <div v-if="!consulted" class="syc-situation">
                <span class="syc-box-label">Situation</span>
                <p class="syc-box-text">{{ currentSituation.situation }}</p>
            </div>

            <template v-if="!consulted">
                <BaseButton class="game4-cta" variant="primary" size="md" @click="consulted = true">
                    KI fragen
                </BaseButton>
            </template>

            <template v-else-if="!confirmed">
                <div class="syc-prompt-grid">
                    <button
                        type="button"
                        class="syc-prompt-card"
                        :class="{ selected: chosenPrompt === 'A' }"
                        @click="pick('A')"
                    >
                        <span class="syc-prompt-label">Prompt A</span>
                        <span class="syc-prompt-text">„{{ currentSituation.promptA }}“</span>
                    </button>
                    <button
                        type="button"
                        class="syc-prompt-card"
                        :class="{ selected: chosenPrompt === 'B' }"
                        @click="pick('B')"
                    >
                        <span class="syc-prompt-label">Prompt B</span>
                        <span class="syc-prompt-text">„{{ currentSituation.promptB }}“</span>
                    </button>
                </div>
                <BaseButton
                    class="game4-cta"
                    variant="primary"
                    size="md"
                    :disabled="!chosenPrompt"
                    @click="confirmPrompt"
                >
                    Abschicken
                </BaseButton>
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
                    <div class="syc-resolve-card">
                        <span class="syc-box-label">Auflösung</span>
                        <p class="syc-box-text">{{ resolution.text }}</p>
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
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* h2-Look für Spielinhalte — der Startscreen-Titel kommt als
   ui/StartTitle mit eigenen cqh-Werten und ist ausgenommen. */
.game4-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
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

/* Kopfzeile der Spielansicht: Zurück-Weg wie in den anderen Games
   (fehlte bis Ende 2026 — Nutzer-Hinweis) */
.game4-header-row {
    display: flex;
    margin-bottom: 12px;
}

/* Titel, Aufgabenkasten und Start-CTA: ui/StartTitle, ui/TaskBox,
   ui/StartButton (Kanon-Positionen wie in allen Games). */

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


/* ── Spielansicht nach Mock (Game4-L1-1/2/3.png, 1920×1080) ──
   Design-Maße × 0,4427 (= 850er game-screen / 1920er Mock). Farben
   gepingt: Box-Rahmen #f69775, Karte ungewählt #facbba, Auswahl-Blau
   #0b27c6 (gleiches Blau wie ui/BaseButton-Pille), Titel --pp-accent. */

/* Level-Illustration: SVG-Zeichnung liegt zentriert im 1246×400-Canvas;
   Mock rendert ihn 1:1 → hier 552×177 Design-px */
.syc-scene {
    display: block;
    width: min(552px, 100%);
    height: auto;
    margin: 10px auto 14px;
}

/* Situation-/Auflösungsbox (PNG 1/3): weiß, dünner Orange-Rahmen,
   Label orange über dem Text */
.syc-situation,
.syc-resolve-card {
    max-width: 552px;
    margin: 0 auto 16px;
    padding: 20px 40px 24px;
    border: 1px solid #f69775;
    border-radius: 16px;
    background: #fff;
    text-align: left;
}

.syc-box-label {
    display: block;
    margin-bottom: 8px;
    color: var(--pp-accent);
    font-weight: 700;
    font-size: var(--game-chip);
}

.syc-box-text {
    margin: 0;
    color: #333;
    font-size: var(--game-text);
    line-height: 1.55;
}

/* Prompt-Wahl (PNG 2): Karten hell-orange gerahmt; die gewählte Karte
   bekommt die blaue Umrandung (Nutzer 12/2026: „die blaue Umrandung
   zeigt den ausgewählten Prompt“). Bestätigung per „Abschicken“. */
.syc-prompt-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    max-width: 552px;
    margin: 100px auto 18px;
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
    gap: 6px;
    padding: 18px 20px;
    border: 1px solid #facbba;
    border-radius: 14px;
    background: #fff;
    cursor: pointer;
    text-align: left;
    transition: border-color 0.15s ease;
}

.syc-prompt-card:hover {
    border-color: var(--pp-accent);
}

/* Auswahl-Markierung: ~4px Blau im Mock → 2,5px Design-px */
.syc-prompt-card.selected {
    border: 2.5px solid #0b27c6;
}

.syc-prompt-label {
    color: var(--pp-accent);
    font-weight: 700;
    font-size: var(--game-chip);
}

.syc-prompt-text {
    color: #333;
    font-size: var(--game-text);
    line-height: 1.45;
}

/* Auflösung: Ausgangs-Illustration ÜBER der Box (PNG 3) */
.syc-resolve-stage {
    max-width: 552px;
    margin: 10px auto 14px;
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
    width: min(552px, 100%);
    height: auto;
}

.syc-resolve-card {
    width: 100%;
    margin: 0 auto;
    box-sizing: border-box;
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
    border-color: var(--pp-green);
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
