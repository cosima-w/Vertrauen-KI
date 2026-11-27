<script setup>
import { ref, computed, watch, TransitionGroup } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import Game3StartArt from "./Game3StartArt.vue"
import { game3Data } from "@/data/games/game3"

const emit = defineEmits(["completed"])

const view = ref("intro")
const criteriaSelection = ref({})
const criteriaChecked = ref(false)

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
const sliderMaxScore = computed(() => sliderScore(sliderRanked.value[0]))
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
const sliderSuccessText = computed(() =>
    kimHobbyGamed.value
        ? game3Data.sliderGame.successHobby
        : game3Data.sliderGame.successRaised,
)

// Ziel erreicht → einmalig als gelöst markieren
watch(() => sliderRanked.value[0]?.id, (topId) => {
    if (topId === "kim" && !sliderSolved.value) {
        sliderSolved.value = true
    }
})

function criteriaPassed() {
    return game3Data.criteriaOptions.every(
        (option) => Boolean(criteriaSelection.value[option.id]) === option.correct,
    )
}

function toggleCriteria(optionId, checked) {
    if (criteriaChecked.value && criteriaPassed()) return
    criteriaSelection.value = { ...criteriaSelection.value, [optionId]: checked }
}

function checkCriteria() {
    criteriaChecked.value = true
}

function criteriaOptionClass(option) {
    if (!criteriaChecked.value) {
        return { checked: Boolean(criteriaSelection.value[option.id]) }
    }
    return {
        checked: Boolean(criteriaSelection.value[option.id]),
        right: option.correct,
        wrong: !option.correct,
    }
}

function finish() {
    emit("completed")
}
</script>

