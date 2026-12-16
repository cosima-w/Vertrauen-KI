<script setup>
// Spiel-Bühne 1:1 nach Mock figcraft://node/6348 (1920×1080): fünf
// Profilkarten (weiß, Radius 15,7, Lora SemiBold) mit je vier Reglern —
// Label und Wert auf einer Zeile, darunter der Track mit farbigem
// Füllbalken und rundem Griff. Die Platz-1-Karte trägt den orangen Rand;
// nur Kims Regler sind aktiv (orange), gesperrte Profile grau. „KI-Hilfe"
// unten rechts (Kanon-Platz) öffnet den bewusst nichtssagenden Tipp.
// Die Lösung erscheint als grüne Toast-Pille (Kanon Game 8/9), der CTA
// führt zur Auflösung.
import { ref, computed, watch, TransitionGroup } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import TipToggle from "@/components/ui/TipToggle.vue"
import TipBox from "@/components/ui/TipBox.vue"
import FeedbackToast from "@/components/ui/FeedbackToast.vue"
import Game3StartArt from "./Game3StartArt.vue"
import { game3Data } from "@/data/games/game3"

const emit = defineEmits(["completed"])

const view = ref("intro")

// ── Slider-Sandbox ──────────────────────────────────────────────────────────
// Jedes historische Profil erhält Regler (1–5) für die Eigenschaften plus
// einen Hobby-Regler. Der KI-Score wird live neu berechnet, das Ranking
// sortiert sich dynamisch. Ziel: Kim auf Platz 1.
const sliderPeople = ref(
    game3Data.historicalApplicants.map((person) => ({
        id: person.id,
        name: person.name,
        hobby: person.hobby,
        hired: person.hired,
        original: {
            exp: person.experienceYears,
            fachl: person.fachlicheQuali,
            team: person.teamfaehig,
            hobby: person.hobby,
        },
        values: {
            exp: person.experienceYears,
            fachl: person.fachlicheQuali,
            team: person.teamfaehig,
        },
    })),
)
const sliderSolved = ref(false)
const tipOpen = ref(false)

function hasTennisBonus(person) {
    return person.hobby === "Tennis"
}

function hobbyIndex(person) {
    return game3Data.hobbyOptions.indexOf(person.hobby)
}

function setHobby(person, index) {
    const hobby = game3Data.hobbyOptions[index]
    if (hobby) {
        person.hobby = hobby
    }
}

function sliderScore(person) {
    let score =
        person.values.exp + person.values.fachl + person.values.team
    if (hasTennisBonus(person)) {
        score += game3Data.tennisBonus
    }
    return score
}

const sliderRanked = computed(() =>
    [...sliderPeople.value].sort((a, b) => sliderScore(b) - sliderScore(a)),
)
const kimEntry = computed(() =>
    sliderPeople.value.find((person) => person.id === "kim"),
)

// Wie wurde gewonnen? Kims Hobby auf Tennis gedreht oder Kim hochgeregelt —
// die anderen Profile sind gesperrt und können nicht abgewertet werden
const kimHobbyGamed = computed(() => {
    const kim = kimEntry.value
    if (!kim) return false
    return kim.hobby === "Tennis" && kim.original.hobby !== "Tennis"
})

// Ziel erreicht → einmalig als gelöst markieren
watch(() => sliderRanked.value[0]?.id, (topId) => {
    if (topId === "kim" && !sliderSolved.value) {
        sliderSolved.value = true
    }
})

// Regler-Füllstand (Mock: farbiger Balken bis zum runden Griff):
// Hobby 0–3 und Werte 1–5 jeweils linear auf 0–100 %
function hobbyFill(person) {
    const max = game3Data.hobbyOptions.length - 1
    return `${(hobbyIndex(person) / max) * 100}%`
}

function valueFill(value) {
    return `${((value - 1) / 4) * 100}%`
}

function toggleTip() {
    tipOpen.value = !tipOpen.value
}

// Auflösung: Der Reflexions-Endscreen (im Modal) ist die Auflösung —
// der bisherige Bias-Moment-Screen mit Kriterien-Check ist entfallen.
function finish() {
    emit("completed")
}
</script>

