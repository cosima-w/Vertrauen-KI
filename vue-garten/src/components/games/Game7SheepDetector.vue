<script setup>
import { ref, computed, watch } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import Game7StartArt from "./Game7StartArt.vue"
import { game7Data } from "@/data/games/game7"

const emit = defineEmits(["completed"])

const view = ref("intro")
const panels = ref(
    game7Data.panels.map((panel) => ({ ...panel })),
)
const bgLoaded = ref({})
const bgFailed = ref({})
const animalFailed = ref({})
const debriefShown = ref(false)

const targetCount = computed(() => {
    const keys = new Set(
        panels.value
            .filter((panel) => isTargetCombo(panel))
            .map((panel) => comboKey(panel)),
    )
    return keys.size
})
const isSolved = computed(() => targetCount.value === 3)
const hasDuplicateCombos = computed(
    () => new Set(panels.value.map((panel) => comboKey(panel))).size
        < panels.value.length,
)

function detectsSheep(backgroundId) {
    return backgroundId === "wiese"
}

function comboKey(panel) {
    return panel.animal + "/" + panel.background
}

function isTargetCombo(panel) {
    return game7Data.TARGET_COMBOS.some(
        (target) => target.animal === panel.animal && target.background === panel.background,
    )
}

function stageStyle(panel) {
    const bg = game7Data.backgrounds.find((item) => item.id === panel.background)
    return { backgroundImage: `url("${bg.file}"), ${bg.fallback}` }
}

function stageEmojiVisible(panel) {
    const bg = game7Data.backgrounds.find((item) => item.id === panel.background)
    return Boolean(bgFailed.value[bg.id])
}

function animal(panel) {
    return game7Data.animals.find((item) => item.id === panel.animal)
}

function backgroundOf(panel) {
    return game7Data.backgrounds.find((item) => item.id === panel.background)
}

function onAnimalError(panel) {
    const item = animal(panel)
    if (item) {
        animalFailed.value = { ...animalFailed.value, [item.id]: true }
    }
}

// Hintergrund-Datei einmalig pro Hintergrund prüfen (wie im
// Original): scheitert sie, bleibt Verlauf + Emoji sichtbar.
function probeBackground(bg) {
    if (bgLoaded.value[bg.id] || bgFailed.value[bg.id]) return
    const probe = new Image()
    probe.onload = () => {
        bgLoaded.value = { ...bgLoaded.value, [bg.id]: true }
    }
    probe.onerror = () => {
        bgFailed.value = { ...bgFailed.value, [bg.id]: true }
    }
    probe.src = bg.file
}

watch(
    () => view.value === "lab" && panels.value.map((panel) => panel.background),
    (values) => {
        if (!values) return
        values.forEach((backgroundId) => {
            const bg = game7Data.backgrounds.find((item) => item.id === backgroundId)
            if (bg) probeBackground(bg)
        })
    },
    { immediate: true },
)

function setAnimal(index, animalId) {
    if (!game7Data.animals.some((item) => item.id === animalId)) return
    panels.value = panels.value.map((panel, i) =>
        i === index ? { ...panel, animal: animalId } : panel,
    )
}

function setBackground(index, backgroundId) {
    if (!game7Data.backgrounds.some((item) => item.id === backgroundId)) return
    panels.value = panels.value.map((panel, i) =>
        i === index ? { ...panel, background: backgroundId } : panel,
    )
}

watch(isSolved, (solved) => {
    if (solved && !debriefShown.value) {
        debriefShown.value = true
        // Debrief sichtbar machen; sanfter Scroll wie im Original.
        requestAnimationFrame(() => {
            const el = document.querySelector(".td-debrief td-debrief-box, .game7-lab .td-debrief")
            if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" })
        })
    }
})

function restart() {
    panels.value = game7Data.panels.map((panel) => ({ ...panel }))
    bgLoaded.value = {}
    bgFailed.value = {}
    animalFailed.value = {}
    debriefShown.value = false
    view.value = "lab"
}

function finish() {
    emit("completed")
}
</script>