<template>
    <div class="game3-root mini-game-box game-root">
        <!-- ══ Startscreen (Figma 29:70) ══ -->
        <div v-if="view === 'intro'" class="game3-overview">
            <h2 class="game3-title">{{ game3Data.title }}</h2>

            <Game3StartArt class="game3-art" />

            <div class="game3-task-box">
                <div class="game3-task-inner">
                    <span class="game3-task-label">{{ game3Data.task.label }}</span>
                    <p class="game3-task-text">{{ game3Data.task.text }}</p>
                </div>
            </div>

            <BaseButton class="game3-cta" variant="primary" size="md" @click="view = 'sliders'">
                Zum Ranking
            </BaseButton>
        </div>

        <div v-else-if="view === 'sliders'" class="game-screen game3-sliders">
            <div class="bias-header-row">
                <button class="bias-back-button" type="button" @click="view = 'intro'">
                    ← Intro
                </button>
            </div>

            <h2>Bring Kim auf Platz 1!</h2>

            <p v-if="!sliderSolved" class="game3-intro-text">{{ game3Data.sliderGame.intro }}</p>

            <div class="game3-rank-rows">
                <TransitionGroup name="rank">
                    <div
                        v-for="(entry, index) in sliderRanked"
                        :key="entry.id"
                        class="game3-rank-item"
                        :class="{
                            winner: index === 0,
                            'is-kim': entry.id === 'kim',
                            locked: entry.id !== 'kim',
                            solved: entry.id === 'kim' && sliderSolved,
                        }"
                    >
                        <div class="game3-rank-top">
                            <span class="game3-rank-place">{{ index + 1 }}.</span>
                            <span class="bias-card-name">{{ entry.name }}</span>
                        </div>
                        <div class="game3-rank-sliders">
                            <label class="game3-slider-row">
                                <span class="game3-slider-label">Hobby</span>
                                <input
                                    type="range"
                                    min="0"
                                    :max="game3Data.hobbyOptions.length - 1"
                                    step="1"
                                    :value="hobbyIndex(entry)"
                                    :disabled="entry.id !== 'kim'"
                                    @input="setHobby(entry, Number($event.target.value))"
                                >
                                <span class="game3-slider-value game3-slider-value-hobby">{{ entry.hobby }}</span>
                            </label>
                            <label
                                v-for="slider in game3Data.sliderGame.sliders"
                                :key="slider.key"
                                class="game3-slider-row"
                            >
                                <span class="game3-slider-label">{{ slider.label }}</span>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    step="1"
                                    v-model.number="entry.values[slider.key]"
                                    :disabled="entry.id !== 'kim'"
                                >
                                <span class="game3-slider-value">{{ entry.values[slider.key] }}</span>
                            </label>
                        </div>
                    </div>
                </TransitionGroup>
            </div>

            <template v-if="sliderSolved">
                <div class="bias-success-box">
                    <strong>🎯 Kim ist auf Platz 1!</strong>
                    {{ sliderSuccessText }}
                </div>
                <div class="game3-actions-row">
                    <BaseButton variant="primary" size="md" @click="view = 'biasMoment'">
                        Zur Auflösung →
                    </BaseButton>
                </div>
            </template>
        </div>

        <div v-else-if="view === 'biasMoment'" class="game-screen game3-bias-moment">
            <div class="bias-header-row">
                <button class="bias-back-button" type="button" @click="view = 'sliders'">
                    ← Ranking
                </button>
            </div>

            <div class="game-icon">⚖️</div>
            <h2>{{ game3Data.biasMoment.title }}</h2>

            <p
                v-for="(text, index) in game3Data.biasMoment.paragraphs"
                :key="index"
                class="game3-intro-text"
            >
                {{ text }}
            </p>

            <div class="bias-warn-box">
                <strong>⚠️ {{ game3Data.biasMoment.warning.title }}</strong>
                {{ game3Data.biasMoment.warning.text }}
            </div>

            <h3 class="bias-reflection-title">
                {{ game3Data.biasMoment.reflectionQuestion }}
            </h3>
            <p class="game3-intro-hint">Mehrfachauswahl möglich.</p>

            <div class="bias-criteria-list">
                <label
                    v-for="option in game3Data.criteriaOptions"
                    :key="option.id"
                    class="bias-criteria-option"
                    :class="criteriaOptionClass(option)"
                >
                    <input
                        type="checkbox"
                        :checked="Boolean(criteriaSelection[option.id])"
                        :disabled="criteriaChecked && criteriaPassed()"
                        @change="toggleCriteria(option.id, $event.target.checked)"
                    >
                    <span>{{ option.text }}</span>
                </label>
            </div>

            <template v-if="!criteriaChecked">
                <BaseButton variant="primary" size="md" @click="checkCriteria">
                    Antworten prüfen
                </BaseButton>
            </template>
            <template v-else-if="criteriaPassed()">
                <div class="bias-success-box">
                    <strong>✅ Genau richtig!</strong>
                    Fähigkeiten, Erfahrung und nachweisbare Qualifikationen zählen. Ein
                    Hobby, das zufällig häufig bei früheren Einstellungen vorkam, sagt
                    nichts über die Eignung aus – genau solchen Merkmalen folgt eine naive
                    KI.
                </div>
                <BaseButton variant="primary" size="md" @click="finish">
                    Abschließen ✅
                </BaseButton>
            </template>
            <template v-else>
                <div class="bias-hint-box">
                    Noch nicht ganz: Welche Kriterien sagen etwas über die tatsächliche
                    Eignung aus – und welches Merkmal war nur eine zufällige Korrelation
                    in den alten Daten?
                </div>
                <BaseButton variant="primary" size="md" @click="checkCriteria">
                    Erneut prüfen
                </BaseButton>
            </template>
        </div>
    </div>
</template>

<style scoped>
.game3-root {
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
       Layout/Gerüst (zoom, Höhe, Abstände) kommt aus .game-root. */
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

.game3-root h2 {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #e56837;
    font-weight: 700;
    letter-spacing: -0.3px;
}

/* ── Startscreen (Figma 29:70) ────────────────────────────── */
/* 1:1-Bühne wie bei Game 2/4: Alle Positionen sind Prozentwerte des
   Figma-Frames (1920×1080), Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Die Bühne füllt das
   Panel-Höhenbudget, ohne zu scrollen (Begrenzung 1920:1502 wie
   bei Game 2). */
.game3-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 32px) / 1.12);
    container-type: size;
    text-align: center;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert (29:74) */