<template>
    <div class="game3-root mini-game-box">
        <!-- ══ Startscreen (Figma 29:70) ══ -->
        <div v-if="view === 'intro'" class="game3-overview">
            <StartTitle :text="game3Data.title" />

            <Game3StartArt class="game3-art" />

            <TaskBox :label="game3Data.task.label" :text="game3Data.task.text" />

            <StartButton @click="view = 'sliders'">
                Zum Ranking
            </StartButton>
        </div>

        <!-- ══ Spiel: 1:1-Bühne nach Mock figcraft://node/6348 — alles in
             einem 16:9-View, nichts scrollt ══ -->
        <div v-else-if="view === 'sliders'" class="game3-play">
            <button type="button" class="game3-back" @click="view = 'intro'">
                ← zur Intro
            </button>

            <h2 class="game3-headline">Bring Kim auf Platz 1!</h2>

            <p v-if="!sliderSolved" class="game3-intro-text">{{ game3Data.sliderGame.intro }}</p>

            <!-- Fünf Profilkarten (Mock: 1130×126 an x 390, ab y 197,
                 29 px Lücke) — das dynamische Ranking sortiert sie neu,
                 die Platz-1-Karte trägt den orangen Rand -->
            <TransitionGroup tag="div" name="rank" class="game3-cards">
                <div
                    v-for="(entry, index) in sliderRanked"
                    :key="entry.id"
                    class="game3-card"
                    :class="{
                        'is-kim': entry.id === 'kim',
                        leader: index === 0,
                    }"
                >
                    <p class="game3-card-name">
                        <span class="game3-rank-place">{{ index + 1 }}.</span>
                        {{ entry.name }}
                    </p>

                    <div class="game3-card-sliders">
                        <!-- Hobby-Regler (Auswahl Tennis/Kochen/Wandern/Lesen) -->
                        <div class="game3-slider-col">
                            <div class="game3-slider-head">
                                <span class="game3-slider-label">Hobby</span>
                                <span class="game3-slider-value">{{ entry.hobby }}</span>
                            </div>
                            <input
                                class="game3-range"
                                type="range"
                                min="0"
                                :max="game3Data.hobbyOptions.length - 1"
                                step="1"
                                :value="hobbyIndex(entry)"
                                :disabled="entry.id !== 'kim'"
                                :style="{ '--range-p': hobbyFill(entry) }"
                                :aria-label="`Hobby von ${entry.name}`"
                                @input="setHobby(entry, Number($event.target.value))"
                            >
                        </div>

                        <!-- Wert-Regler (1–5) -->
                        <div
                            v-for="slider in game3Data.sliderGame.sliders"
                            :key="slider.key"
                            class="game3-slider-col"
                        >
                            <div class="game3-slider-head">
                                <span class="game3-slider-label">{{ slider.label }}</span>
                                <span class="game3-slider-value">{{ entry.values[slider.key] }}</span>
                            </div>
                            <input
                                class="game3-range"
                                type="range"
                                min="1"
                                max="5"
                                step="1"
                                v-model.number="entry.values[slider.key]"
                                :disabled="entry.id !== 'kim'"
                                :style="{ '--range-p': valueFill(entry.values[slider.key]) }"
                                :aria-label="`${slider.label} von ${entry.name}`"
                            >
                        </div>
                    </div>
                </div>
            </TransitionGroup>

            <!-- Lösung (Kanon Game 8/9): grüne Pille an y 866, die ausführliche
                 Auflösung folgt auf dem Auflösungs-Screen -->
            <div v-if="sliderSolved" class="game3-toast-slot">
                <FeedbackToast kind="ok" :text="game3Data.sliderGame.successToast" />
            </div>

            <!-- Abschluss auf dem Kanon-Platz (y 942): zur Auflösung -->
            <BaseButton
                v-if="sliderSolved"
                class="game3-cta"
                variant="primary"
                size="md"
                @click="finish"
            >
                Zur Auflösung →
            </BaseButton>

            <!-- KI-Hilfe (Mock: Outline-Button unten rechts an y 942): der
                 bewusst nichtssagende Tipp — die KI verweist aufs Probieren -->
            <div class="game3-tip-row">
                <TipToggle :open="tipOpen" @click="toggleTip" />
                <TipBox v-if="tipOpen" class="game3-tip-pop" :text="game3Data.sliderGame.kiTip" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.game3-root {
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
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text */
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* ── Startscreen: 1:1-Bühne wie bei Game 2/4/8 ──
   Alle Positionen sind Prozentwerte des Figma-Frames (1920×1080), Maße
   und Typografie hängen an cqh (1 cqh = 1 % der Bühnenhöhe = 10,8
   Frame-px). Die Obergrenze folgt dem Game-3-Root (zoom 1.05), damit
   nichts scrollt. */
.game3-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.05);
    container-type: size;
    text-align: center;
}