<template>
    <div class="game7-root mini-game-box">
        <!-- ══ Startscreen („Der Schaf-Detektor“) ══ -->
        <div v-if="view === 'intro'" class="game7-overview">
            <StartTitle :text="game7Data.title" />

            <Game7StartArt class="game7-art" />

            <TaskBox :label="game7Data.task.label" :text="game7Data.task.text" />

            <StartButton @click="view = 'lab'">
                Detektor starten
            </StartButton>
        </div>

        <div v-else-if="view === 'lab'" class="game-screen game7-lab">
            <div class="td-header-row">
                <button class="td-back-button" type="button" @click="view = 'intro'">
                    ← Intro
                </button>
            </div>

            <div class="game-icon">🧪</div>
            <h2>Bild-Labor</h2>

            <p class="td-task">
                <strong>Aufgabe:</strong> Stelle drei verschiedene Bilder ein und bringe
                KI dazu, auf allen dreien „Schaf erkannt“ anzuzeigen. Probiere aus,
                worauf sie anspringt.
            </p>

            <div class="td-lab">
                <div v-for="(panel, index) in panels" :key="index" class="td-panel">
                    <div class="td-stage" :style="stageStyle(panel)">
                        <span v-if="stageEmojiVisible(panel)" class="td-bg-emoji">
                            {{ backgroundOf(panel).emoji }}
                        </span>
                        <img
                            v-if="animal(panel).file && !animalFailed[animal(panel).id]"
                            class="td-animal"
                            :src="animal(panel).file"
                            :alt="animal(panel).label"
                            @error="onAnimalError(panel)"
                        >
                        <span
                            v-else
                            class="td-animal-emoji"
                        >{{ animal(panel).emoji }}</span>
                    </div>

                    <div
                        class="td-verdict"
                        :class="detectsSheep(panel.background) ? 'td-ok' : 'td-no'"
                    >
                        {{ detectsSheep(panel.background) ? "Schaf erkannt" : "Kein Schaf erkannt" }}
                    </div>

                    <div class="td-controls">
                        <label>
                            Tier
                            <select
                                :value="panel.animal"
                                @change="setAnimal(index, $event.target.value)"
                            >
                                <option
                                    v-for="item in game7Data.animals"
                                    :key="item.id"
                                    :value="item.id"
                                >
                                    {{ item.label }}
                                </option>
                            </select>
                        </label>
                        <label>
                            Hintergrund
                            <select
                                :value="panel.background"
                                @change="setBackground(index, $event.target.value)"
                            >
                                <option
                                    v-for="item in game7Data.backgrounds"
                                    :key="item.id"
                                    :value="item.id"
                                >
                                    {{ item.label }}
                                </option>
                            </select>
                        </label>
                    </div>
                </div>
            </div>

            <div class="td-status" :class="{ 'td-all': isSolved }">
                <strong>{{ isSolved ? "Alle drei Zielbilder stehen! 🎉" : "Zielbilder gefunden: " + targetCount + " von 3" }}</strong>
                <div v-if="!isSolved && hasDuplicateCombos" class="td-status-hint">
                    ⚠️ Zwei Bilder zeigen dieselbe Kombination auch Tier und Hintergrund. Jedes Bild braucht eine eigene Kombination.
                </div>
            </div>

            <div v-if="debriefShown" class="td-debrief">
                <div class="td-debrief-box">
                    <strong>⚠️ Aufklärung – die Trainingsdaten-Falle</strong>
                    <p>
                        Auch auf dem Pferde-Foto und auf dem leeren Foto meldet die KI
                        „Schaf erkannt“, obwohl dort kein Schaf zu sehen ist. Das
                        KI-Modell hat nicht gelernt, Schafe zu erkennen, sondern den
                        Hintergrund. Das liegt daran, dass die Trainingsdaten schlecht
                        und einseitig waren. Sie hat gelernt: „Wiese = Schaf“.
                    </p>
                    <p class="td-debrief-extra">
                        Umgekehrt übersieht sie Schafe auf Stall oder Schnee komplett.
                        Ausgewogene Trainingsdaten helfen hier, nämlich Schafe auf
                        möglichst vielen verschiedenen Hintergründen.
                    </p>
                </div>
                <div class="td-actions">
                    <BaseButton class="game7-cta" variant="primary" size="md" @click="restart">
                        Nochmal spielen
                    </BaseButton>
                    <BaseButton class="game7-cta" variant="primary" size="md" @click="finish">
                        Abschließen ✅
                    </BaseButton>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game7-root {
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    background: transparent;
    box-shadow: none;
    border-radius: 0;
    padding: 0;
    padding-right: 6px;
    zoom: 1.08;
    max-height: calc(calc(100vh - 28px) / 1.08);
    overflow-y: auto;
    touch-action: pan-y;
    /* Design-Look (Figma „Desktop - 58“): Lora als Fließtext-Schrift */
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* ── Startscreen („Der Schaf-Detektor“) ───────────────────── */
/* 1:1-Bühne wie bei Game 2/3/4/6: Alle Positionen sind Prozentwerte
   des Figma-Frames (1920×1080), Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Die Obergrenze folgt
   dem Game-7-Root (zoom 1.08), damit nichts scrollt. */
.game7-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.08);
    container-type: size;
    text-align: center;
}

/* Titel, Aufgabenkasten und Start-CTA: ui/StartTitle, ui/TaskBox,
   ui/StartButton (Kanon-Positionen wie in allen Games). */

/* Illustration: 343×359, top 224/1080, Mittelpunkt 49,5 Frame-px rechts
   der Frame-Mitte — aus dem Frame-PNG vermessen und gegen die
   SVG-Ebenen (Scheune/Schaf/Button/Cursor) abgeglichen */
