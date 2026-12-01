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

        <!-- Situation als 1:1-Bühne (1920×1080 wie die Mock-Screens
             Game4-L1-1/2/3.png): Titel, Illustration, Box und CTA hängen an
             cqh (1 cqh = 1 % der Bühnenhöhe = 10,8 Mock-px) und stehen
             absolut an ihren gepingten Mock-Positionen (Titel y 80, Szene
             y 187, Karten y 394–647, Panel y 649–902, CTA y 942–1020). -->
        <div v-else-if="view === 'situation'" class="game4-stage">
            <BackButton class="game4-stage-back" label="Intro" @click="view = 'intro'" />
            <h2 class="game4-stage-title">{{ currentSituation.title }}</h2>

            <!-- Schritt 1: Situation (Mock PNG 1) -->
            <template v-if="!consulted">
                <img
                    v-if="currentSituation.image"
                    class="game4-stage-scene"
                    :src="currentSituation.image"
                    alt=""
                />
                <div v-else class="game4-stage-illu-fallback" aria-hidden="true">
                    {{ currentSituation.icon }}
                </div>
                <div class="game4-panel">
                    <span class="game4-panel-label">Situation</span>
                    <p class="game4-panel-text">{{ currentSituation.situation }}</p>
                </div>
                <BaseButton class="game4-stage-cta" variant="primary" @click="consulted = true">
                    KI fragen
                </BaseButton>
            </template>

            <!-- Schritt 2: Prompt-Wahl (Mock PNG 2) — Klick markiert mit
                 blauer Umrandung, „Abschicken“ bestätigt -->
            <template v-else-if="!confirmed">
                <div class="game4-prompt-row">
                    <button
                        type="button"
                        class="game4-prompt-card"
                        :class="{ selected: chosenPrompt === 'A' }"
                        @click="pick('A')"
                    >
                        <span class="game4-prompt-label">Prompt A</span>
                        <span class="game4-prompt-text">„{{ currentSituation.promptA }}“</span>
                    </button>
                    <button
                        type="button"
                        class="game4-prompt-card"
                        :class="{ selected: chosenPrompt === 'B' }"
                        @click="pick('B')"
                    >
                        <span class="game4-prompt-label">Prompt B</span>
                        <span class="game4-prompt-text">„{{ currentSituation.promptB }}“</span>
                    </button>
                </div>
                <BaseButton
                    class="game4-stage-cta"
                    variant="primary"
                    :disabled="!chosenPrompt"
                    @click="confirmPrompt"
                >
                    Abschicken
                </BaseButton>
            </template>

            <!-- Schritt 3: Auflösung (Mock PNG 3) -->
            <template v-else>
                <img
                    v-if="resolution.image"
                    class="game4-stage-scene game4-stage-scene-resolve"
                    :src="resolution.image"
                    alt=""
                />
                <div v-else class="game4-stage-illu-fallback" aria-hidden="true">
                    {{ resolution.illustration }}
                </div>
                <div class="game4-panel">
                    <span class="game4-panel-label">Auflösung</span>
                    <p class="game4-panel-text">{{ resolution.text }}</p>
                </div>
                <BaseButton class="game4-stage-cta" variant="primary" @click="nextSituation">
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


/* ── Spielansicht als 1:1-Bühne (Mock-Screens Game4-L1-1/2/3.png,
   1920×1080) ────────────────────────────────────────────────────────
   Startscreen-Kanon: die Bühne wird höhenseitig ins Panel eingepasst
   (max-height wie ui-Bühnen), 1 cqh = 1 % der Bühnenhöhe = 10,8 px des
   1920×1080-Mocks. Alle Elemente stehen absolut an ihren Mock-
   Positionen und sind horizontal zentriert (Mock: alles mittig).
   Farben gepingt: Box-Rahmen #f69775, Karte ungewählt #facbba,
   Auswahl-Blau #0b27c6, Titel/Button --pp-accent. */
.game4-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1080;
    max-height: calc(calc(100vh - 32px) / 1.12);
    container-type: size;
    margin: 0 auto;
}

/* Zurück-Weg: Overlay oben links (im Mock nicht vorhanden) */
.game4-stage-back {
    position: absolute;
    top: 2.2cqh;
    left: 2cqh;
    z-index: 2;
}