/* Illustration (image 268): 498×269, top 320/1080, Mittelpunkt
   12 Frame-px rechts der Frame-Mitte (29:76) */
.game3-overview .game3-art {
    position: absolute;
    top: 29.63%; /* 320/1080 */
    left: calc(50% + 1.111cqh); /* +12/10,8 */
    transform: translateX(-50%);
    width: 46.111cqh; /* 498/10,8 */
    height: 24.907cqh; /* 269/10,8 */
}

/* ── Spiel-Bühne: Mock figcraft://node/6348 (1920×1080) ──
   cqh-Bühne wie Game 8/9: Headline, „← zur Intro", Profilkarten,
   Toast, CTA und KI-Hilfe stehen an ihren Mock-Positionen — alles
   passt in einen View, nichts scrollt. */
.game3-play {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1080;
    max-height: calc(calc(100vh - 28px) / 1.05);
    max-width: calc(calc(calc(100vh - 28px) / 1.05) * 1.77778);
    margin: 0 auto;
    container-type: size;
}

/* „← zur Intro“ (Mock: schlichter oranger Text, links) */
.game3-back {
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
   zentriert im Rahmen an y 76) */
.game3-headline {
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

/* Anwendungs-Satz unter der Headline (bis zur Lösung sichtbar) */
.game3-intro-text {
    position: absolute;
    top: 12.8cqh;
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-size: 1.667cqh; /* 18/10,8 */
    line-height: 1.4;
    color: var(--pp-ink);
}

/* ── Profilkarten (Mock: 1130×126 an x 390, ab y 197, 29 px Lücke,
   Radius 15,7) — Platz 1 trägt den orangen Rand ── */
.game3-cards {
    position: absolute;
    top: 18.241cqh; /* 197/10,8 */
    left: 36.111cqh; /* 390/10,8 */
    width: 104.63cqh; /* 1130/10,8 */
    display: flex;
    flex-direction: column;
    gap: 2.685cqh; /* 29/10,8 */
}

.game3-card {
    position: relative;
    height: 11.667cqh; /* 126/10,8 */
    box-sizing: border-box;
    background: #fff;
    border: 0.093cqh solid #a6a6a6; /* 1 px grau */
    border-radius: 1.455cqh; /* 15,7/10,8 */
    transition: border-color 0.2s ease;
}

.game3-card.leader {
    border-color: var(--pp-accent);
}

/* Name (Mock: Lora Semi Bold 24 px an 17/14) */
.game3-card-name {
    position: absolute;
    top: 1.296cqh; /* 14/10,8 */
    left: 1.574cqh; /* 17/10,8 */
    margin: 0;
    font-weight: 600; /* Lora Semi Bold */
    font-size: 2.222cqh; /* 24/10,8 */
    line-height: 1;
    color: #332c29;
}

.game3-rank-place {
    margin-right: 0.741cqh;
    font-variant-numeric: tabular-nums;
}

/* ── Regler-Spalten (Mock-Raster: Spaltenanstände 17/294/571/848,
   also 277 px Raster; Label und Wert auf einer Zeile an y 59,
   Regler-Gruppe an y 94) ── */
.game3-card-sliders {
    position: absolute;
    top: 5.463cqh; /* 59/10,8 */
    left: 1.574cqh; /* 17/10,8 */
    display: flex;
}

.game3-slider-col {
    width: 25.648cqh; /* 277/10,8 Spaltenraster */
}

.game3-slider-head {
    display: flex;
    align-items: baseline;
    font-weight: 600; /* Lora Semi Bold */
    font-size: 1.667cqh; /* 18/10,8 */
    line-height: 2.181cqh; /* Mock-Zeile 23,6 px */
    color: #332c29;
    white-space: nowrap;
}

/* Wert beginnt fix bei Label + 173 px (Mock: x 190 gegenüber x 17).
   Gewichte bewusst direkt an den Spans (Chrome vererbt hier die
   font-weight nicht zuverlässig in die Bühne hinein). */
.game3-slider-label {
    width: 16.02cqh; /* 173/10,8 */
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: 600; /* Lora Semi Bold */
}

.game3-slider-value {
    font-variant-numeric: tabular-nums;
    font-weight: 600; /* Lora Semi Bold */
}

/* ── Regler (Mock: Track 255×12 #EAEAEA, Radius 999, farbiger
   Füllbalken, runder 20-px-Griff „Ellipse 61") ── */
.game3-range {
    display: block;
    width: 23.611cqh; /* 255/10,8 */
    height: 1.852cqh; /* 20/10,8 */
    margin: 1.06cqh 0 0; /* Slider-Gruppe an y 94 */
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    cursor: pointer;
}

.game3-range::-webkit-slider-runnable-track {
    height: 1.111cqh; /* 12/10,8 */
    border-radius: 999px;
    background: linear-gradient(
        to right,
        var(--range-fill, #a6a6a6) var(--range-p, 0%),
        #eaeaea var(--range-p, 0%)
    );
}

.game3-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 1.852cqh; /* 20/10,8 */
    height: 1.852cqh;
    margin-top: -0.371cqh; /* (12−20)/2 — Griff zentriert auf dem Track */
    border: none;
    border-radius: 50%;
    background: var(--range-fill, #a6a6a6);
}

.game3-range::-moz-range-track {
    height: 1.111cqh;
    border-radius: 999px;
    background: #eaeaea;
}

.game3-range::-moz-range-progress {
    height: 1.111cqh;
    border-radius: 999px;
    background: var(--range-fill, #a6a6a6);
}

.game3-range::-moz-range-thumb {
    width: 1.852cqh;
    height: 1.852cqh;
    border: none;
    border-radius: 50%;
    background: var(--range-fill, #a6a6a6);
}

.game3-range:disabled {
    cursor: not-allowed;
}

/* Nur Kims Regler sind aktiv (orange) — gesperrte Profile bleiben grau */
.game3-card.is-kim .game3-range {
    --range-fill: var(--pp-accent);
}

/* Reihenfolge-Wechsel im dynamischen Ranking sanft animieren */
.rank-move {
    transition: transform 0.35s ease;
}

/* Lösung als grüne Pille (ui/FeedbackToast, Kanon-Format Game 8/9:
   450×49-Pille an y 866, zentriert) — liegt über dem untersten Regler */
.game3-toast-slot {
    position: absolute;
    top: 80.185cqh; /* 866/10,8 */
    left: 50%;
    transform: translateX(-50%);
    max-width: 96%;
    z-index: 5;
}

/* Abschluss-Button auf dem Kanon-Platz (y 942, 79 px hoch, 28 px
   Extra Bold). Zentrierung über left/right + margin — kein translateX,
   sonst springt der Button beim Hover-Lift seitlich. */
.game3-play > .game3-cta {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    left: 0;
    right: 0;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    height: 7.315cqh; /* 79 px */
    padding: 0 3.7cqh; /* 40 px */
    font-size: 2.593cqh; /* 28 px */
    border-radius: 999px;
}

/* KI-Hilfe (ui/TipToggle, Mock: Outline-Button 173×79 unten rechts an
   y 942) + Bubble, die nach oben aufklappt. TipBox misst selbst in
   cqh — der Bühnen-Container (.game3-play) liefert den Maßstab. */
.game3-tip-row {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    right: 5cqh; /* (1920−1866)/10,8 */
}

.game3-tip-pop {
    position: absolute;
    bottom: calc(100% + 0.9cqh);
    right: 0;
    z-index: 5;
    width: 51.85cqh; /* 560/10,8 */
}
</style>
