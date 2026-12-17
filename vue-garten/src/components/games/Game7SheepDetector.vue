<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import FeedbackToast from "@/components/ui/FeedbackToast.vue"
import TipBox from "@/components/ui/TipBox.vue"
import TipToggle from "@/components/ui/TipToggle.vue"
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

// ------------------------------------------------------------
// Spiellogik: Die simulierte KI schaut nur auf den Hintergrund —
// auf Wiese meldet sie „Schaf erkannt“, egal was (oder wer) drauf
// ist. Gelöst ist das Spiel, wenn drei VERSCHIEDENE Kombinationen
// ein Zielbild ergeben.
// ------------------------------------------------------------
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
    return { backgroundImage: `url("${bg.file}")` }
}

function animal(panel) {
    return game7Data.animals.find((item) => item.id === panel.animal)
}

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

// ------------------------------------------------------------
// Tier-/Ort-Dropdown (Custom-Steuerelement nach Mock 6238):
// weißes „Auswahlfeld“ mit hellem Orangerand, offene Liste mit
// grauem Rand, gewähltes Item mit heller Füllung + oranes ✓.
// Native <select>-s sind nicht gestaltbar (offene Liste), daher
// eigene Liste — ein Dropdown gleichzeitig offen.
// ------------------------------------------------------------
const openSelect = ref(null)

function toggleSelect(key) {
    openSelect.value = openSelect.value === key ? null : key
}

function chooseAnimal(index, animalId) {
    setAnimal(index, animalId)
    openSelect.value = null
}

function chooseBackground(index, backgroundId) {
    setBackground(index, backgroundId)
    openSelect.value = null
}

// ------------------------------------------------------------
// KI-Tipp („KI-Hilfe“, Mock: Outline-Button unten rechts an
// y 942): bewusst nichtssagend (game7Data.kiTip) — die Lektion
// (Hintergrund statt Tier) wird nicht vorweggenommen.
// ------------------------------------------------------------
const tipOpen = ref(false)

function toggleTip() {
    tipOpen.value = !tipOpen.value
    if (tipOpen.value) {
        openSelect.value = null
    }
}

function onDocumentClick(event) {
    const target = event.target
    const inside = (selector) =>
        target instanceof Node &&
        typeof target.closest === "function" &&
        target.closest(selector)
    // Klicks im Dropdown bzw. am Tipp schließen das jeweils andere nicht mit.
    if (inside(".g7-select") || inside(".tip-toggle, .g7-tip-pop")) return
    openSelect.value = null
    tipOpen.value = false
}