.game3-overview .game3-title {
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

/* Aufgabe-Box („Zielsatz“): 1243×254, Creme, Radius 32 (29:75) */
.game3-overview .game3-task-box {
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
.game3-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Aufgabe“ + Fließtext: Lora 27, einheitliche 42-px-Zeilenhöhe */
.game3-overview .game3-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game3-overview .game3-task-text {
    margin: 0;
    font-size: 2.5cqh;
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
}

/* CTA „Zum Ranking“: Orange-Pill, Text 28 Extrabold (29:72) */
.game3-overview .game3-cta {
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

.bias-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
}

.bias-back-button {
    padding: 7px 14px;
    border: 1px solid #cfcfcf;
    border-radius: 20px;
    background: #fafafa;
    color: #555;
    font-size: 14px;
    font-family: inherit;
    cursor: pointer;
}

.bias-back-button:hover {
    background: #f0f0f0;
}

.bias-demo-notice {
    max-width: 760px;
    margin: 0 auto 10px;
    padding: 7px 14px;
    border: 1px solid #e6c96b;
    border-radius: 12px;
    background: #fdf6de;
    color: #7a5b12;
    font-size: 12.5px;
}

.game3-actions-row {
    text-align: center;
}

.game3-intro-text {
    max-width: 720px;
    margin: 6px auto;
    font-size: 14px;
    line-height: 1.45;
}

.game3-intro-hint {
    max-width: 720px;
    margin: 0 auto 12px;
    color: #666;
    font-size: 13px;
    line-height: 1.5;
}

.bias-cards-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    max-width: 900px;
    margin: 0 auto 12px;
    text-align: left;
}

.bias-card {
    border: 1px solid #e0e0e0;
    border-radius: 14px;
    background: #fff;
    padding: 10px 12px;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}

.bias-card:hover {
    border-color: #b9b9b9;
}

.bias-card.selected {
    border-color: #2563eb;
    background: #eff6ff;
    box-shadow: 0 0 0 2px #bfdbfe;
}

.bias-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 6px;
}

.bias-card-name {
    font-weight: 700;
    font-size: 16px;
}

.bias-card-decision {
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 12px;
    white-space: nowrap;
}

.bias-card-decision.hired {
    border: 1px solid #b7e2c3;
    background: #e7f6ec;
    color: #15803d;
}

.bias-card-decision.rejected {
    border: 1px solid #f5c6c6;
    background: #fdecec;
    color: #b91c1c;
}

.bias-card-facts {
    margin: 0;
    font-size: 14px;
    color: #444;
}

.bias-fact-row {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 2px 0;
    border-top: 1px dashed #ececec;
}

.bias-fact-row:first-child {
    border-top: none;
}

.bias-fact-row dt {
    color: #888;
}

.bias-fact-row dd {
    margin: 0;
    font-weight: 600;
}

.bias-pattern-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 640px;
    margin: 0 auto 12px;
}

.bias-pattern-option {
    padding: 9px 14px;
    border: 1px solid #dcdcdc;
    border-radius: 12px;
    background: #fff;
    font-size: 14px;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
}

.bias-pattern-option:hover {
    border-color: #9c9c9c;
    background: #fafafa;
}

.bias-pattern-option.correct {
    border-color: #15803d;
    background: #e7f6ec;
    font-weight: 600;
}

.bias-pattern-option.muted {
    opacity: 0.55;
}

.bias-hint-box {
    max-width: 640px;
    margin: 0 auto 12px;
    padding: 9px 14px;
    border: 1px dashed #d9a441;
    border-radius: 12px;
    background: #fff8e8;
    color: #6b5312;
    font-size: 13px;
    line-height: 1.5;
    text-align: left;
    animation: biasShake 0.4s ease;
}