/* Titel (Mock: Ink y 80–125 inkl. g-Unterlänge → ≈51 px Schrift) */
.game4-stage-title {
    position: absolute;
    top: 6.34cqh;
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 700;
    letter-spacing: -0.3px;
    font-size: 4.72cqh;
    line-height: 1.15;
}

/* Level-Illustration: Zeichnung zentriert im 1246×400-Canvas; Mock
   rendert ihn 1:1 (Ink y 187–585) → 115.37×37.04 cqh ab y 187.
   Auflösung ab y 191 (PNG 3). */
.game4-stage-scene {
    position: absolute;
    top: 17.31cqh;
    left: 50%;
    transform: translateX(-50%);
    width: 115.37cqh;
    height: 37.04cqh;
}

.game4-stage-scene-resolve {
    top: 17.69cqh;
}

/* Emoji-Fallback, falls ein `image` fehlt */
.game4-stage-illu-fallback {
    position: absolute;
    top: 16.667cqh;
    left: 0;
    right: 0;
    text-align: center;
    font-size: 20cqh;
    line-height: 37.037cqh;
    user-select: none;
    pointer-events: none;
}

/* Situation-/Auflösungsbox (Mock: y 649–902 = feste 253 px, x 340–1583
   = 1243 px, Text-Einsatz 97 px, Label-Ink +60 px, Text 30 px auf
   42 px Zeilen — PNG 3 zeigt 3 Textzeilen in derselben Box) */
.game4-panel {
    position: absolute;
    top: 60.09cqh;
    left: 50%;
    transform: translateX(-50%);
    box-sizing: border-box;
    width: 115.09cqh;
    min-height: 23.43cqh;
    padding: 5cqh 8.98cqh;
    background: #fff;
    border: 1px solid #f69775;
    border-radius: 2.22cqh;
    text-align: left;
}

.game4-panel-label {
    display: block;
    color: var(--pp-accent);
    font-weight: 700;
    font-size: 2.41cqh; /* 26 px */
    line-height: 1.2;
}

.game4-panel-text {
    margin: 0.48cqh 0 0;
    color: #333;
    font-size: 2.78cqh; /* 30 px */
    line-height: 1.4; /* 42 px Zeilen wie im Mock */
}

/* Prompt-Wahl (Mock PNG 2): Karten y 394–647 = feste 253 px, Zeile
   x 336–1584, Gap 22 px, Text-Einsatz 48 px; Inhalt vertikal zentriert
   (Mock: Karte B mit 3 Textzeilen beginnt ~20 px höher als Karte A) */
.game4-prompt-row {
    position: absolute;
    top: 36.48cqh;
    left: 50%;
    transform: translateX(-50%);
    box-sizing: border-box;
    width: 115.56cqh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.04cqh;
}

.game4-prompt-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    box-sizing: border-box;
    min-height: 23.43cqh;
    padding: 2cqh 4.44cqh;
    background: #fff;
    border: 0.093cqh solid #facbba; /* 1 px im Mock */
    border-radius: 2.22cqh;
    cursor: pointer;
    text-align: left;
    font-family: var(--pp-body-font);
    transition: border-color 0.15s ease;
}

.game4-prompt-card:hover {
    border-color: var(--pp-accent);
}

/* Auswahl-Markierung: 4 px Blau im Mock */
.game4-prompt-card.selected {
    border: 0.37cqh solid #0b27c6;
}

.game4-prompt-label {
    color: var(--pp-accent);
    font-weight: 700;
    font-size: 2.41cqh; /* 26 px */
    line-height: 1.2;
}

.game4-prompt-text {
    margin-top: 0.46cqh; /* Ink-Gap 17 px */
    color: #2b2b2b;
    font-size: 2.22cqh; /* 24 px */
    line-height: 1.75; /* 42 px Zeilenraster wie im Mock */
}

/* CTA (Mock: y 942–1020 = 79 px hoch, x 848–1072 = 224 px breit,
   ≈28 px Schrift). Zentrierung über left/right + margin statt
   translateX — sonst überschreibt der Hover-Lift der BaseButton
   (transform: translateY) die Zentrierung und der Button springt
   zur Seite (Nutzer 12/2026). */
.game4-stage :deep(.game4-stage-cta) {
    position: absolute;
    top: 87.2cqh;
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    height: 7.31cqh;
    padding: 0 3.5cqh;
    font-size: 2.593cqh;
    border-radius: 999px;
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