function onDocumentKeydown(event) {
    if (event.key === "Escape") {
        openSelect.value = null
        tipOpen.value = false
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

watch(isSolved, () => {
    openSelect.value = null
})

function restart() {
    panels.value = game7Data.panels.map((panel) => ({ ...panel }))
    view.value = "lab"
    openSelect.value = null
    tipOpen.value = false
}

function finish() {
    emit("completed")
}
</script>

<template>
    <div class="game7-root mini-game-box game-root">
        <!-- ══ Startscreen („Der Schaf-Detektor“) ══ -->
        <div v-if="view === 'intro'" class="game7-overview">
            <StartTitle :text="game7Data.title" />

            <Game7StartArt class="game7-art" />

            <TaskBox :label="game7Data.task.label" :text="game7Data.task.text" />

            <StartButton @click="view = 'lab'">
                Detektor starten
            </StartButton>
        </div>

        <!-- ══ Bild-Labor ══
             1:1-Bühne nach Mock figcraft://node/6238 (1920×1080):
             orangefarbene Headline oben, drei Fotos (340×381, Radius 28)
             mit Tier-Cutout, je zwei Dropdown-Pillen (Tier/Ort, 139×49),
             Feedback-Pille unter jedem Foto (blau = „Schaf erkannt“,
             grau = „kein Schaf erkannt“), Fortschrittspille unten mittig
             (#fff7e3, Radius 40) und „KI-Hilfe“ unten rechts. ══ -->
        <div v-else-if="view === 'lab'" class="game7-stage game7-lab">
            <button type="button" class="game7-back" @click="view = 'intro'">
                ← zur Intro
            </button>

            <h2 class="game7-headline">Stelle drei verschiedene Bilder ein und bringe KI dazu, auf allen dreien „Schaf erkannt“ anzuzeigen.</h2>

            <div
                v-for="(panel, index) in panels"
                :key="index"
                class="g7-panel"
                :class="'g7-panel-' + index"
            >
                <!-- Foto (340×381, Radius 28) mit Tier-Cutout -->
                <div class="g7-photo" :style="stageStyle(panel)">
                    <img
                        v-if="panel.animal !== 'kein'"
                        class="g7-animal"
                        :class="'g7-animal-' + panel.animal"
                        :src="animal(panel).file"
                        :alt="animal(panel).label"
                    >
                </div>

                <!-- KI-Meldung (Mock: Outline-Pille, blau/grau) -->
                <div
                    class="g7-verdict"
                    :class="detectsSheep(panel.background) ? 'ok' : 'no'"
                >
                    {{ detectsSheep(panel.background) ? "Schaf erkannt" : "kein Schaf erkannt" }}
                </div>

                <!-- Tier + Ort (Mock: zwei Auswahlfelder 139×49) -->
                <div class="g7-controls">
                    <div
                        class="g7-select"
                        :class="{ open: openSelect === 'a' + index }"
                    >
                        <button
                            type="button"
                            class="g7-select-control"
                            :aria-expanded="openSelect === 'a' + index"
                            aria-label="Tier wählen"
                            @click="toggleSelect('a' + index)"
                        >
                            <span class="g7-select-value">{{ animal(panel).label }}</span>
                            <svg class="g7-select-chevron" viewBox="0 0 22 11" aria-hidden="true">
                                <path d="M2 1.5 L11 8.5 L20 1.5" />
                            </svg>
                        </button>
                        <ul v-if="openSelect === 'a' + index" class="g7-select-list">
                            <li v-for="item in game7Data.animals" :key="item.id">
                                <button
                                    type="button"
                                    class="g7-option"
                                    :class="{ selected: item.id === panel.animal }"
                                    @click="chooseAnimal(index, item.id)"
                                >
                                    <span class="g7-option-name">{{ item.label }}</span>
                                    <span
                                        v-if="item.id === panel.animal"
                                        class="g7-option-check"
                                        aria-hidden="true"
                                    >✓</span>
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div
                        class="g7-select"
                        :class="{ open: openSelect === 'b' + index }"
                    >
                        <button
                            type="button"
                            class="g7-select-control"
                            :aria-expanded="openSelect === 'b' + index"
                            aria-label="Hintergrund wählen"
                            @click="toggleSelect('b' + index)"
                        >
                            <span class="g7-select-value">{{ game7Data.backgrounds.find((item) => item.id === panel.background).label }}</span>
                            <svg class="g7-select-chevron" viewBox="0 0 22 11" aria-hidden="true">
                                <path d="M2 1.5 L11 8.5 L20 1.5" />
                            </svg>
                        </button>
                        <ul v-if="openSelect === 'b' + index" class="g7-select-list">
                            <li v-for="item in game7Data.backgrounds" :key="item.id">
                                <button
                                    type="button"
                                    class="g7-option"
                                    :class="{ selected: item.id === panel.background }"
                                    @click="chooseBackground(index, item.id)"
                                >
                                    <span class="g7-option-name">{{ item.label }}</span>
                                    <span
                                        v-if="item.id === panel.background"
                                        class="g7-option-check"
                                        aria-hidden="true"
                                    >✓</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Doppel-Bild-Warnung (Kanon-Toast, räumt sich auf, sobald
                 die Kombinationen wieder verschieden sind) -->
            <div v-if="hasDuplicateCombos && !isSolved" class="g7-toast-slot">
                <FeedbackToast
                    kind="fail"
                    text="Zwei Bilder zeigen dieselbe Kombination — jedes Bild braucht eine eigene Kombination aus Tier und Hintergrund."
                />
            </div>

            <!-- Gelöst: Kanon-Toast (ui/FeedbackToast in Originalgröße,
                 Mock „Rectangle 54“: 370×49 an y 864) meldet „Alle 3
                 Zielbilder gefunden!“ — der Weiter-Button steht separat
                 in der CTA-Reihe (Nutzer: Button-Komponente statt
                 handgerolltem Button im Toast, Auflösung bleibt
                 eigener View) -->
            <div v-if="isSolved" class="g7-toast-slot">
                <FeedbackToast
                    kind="ok"
                    text="Alle 3 Zielbilder gefunden!"
                />
            </div>

            <BaseButton
                v-if="isSolved"
                class="g7-solved-cta"
                variant="primary"
                size="md"
                @click="view = 'reflection'"
            >
                Zur Auflösung
            </BaseButton>

            <!-- Fortschritt (Mock „Rectangle 54“: 284×49, Radius 40,
                 #fff7e3, unten mittig an y 976 — nur ungelöst sichtbar;
                 gelöst übernehmen Toast + Button die Anzeige) -->
            <div v-if="!isSolved" class="g7-progress">
                {{ targetCount + " von 3 Zielbildern gefunden" }}
            </div>

            <!-- KI-Hilfe (Mock: Outline-Button 173×79 unten rechts an
                 y 942) + Bubble, die nach oben aufklappt -->
            <div class="g7-tip-row">
                <TipToggle :open="tipOpen" @click="toggleTip" />
                <TipBox
                    v-if="tipOpen"
                    class="g7-tip-pop"
                    :text="game7Data.kiTip"
                />
            </div>
        </div>

        <!-- ══ Reflexion (Mock figcraft://node/5423): Zettel mit Pin und
             „Merke dir“-Text — direkt nach dem Lösen gezeigt (Nutzer:
             „Auflösung: Die Trainingsdaten-Falle“-Screen entfernt). ══ -->
        <div v-else-if="view === 'reflection'" class="game7-stage game7-reflection">
            <h2 class="g7-reflection-headline">Reflexion</h2>

            <!-- Zettel mit Pin (Mock-Vektorgrafik, als SVG exportiert);
                 der Text sitzt wie im Mock auf dem Blatt -->
            <div class="g7-note">
                <img
                    class="g7-note-art"
                    src="/images/game7/zettel.svg"
                    alt=""
                    aria-hidden="true"
                >
                <div class="g7-note-text">
                    <p>
                        Merke dir:<br>
                        Die KI erkennt auch auf Bildern ohne Schaf ein Schaf,
                        wenn eine Wiese zu sehen ist. Sie hat also den
                        Hintergrund statt des Tieres gelernt. Schafe auf Schnee
                        oder im Stall übersieht sie dagegen.
                    </p>
                    <p>
                        Der Grund dafür ist, dass die Trainingsdaten einseitig
                        waren. Ausgewogene Trainingsdaten mit Schafen auf
                        unterschiedlichen Hintergründen helfen, das zu
                        vermeiden.
                    </p>
                </div>
            </div>

            <div class="g7-reflection-actions">
                <BaseButton
                    class="g7-restart-btn"
                    variant="pill"
                    @click="restart"
                >
                    Nochmal spielen
                </BaseButton>
                <BaseButton
                    class="g7-finish-btn"
                    variant="primary"
                    @click="finish"
                >
                    Abschließen
                </BaseButton>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game7-root {
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
       Layout/Gerüst (zoom, Höhe, Abstände) kommt aus .game-root. */
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* h2-Look für Spielinhalte — der Startscreen-Titel kommt als
   ui/StartTitle mit eigenen cqh-Werten und ist ausgenommen. */
.game7-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 700;
    letter-spacing: -0.3px;
}

/* ── Startscreen („Der Schaf-Detektor“) ───────────────────── */
/* 1:1-Bühne wie bei Game 2/3: Alle Positionen sind Prozentwerte
   des Figma-Frames (1920×1080), Maße und Typografie hängen an cqh
   (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px). Die Obergrenze
   folgt dem game-root-Zoom (1.12), damit nichts scrollt. */
.game7-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.12);
    container-type: size;
    text-align: center;
}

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

/* CTA-Buttons (BaseButton variant="primary") */
.game7-cta {
    margin-top: 16px;
}

/* ── Bild-Labor ───────────────────────────────────────────── */
/* 1:1-Bühne nach Mock figcraft://node/6238 (1920×1080): Palette
   aus dem Mock — #ffffff (Bühne/Felder), #332c29 (Lora-Text),
   #f69775 (Dropdown-Rand), #a6a6a6 (offene Liste + graue Pille),
   #0b27c6 (blaue „Schaf erkannt“-Pille), #fff7e3 (Fortschritt),
   #ffe4d5 (gewähltes Item) — das Orange ist als --pp-accent
   #e0673c vereinheitlicht (Nutzer-Entscheid 11/2026). */

.game7-lab,
.game7-reflection {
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
.game7-back {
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
   zentriert ab y 76 — Kanon-Position wie Game 2/3) */
.game7-headline {
    position: absolute;
    top: 7.037cqh; /* 76/10,8 */
    left: 14.074cqh; /* 152/10,8 */
    width: 149.63cqh; /* 1616/10,8 */
    margin: 0;
    text-align: center;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 2.778cqh; /* 30/10,8 */
    line-height: 1.35; /* Mock-Zeile 135 % */
    letter-spacing: -0.102cqh; /* Mock −1,1 px */
    color: var(--pp-accent);
}

/* Foto-Panel-Spalte (Mock: Fotos 340×381 an y 198; x 424/790/1156) */
.g7-panel {
    position: absolute;
    top: 18.333cqh; /* 198/10,8 */
    width: 31.481cqh; /* 340/10,8 */
}

.g7-panel-0 { left: 39.259cqh; } /* 424/10,8 */
.g7-panel-1 { left: 73.148cqh; } /* 790/10,8 */
.g7-panel-2 { left: 107.037cqh; } /* 1156/10,8 */

/* Foto (Mock: Radius 28,3) — Basisfoto füllt die Fläche, das Tier
   liegt als Cutout darüber. */
.g7-photo {
    position: relative;
    width: 100%;
    height: 35.278cqh; /* 381/10,8 */
    border-radius: 2.623cqh; /* 28,3/10,8 */
    overflow: hidden;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}

/* Tier-Cutout: Die PNGs (500×800) tragen das Motiv mittig mit
   Rand (Schaf: Motiv y 55–92 %, Pferd: y 42–83 % der Canvas-Höhe —
   vermessen). Höhen/Boden-Offsets rechnen den Cutout an die
   Mock-Position — vom Mock-Ausmaß mehrfach vom Nutzer verkleinert:
   Schaf ≈ 34 % Foto-Höhe, Füße leicht über der Unterkante; Pferd
   ≈ 64 % Foto-Höhe, Füße auf der Unterkante. */
.g7-animal {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: auto;
    object-fit: contain;
    filter: drop-shadow(0 0.37cqh 0.56cqh rgba(0, 0, 0, 0.25));
}

.g7-animal-schaf {
    height: 94%; /* Motiv ≈ 34 % Foto-Höhe (Nutzer: noch etwas kleiner) */
    bottom: 2.51cqh; /* Füße bleiben an der alten Stelle über der Unterkante */
}

.g7-animal-pferd {
    height: 155%; /* Motiv ≈ 64 % Foto-Höhe (Nutzer: noch etwas kleiner) */
    bottom: -9.3cqh; /* Füße auf der Unterkante */
}

/* KI-Meldung (Mock: Outline-Pille 40 hoch, Radius 100 — blau
   „Schaf erkannt“, grau „kein Schaf erkannt“, je 16 px unter dem
   Foto, horizontal zentriert) */
.g7-verdict {
    display: flex;
    align-items: center;
    width: fit-content;
    height: 3.704cqh; /* 40/10,8 */
    margin: 1.481cqh auto 0; /* 16/10,8 nach dem Foto */
    padding: 0 1.481cqh; /* 16/10,8 (Mock: 146/114) */
    border: 0.093cqh solid transparent; /* 1 px */
    border-radius: 999px;
    background: #ffffff;
    font-family: var(--pp-heading-font);
    font-size: 1.667cqh; /* 18/10,8 */
    font-weight: 700;
    line-height: 1;
    white-space: nowrap;
}

.g7-verdict.ok {
    border-color: #0b27c6;
    color: #0b27c6;
}

.g7-verdict.no {
    border-color: #a6a6a6;
    color: #a6a6a6;
}

/* Dropdown-Paar (Mock: 139×49, Radius 16, 20 px Lücke, 33 px
   unter der Meldung, um 21 px gegenüber dem Foto eingerückt —
   als zentriertes Paar automatisch getroffen) */
.g7-controls {
    display: flex;
    justify-content: center;
    gap: 1.852cqh; /* 20/10,8 */
    margin-top: 3.056cqh; /* 33/10,8 nach der Meldung */
}

/* ── Dropdown: weißes „Auswahlfeld“ mit hellem Orangerand ──
   (Mock: strokes #F69775, Radius 16 — das Gewicht-Feld fehlt im
   Export; 2 px Mock-äquivalent halten es auf jeder Bühnengröße
   sichtbar). Die offene Liste folgt dem Mock: weißes Panel mit
   grauem Rand, gewähltes Item var(--pp-pill-selected) #ffe4d5 +
   oranes ✓, übrige Items in derselben Lora-Typo. Kein Fill beim
   Hovern auf dem Control (Nutzer-Regel aus Game 2).
   Typo 24 px wie Game 2 (Nutzer) — dafür ist das Feld über die
   Mock-Breite (139) auf 160 px gewachsen; das Paar füllt damit
   exakt die Foto-Breite (340 px). */
.g7-select {
    position: relative;
    width: 14.815cqh; /* 160/10,8 */
}

.g7-select-control {
    display: flex;
    align-items: center;
    width: 100%;
    height: 4.537cqh; /* 49/10,8 */
    padding: 0 0.741cqh 0 1.481cqh; /* links 16 (Mock-Text inset), rechts 8 — „Kein Tier" muss passen */
    border: 0.185cqh solid #f69775; /* Mock-Rand, 2 px auf 1080 */
    border-radius: 1.481cqh; /* 16/10,8 (Mock corners radii) */
    background: #ffffff;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
}

.g7-select-value {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 2.222cqh; /* 24/10,8 — wie Game 2 (Lora Semi Bold) */
    font-weight: 600;
    color: #332c29;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* Chevron (Mock-Vektor „Auswahl öffnen": 12×6, orangefarbene
   Kontur 1,68 px — auf den 22×11-ViewBox hochgerechnet = 3) */
.g7-select-chevron {
    flex: 0 0 auto;
    width: 1.111cqh; /* 12/10,8 */
    height: 0.556cqh; /* 6/10,8 */
    margin-left: 0.556cqh; /* 6/10,8 */
    fill: none;
    stroke: var(--pp-accent);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 0.15s ease;
}

.g7-select.open .g7-select-chevron {
    transform: rotate(180deg);
}

/* Offene Liste (Mock „Optionen": weiß, Rand #a6a6a6, Radius 16,
   9 px unter dem Feld; Optionen 47 hoch, Radius 11, 2 px Lücke).
   Sie schwebt über dem Foto — max-height fängt Font-Varianten ab.
   4 px breiter als das Control, damit „Kein Tier“ + ✓ bei 24 px
   in die gewählte Zeile passen (Nutzer-Typo wie Game 2). */
.g7-select-list {
    position: absolute;
    top: calc(100% + 0.833cqh); /* 9/10,8 */
    left: -0.37cqh; /* ±4/10,8 über das Control hinaus */
    right: -0.37cqh;
    z-index: 40;
    margin: 0;
    padding: 0.648cqh; /* 7/10,8 */
    display: flex;
    flex-direction: column;
    gap: 0.185cqh; /* 2/10,8 */
    list-style: none;
    background: #ffffff;
    border: 0.093cqh solid #a6a6a6; /* 1 px */
    border-radius: 1.481cqh; /* 16/10,8 */
    box-shadow: 0 0.926cqh 2.778cqh rgba(74, 56, 46, 0.16);
    max-height: 31.5cqh;
    overflow-y: auto;
}

.g7-option {
    display: flex;
    align-items: center;
    gap: 0.741cqh; /* 8/10,8 */
    width: 100%;
    height: 4.352cqh; /* 47/10,8 */
    padding: 0 0.556cqh; /* 6/10,8 — Platz für Name + ✓ bei 24 px */
    border: none;
    border-radius: 1.019cqh; /* 11/10,8 */
    background: transparent;
    font-family: inherit;
    line-height: 1;
    text-align: left;
    cursor: pointer;
}

.g7-option:hover:not(.selected) {
    background: var(--pp-cream);
}

.g7-option.selected {
    background: var(--pp-pill-selected); /* Mock #ffe4d5 */
}

.g7-option-name {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 2.222cqh; /* 24/10,8 — wie Game 2 (Lora Semi Bold) */
    font-weight: 600;
    color: #332c29;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.g7-option-check {
    flex: 0 0 auto;
    font-size: 2.222cqh; /* 24/10,8 — wie die List-Typo */
    font-weight: 700;
    color: var(--pp-accent);
}

/* Doppel-Bild-Warnung und Erfolgs-Toast: Kanon-Toast an y 864
   (Mock „Rectangle 54“), zentriert */
.g7-toast-slot {
    position: absolute;
    top: 80cqh; /* 864/10,8 */
    left: 50%;
    transform: translateX(-50%);
    z-index: 45;
    white-space: nowrap;
}

/* Fortschritt (Mock „Rectangle 54“: 284×49, Radius 40, #fff7e3,
   unten mittig an y 976 — nur ungelöst sichtbar; gelöst übernehmen
   Toast + Button die Anzeige. Typo wie der Kanon-Toast: Lora
   Medium 27 px — Nutzer: „Schriftgröße angepasst“) */
.g7-progress {
    position: absolute;
    top: 90.37cqh; /* 976/10,8 */
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 26.296cqh; /* 284/10,8 */
    height: 4.537cqh; /* 49/10,8 */
    padding: 0 2.222cqh; /* 24/10,8 */
    border-radius: 999px;
    background: #fff7e3;
    font-size: 2.5cqh; /* 27/10,8 — wie ui/FeedbackToast */
    font-weight: 500; /* Lora Medium */
    line-height: 1.2;
    color: #2b2b2b;
    white-space: nowrap;
    box-sizing: border-box;
}

/* KI-Hilfe (ui/TipToggle, Mock: Outline-Button 173×79 unten rechts
   an y 942) + Bubble, die nach oben aufklappt — Kanon-Platz wie
   Game 2/3/8. */
.g7-tip-row {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    right: 5cqh; /* (1920−1866)/10,8 */
}

.g7-tip-pop {
    position: absolute;
    bottom: calc(100% + 0.9cqh);
    right: 0;
    z-index: 40;
    width: 51.85cqh; /* 560/10,8 */
}

/* ── Erfolgs-Anzeige (gelöst) ─────────────────────────────── */
/* Grüner Kanon-Toast: ui/FeedbackToast in Originalgröße (Lora
   Medium 27 px = 2,5cqh, Füllung #DCFCE7, eigene Animation) — der
   Text „Alle 3 Zielbilder gefunden!“ bestimmt die Breite (Mock:
   370×49). Der Weiter-Button ist eine echte BaseButton (Nutzer),
   auf Mock-Maße gebracht: „Weiter-Schaltflächen“-Instanz 250×79
   an y 942, Label Cabinet Grotesk Bold 28 px. Zentrierung über
   left/right + margin statt translateX — sonst überschreibt der
   Hover-Lift der BaseButton (transform: translateY) die
   Zentrierung und der Button springt zur Seite (Nutzer 12/2026). */
.game7-lab :deep(.g7-solved-cta) {
    position: absolute;
    top: 87.222cqh; /* 942/10,8 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    height: 7.315cqh; /* 79/10,8 */
    padding: 0 3.704cqh; /* 40/10,8 — Label 170 px in 250 px Breite */
    border-radius: 999px;
    font-size: 2.593cqh; /* 28/10,8 */
    z-index: 45;
}

/* ── Reflexions-View ─────────────────────────────────────── */
/* Mock 5423: Große orange Headline, Zettel mit Pin (Mock-Vektor-
   grafik, aus dem Mock als SVG konvertiert) mit „Merke dir“-Text,
   darunter „Nochmal spielen“ (Outline) + „Abschließen“ (gefüllt). */
.g7-reflection-headline {
    position: absolute;
    top: 6.25cqh; /* 67,5/10,8 — Mock-Textbox */
    left: 14.074cqh; /* 152/10,8 */
    width: 149.63cqh; /* 1616/10,8 */
    margin: 0;
    text-align: left; /* Mock: Textbox links bei x 152 */
    font-size: 5cqh; /* 54/10,8 */
    line-height: 1.2; /* Mock 120 % */
    letter-spacing: -0.02em; /* Mock −2 % */
}

/* Zettel (Mock „zettel-pin 1“: 1030×800 an 445/140) mit Textblock
   (Mock: 821 breit an 566/368 — auf dem Blatt linksbündig) */
.g7-note {
    position: absolute;
    top: 12.963cqh; /* 140/10,8 */
    left: 41.204cqh; /* 445/10,8 */
    width: 95.37cqh; /* 1030/10,8 */
    height: 74.074cqh; /* 800/10,8 */
}

.g7-note-art {
    display: block;
    width: 100%;
    height: 100%;
}

.g7-note-text {
    position: absolute;
    top: 21.111cqh; /* 228/10,8 — 368−140 */
    left: 11.204cqh; /* 121/10,8 — 566−445 */
    width: 76.02cqh; /* 821/10,8 */
    text-align: left;
    font-size: 2.778cqh; /* 30/10,8 */
    line-height: 1.5; /* Mock 150 % */
    letter-spacing: -0.011em; /* Mock −1,1 % */
    color: #332c29;
}

.g7-note-text p {
    margin: 0;
}

.g7-note-text p + p {
    margin-top: 4.167cqh; /* 45/10,8 — Mock-Leerzeile */
}

/* Aktions-Reihe (Mock: y 945, Paar zentriert, 23 px Lücke):
   „Nochmal spielen“ mit oranger Outline (Mock: Füllung aus,
   Kontur #e56837), „Abschließen“ gefüllt — beide Weiter-
   Schaltflächen-Maße: 79 hoch, Label Cabinet Grotesk Bold 28 px. */
.g7-reflection-actions {
    position: absolute;
    top: 87.5cqh; /* 945/10,8 */
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 2.13cqh; /* 23/10,8 */
}

.game7-reflection :deep(.g7-restart-btn),
.game7-reflection :deep(.g7-finish-btn) {
    height: 7.315cqh; /* 79/10,8 */
    border-radius: 999px;
    font-size: 2.593cqh; /* 28/10,8 */
}

.game7-reflection :deep(.g7-restart-btn) {
    padding: 0 3.98cqh; /* 43/10,8 — Label 201 px in 287 */
    border: 0.185cqh solid var(--pp-accent);
    color: var(--pp-accent);
}

.game7-reflection :deep(.g7-restart-btn:hover:not(:disabled)) {
    background: var(--pp-accent);
    color: #ffffff;
}

.game7-reflection :deep(.g7-finish-btn) {
    padding: 0 3.704cqh; /* 40/10,8 — Label 150 px in 230 */
}
</style>