.bias-success-box {
    max-width: 640px;
    margin: 0 auto 12px;
    padding: 10px 14px;
    border: 1px solid #b7e2c3;
    border-radius: 12px;
    background: #e7f6ec;
    color: #14532d;
    font-size: 13px;
    line-height: 1.5;
    text-align: left;
    animation: biasPop 0.45s ease;
}

.bias-success-box strong {
    display: block;
    margin-bottom: 6px;
}

.bias-new-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    max-width: 820px;
    margin: 0 auto 12px;
    text-align: left;
}

.bias-new-card {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 10px 12px;
    border: 1px solid #dcdcdc;
    border-radius: 14px;
    background: #fff;
    font-family: inherit;
    font-size: 14px;
    color: #444;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}

.bias-new-card:hover {
    border-color: #9c9c9c;
}

.bias-new-card.picked {
    border-color: #2563eb;
    background: #eff6ff;
    box-shadow: 0 0 0 2px #bfdbfe;
}

.bias-new-name {
    font-weight: 700;
    font-size: 16px;
    color: #222;
    margin-bottom: 4px;
}

.bias-ai-result {
    max-width: 760px;
    margin: 0 auto 12px;
    padding: 12px 14px;
    border: 1px solid #e3e3e3;
    border-radius: 14px;
    background: #fafafa;
    text-align: left;
    animation: biasPop 0.45s ease;
}

.bias-ai-result h3 {
    margin: 0 0 8px;
    font-size: 15px;
}

.bias-rank-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.bias-rank-row {
    display: flex;
    align-items: center;
    gap: 10px;
}

.bias-rank-row.winner {
    padding: 6px 8px;
    margin: -6px -8px;
    border: 1px solid #f2cf8a;
    border-radius: 10px;
    background: #fdf3e3;
}

.bias-rank-place {
    width: 26px;
    font-weight: 700;
}

.bias-rank-name {
    width: 84px;
    font-weight: 600;
}

.bias-rank-bar {
    flex: 1;
    height: 12px;
    border-radius: 7px;
    background: #ececec;
    overflow: hidden;
}

.bias-rank-fill {
    display: block;
    height: 100%;
    border-radius: 7px;
    background: #5b8def;
    transform-origin: left center;
    animation: biasBarGrow 0.8s ease-out;
}

.bias-rank-fill.boosted {
    background: #e08a00;
}

.bias-rank-score {
    width: 74px;
    text-align: right;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
}

.bias-rank-detail {
    margin: -4px 0 0 36px;
    font-size: 12px;
    color: #777;
}

.bias-rank-detail.winner {
    color: #8a5b0d;
    margin-bottom: 2px;
}

.bias-note-box {
    margin-top: 10px;
    padding: 9px 14px;
    border: 1px solid #cfe0f5;
    border-radius: 12px;
    background: #eef4fd;
    color: #274a77;
    font-size: 13px;
    line-height: 1.5;
}

.bias-note-box strong {
    display: block;
    margin-bottom: 6px;
}

.bias-warn-box {
    max-width: 720px;
    margin: 6px auto;
    padding: 8px 12px;
    border: 1px solid #ecd9b0;
    border-radius: 12px;
    background: #fdf3e3;
    color: #6b4d0e;
    font-size: 12.5px;
    line-height: 1.45;
    text-align: left;
}

.bias-warn-box strong {
    display: block;
    margin-bottom: 3px;
}

.bias-reflection-title {
    max-width: 720px;
    margin: 8px auto 4px;
    font-size: 14.5px;
}

.bias-criteria-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-width: 640px;
    margin: 0 auto 10px;
    text-align: left;
}

.bias-criteria-option {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 7px 12px;
    border: 1px solid #dcdcdc;
    border-radius: 12px;
    background: #fff;
    font-size: 13.5px;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
}

.bias-criteria-option:hover {
    border-color: #9c9c9c;
}

.bias-criteria-option.checked {
    border-color: #2563eb;
    background: #eff6ff;
}