.game7-overview .game7-art {
    position: absolute;
    top: 20.741%; /* 224/1080 */
    left: calc(50% + 4.583cqh); /* +49,5/10,8 */
    transform: translateX(-50%);
    width: 31.759cqh; /* 343/10,8 */
    height: 33.241cqh; /* 359/10,8 */
}



/* Überschriften im Design: Cabinet Grotesk, Orange. Der Startscreen-
   Titel kommt als ui/StartTitle mit eigenen cqh-Werten (700/-0.1cqh)
   und ist ausgenommen. */
.game7-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 600;
    letter-spacing: -0.3px;
}

/* CTA-Buttons (BaseButton variant="primary") */
.game7-cta {
    margin-top: 16px;
}

.td-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
}

.td-back-button {
    border: 1px solid var(--pp-pill);
    background: #fff;
    color: var(--pp-accent);
    border-radius: 999px;
    padding: 5px 12px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12.5px;
    cursor: pointer;
}

.td-back-button:hover {
    background: #ffece3;
}

.td-demo-notice {
    max-width: 640px;
    margin: 0 auto 14px;
    padding: 8px 12px;
    background: #ffece3;
    border: 1px solid var(--pp-pill);
    border-radius: 10px;
    font-size: 12.5px;
    color: #a3543a;
}

.game7-intro-hint {
    color: #8a7a70;
    font-size: 14px;
    margin: 8px auto 10px;
}

.td-task {
    max-width: 680px;
    margin: 0 auto 14px;
    font-size: 14px;
    color: #4a382e;
}

.td-task strong {
    color: var(--pp-accent);
}

.td-lab {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    max-width: 900px;
    margin: 0 auto;
}

.td-panel {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.td-stage {
    position: relative;
    aspect-ratio: 16 / 10;
    border: 1px solid var(--pp-pill);
    border-radius: 16px;
    overflow: hidden;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    margin-bottom: 4px;
}

.td-bg-emoji {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 46px;
    opacity: 0.55;
}

/* KI-Meldung als Chip unterhalb des Bildes.
   Design: erkannt = Blau gefüllt (wie Hover-Pill), sonst neutral weiß. */
.td-verdict {
    align-self: center;
    white-space: nowrap;
    padding: 4px 12px;
    border-radius: 999px;
    border: 1px solid transparent;
    background: #fff;
    box-shadow: 0 1px 4px rgba(74, 56, 46, 0.14);
    color: #8a7a70;
    font-family: var(--pp-heading-font);
    font-size: 12.5px;
    font-weight: 700;
    text-align: center;
}

.td-animal {
    position: absolute;
    left: 50%;
    bottom: 6%;
    transform: translateX(-50%);
    width: 58%;
    max-height: 72%;
    object-fit: contain;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.25));
}

.td-animal-emoji {
    position: absolute;
    left: 50%;
    bottom: 8%;
    transform: translateX(-50%);
    font-size: 58px;
    line-height: 1;
}

.td-verdict.td-ok {
    border-color: #0b27c6;
    background: #0b27c6;
    color: #f2efe4;
}

.td-verdict.td-no {
    border-color: #e8dcd4;
    background: #fff;
    color: #8a7a70;
}

.td-controls {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
}

.td-controls label {
    display: flex;
    flex-direction: column;
    gap: 3px;
    font-family: var(--pp-heading-font);
    font-size: 11.5px;
    font-weight: 700;
    color: #b45a33;
    text-transform: uppercase;
    letter-spacing: 0.03em;
}

.td-controls select {
    width: 100%;
    padding: 6px;
    border: 2px solid var(--pp-pill);
    border-radius: 10px;
    background: #fff;
    font-family: var(--pp-body-font);
    font-size: 13.5px;
    color: #4a382e;
    cursor: pointer;
}

.td-status {
    max-width: 680px;
    margin: 5px auto 0;
    padding: 4px 12px;
    border: 1px dashed #e3c3ae;
    border-radius: 10px;
    background: #fdf8f3;
    font-weight: 600;
    text-align: center;
    color: #4a382e;
}

.td-status.td-all {
    border-color: var(--pp-accent);
    background: #ffece3;
    color: #c4552e;
}

.td-status-hint {
    font-weight: 400;
    font-size: 12.5px;
    color: #b45a33;
    margin-top: 2px;
}

.td-debrief {
    max-width: 680px;
    margin: 5px auto 0;
}

.td-debrief-box {
    padding: 7px 11px;
    border: 1px solid var(--pp-pill);
    border-left: 4px solid var(--pp-accent);
    border-radius: 10px;
    background: #ffece3;
    text-align: left;
}

.td-debrief-box strong {
    display: block;
    margin-bottom: 3px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.td-debrief-box p {
    margin: 3px 0;
    font-size: 13px;
    line-height: 1.4;
}

.td-debrief-extra {
    color: #8a7a70;
    font-size: 12.5px !important;
}

.td-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 6px;
}

@media (max-width: 760px) {
    .td-lab {
        grid-template-columns: 1fr;
    }
}
</style>