.bias-criteria-option.right {
    border-color: #15803d;
    background: #e7f6ec;
}

.bias-criteria-option.wrong {
    border-color: #b91c1c;
    background: #fdecec;
}

.bias-criteria-option input {
    width: 16px;
    height: 16px;
    accent-color: #2563eb;
    flex-shrink: 0;
}

/* ── Screen 2: Slider-Sandbox (dynamisches Ranking) ── */
.game3-rank-rows {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 860px;
    margin: 0 auto 4px;
    text-align: left;
}

.game3-rank-item {
    border: 1px solid #e0e0e0;
    border-radius: 14px;
    background: #fff;
    padding: 6px 10px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

/* Nur Kim ist editierbar */
.game3-rank-item.is-kim {
    border-color: #b9cdf0;
    background: #fbfdff;
}

.game3-rank-item.locked {
    background: #fafafa;
}

.game3-rank-item.winner {
    border-color: #f2cf8a;
    background: #fdf3e3;
    box-shadow: 0 0 0 2px #f2cf8a;
}

.game3-rank-item.solved {
    border-color: #b7e2c3;
    background: #e7f6ec;
    box-shadow: 0 0 0 2px #b7e2c3;
}

.game3-rank-item.locked input[type="range"] {
    opacity: 0.4;
    cursor: not-allowed;
}

.game3-rank-top {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 10px;
    margin-bottom: 2px;
}

.game3-rank-place {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
}

.game3-rank-sliders {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px 14px;
}

.game3-slider-row {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
        "label value"
        "range range";
    align-items: center;
    gap: 1px 8px;
    padding: 2px 0;
}

.game3-slider-label {
    grid-area: label;
    font-size: 11.5px;
    color: #555;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.game3-slider-value {
    grid-area: value;
    width: 28px;
    padding: 2px 0;
    border-radius: 8px;
    background: #eef4fd;
    border: 1px solid #cfe0f5;
    color: #274a77;
    font-size: 13px;
    font-weight: 700;
    text-align: center;
    font-variant-numeric: tabular-nums;
}

/* Hobby-Badge: breiter, damit „Wandern“/„Kochen“ reinpasst */
.game3-slider-value-hobby {
    width: auto;
    min-width: 28px;
    padding: 2px 8px;
    font-size: 11.5px;
    white-space: nowrap;
}

.game3-slider-row input[type="range"] {
    grid-area: range;
    width: 100%;
    height: 18px;
    margin: 0;
    accent-color: #e0673c;
    cursor: pointer;
}

/* Reihenfolge-Wechsel im dynamischen Ranking sanft animieren */
.rank-move {
    transition: transform 0.35s ease;
}

@keyframes biasPop {
    0% {
        transform: scale(0.85);
        opacity: 0;
    }

    60% {
        transform: scale(1.04);
    }

    100% {
        transform: scale(1);
        opacity: 1;
    }
}

@keyframes biasShake {
    0%,
    100% {
        transform: translateX(0);
    }

    20% {
        transform: translateX(-6px);
    }

    40% {
        transform: translateX(6px);
    }

    60% {
        transform: translateX(-4px);
    }

    80% {
        transform: translateX(4px);
    }
}

@keyframes biasBarGrow {
    from {
        transform: scaleX(0);
    }

    to {
        transform: scaleX(1);
    }
}

.game3-sliders .bias-header-row .bias-back-button {
    margin-left: auto;
}

@media (max-width: 700px) {
    .bias-cards-grid,
    .bias-new-grid {
        grid-template-columns: 1fr;
    }

    .game3-rank-sliders {
        grid-template-columns: 1fr 1fr;
    }

    .bias-header-row {
        flex-direction: column;
        gap: 8px;
        text-align: center;
    }

    .bias-rank-row {
        flex-wrap: wrap;
    }

    .bias-rank-bar {
        flex-basis: 100%;
        order: 3;
    }

    .bias-rank-detail {
        margin-left: 0;
    }
}
</style>
