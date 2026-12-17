<script setup>
// Trainingsdaten-Info-Panorama: ersetzt im TopicModal (Große Ansicht,
// Thema 7 „Trainingsdaten“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“
// durch das FigCraft-Design „Trainingsdaten“ (Node 12855, 6809×1080,
// Hintergrund #F2EFE4). Gelb markierte Begriffe („KI-Modelle“, „KI-Modells“)
// öffnen per Klick eine Erklär-Box nach dem Tokens-Dropdown-Design (Node
// 6539: gelbe Box #FFCC73 mit ✕ oben rechts); die Begriffe/Erklärungen
// stammen aus „Dropdown-Begriffe_erklaerung“. Klick irgendwohin (oder ✕)
// schließt die Box. Wie bei Halluzination übernimmt die Box die Farbe des
// Marker-Balkens (hier beide gelb).
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 6809
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/trainingsdaten-panorama/trainings-welle.svg", import.meta.url).href
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgBuch = new URL("@/assets/trainingsdaten-panorama/trainings-buch.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/trainingsdaten-panorama/trainings-maskottchen.png", import.meta.url).href
const imgMuell = new URL("@/assets/trainingsdaten-panorama/trainings-muell.png", import.meta.url).href
const imgLederhose = new URL("@/assets/trainingsdaten-panorama/trainings-lederhose.png", import.meta.url).href

const wrap = ref(null)
const scale = ref(1)
const canvasStyle = computed(() => ({ transform: `scale(${scale.value})` }))

function updateScale() {
    const element = wrap.value
    if (!element) return
    scale.value = Math.max(0.2, element.clientHeight / DESIGN_H)
}

// ResizeObserver statt window-resize: Die Sektion ist im kleinen Overlay
// display:none (Höhe 0) und bekommt ihre echte Größe erst beim Aufklappen —
// der Observer feuert dann und skaliert den Canvas korrekt.
let resizeObserver = null

// ---- Begriffs-Dropdowns (Design Node 6539, wie Tokens) --------------------
// Beide Marker im Mock sind gelb (#FFCC73) → beide Boxen gelb. Beide
// Begriffe sind Formen von „KI-Modell“ und teilen sich die Erklärung aus
// der Begriffs-Datei. Box-Regel: klappt an der Marker-Unterkante auf und
// deckt den Absatz des Begriffs in der Breite ab (+20px je Seite);
// z-index 30 hält sie über allen Textblöcken.
const openTerm = ref(null)

const terms = {
    kiModell: {
        marker: "yellow",
        box: { left: 88, top: 518, width: 639 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Ein KI-Modell ist ein Computerprogramm, das mit großen Datenmengen trainiert wurde, um bestimmte Aufgaben zu lösen. Dazu gehören beispielsweise Sprachmodelle, die Texte generieren, und Bildmodelle, die Bilder erzeugen.",
    },
    kiModell2: {
        marker: "yellow",
        box: { left: 4230, top: 612, width: 816 },
        pad: { top: 36, right: 40, bottom: 36, left: 36 },
        fontSize: 35,
        fontWeight: 600,
        text: "Ein KI-Modell ist ein Computerprogramm, das mit großen Datenmengen trainiert wurde, um bestimmte Aufgaben zu lösen. Dazu gehören beispielsweise Sprachmodelle, die Texte generieren, und Bildmodelle, die Bilder erzeugen.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".td-term, .td-pop")) return
    openTerm.value = null
}

onMounted(() => {
    updateScale()
    resizeObserver = new ResizeObserver(updateScale)
    if (wrap.value) resizeObserver.observe(wrap.value)
    document.addEventListener("pointerdown", onDocPointerDown)
})
onBeforeUnmount(() => {
    if (resizeObserver) resizeObserver.disconnect()
    document.removeEventListener("pointerdown", onDocPointerDown)
})
</script>

<template>
    <div ref="wrap" class="td-wrap" data-node-id="12855" data-name="Trainingsdaten (Bereich 01+02)">
        <div class="td-canvas" :style="canvasStyle">
            <!-- 13162 Vector 30 (Welle, SVG-Export mit Stroke-Überstand) -->
            <img
                class="abs"
                style="left: 391.7px; top: -75.7px; width: 6635.134px; height: 1141.239px"
                :src="imgWelle"
                alt=""
                data-node-id="13162"
            />
            <!-- 13160 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="13160"
            />
            <!-- 13158 Titel -->
            <h1 class="abs td-heading" style="left: 108px; top: 269px" data-node-id="13158">Trainingsdaten</h1>
            <!-- 13159 Intro-Text mit Begriffen „KI-Modelle“ (gelb); Umbruch
                 nach „die“ wie im Mock -->
            <p class="abs td-body" style="left: 108px; top: 425px; width: 599px" data-node-id="13159">
                Trainingsdaten sind Daten, die<br />verwendet werden, um
                <button
                    type="button"
                    :class="['td-term', 'term-30', 'mark-' + terms.kiModell.marker]"
                    :aria-expanded="openTerm === 'kiModell'"
                    @click="toggleTerm('kiModell')"
                >KI-Modelle</button>
                zu trainieren. Es handelt sich dabei unter anderem um Sammlungen von Texten,
                Bildern und Videos.
            </p>

            <!-- 12856 Buch-Illustration -->
            <img
                class="abs"
                style="left: 1140px; top: 104px; width: 500px; height: 500px"
                :src="imgBuch"
                alt="Illustration: Offenes Buch"
                data-node-id="12856"
            />
            <!-- 13166 Beispiel-Titel -->
            <h1 class="abs td-heading" style="left: 1264px; top: 85px" data-node-id="13166">Beispiel</h1>
            <!-- 13169 Schulbücher-Vergleich -->
            <p class="abs td-body" style="left: 1112px; top: 517px; width: 574px" data-node-id="13169">
                Trainingsdaten sind die „Schulbücher“ und Übungsaufgaben, mit denen eine KI
                lernt, also das Lernmaterial
            </p>

            <!-- 13513 Maskottchen (neutral) -->
            <img
                class="abs"
                style="left: 2084px; top: 590px; width: 446px; height: 446px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen"
                data-node-id="13513"
            />
            <!-- 13165 Sprechblase über dem Maskottchen (Ecke unten links eckig) -->
            <div
                class="abs td-bubble"
                style="left: 2372.57px; top: 190.58px; width: 517.14px; height: 391px"
                data-node-id="13165"
            ></div>
            <!-- 13167 Blasentext (GPT-4-Beispiel) -->
            <p class="abs td-body" style="left: 2438px; top: 243px; width: 386px" data-node-id="13167">
                Große Sprachmodelle wie GPT-4 verwenden Billionen von Wörtern aus Büchern,
                Artikeln und Internetseiten als Trainingsdaten, um Kontexte und Bedeutungen
                zu verstehen.
            </p>

            <!-- 13170 Müll-Text -->
            <p class="abs td-body" style="left: 3193px; top: 198px; width: 591px" data-node-id="13170">
                Künstliche Intelligenz ist nur so "smart" wie die Daten, mit denen sie
                trainiert wurde. Hier gilt: Müll rein, Müll raus.
            </p>
            <!-- 13381 Müllbeutel-Illustration -->
            <img
                class="abs"
                style="left: 3209px; top: 301px; width: 500px; height: 500px"
                :src="imgMuell"
                alt="Illustration: Müllbeutel"
                data-node-id="13381"
            />

            <!-- 13164 starker Text mit Begriff „KI-Modells“ (gelb) -->
            <p class="abs td-body-strong" style="left: 4250px; top: 507px; width: 776px" data-node-id="13164">
                Trainingsdaten sind das Fundament eines erfolgreichen
                <button
                    type="button"
                    :class="['td-term', 'term-45', 'mark-' + terms.kiModell2.marker]"
                    :aria-expanded="openTerm === 'kiModell2'"
                    @click="toggleTerm('kiModell2')"
                >KI-Modells</button>. Ihre Qualität, Vielfalt und Menge bestimmen, wie gut es
                performt. Ein KI-Modell kann nur Muster und Zusammenhänge lernen, die in den
                Trainingsdaten enthalten sind.
            </p>

            <!-- 13161 starker Text (einseitige Daten) -->
            <p class="abs td-body-strong" style="left: 5456px; top: 139px; width: 746px" data-node-id="13161">
                Sind die Trainingsdaten unvoll-ständig, fehlerhaft oder einseitig, kann das
                zu falschen oder diskriminierenden Ergebnissen führen. Denn KI übernimmt auch
                gesellschaftliche Vorurteile, die in den Daten stecken.
            </p>
            <!-- 13171 Lederhose-Illustration -->
            <img
                class="abs"
                style="left: 5677px; top: 512px; width: 500px; height: 500px"
                :src="imgLederhose"
                alt="Illustration: Lederhose"
                data-node-id="13171"
            />
            <!-- 13168 Oktoberfest-Vergleich -->
            <p class="abs td-body" style="left: 6131px; top: 608px; width: 472px" data-node-id="13168">
                Das ist so, als würde jemand Deutschland nur vom Oktoberfest kennen und
                deshalb denken, dass alle Deutschen Tracht tragen und Brezeln essen.
            </p>

            <!-- Erklärungs-Dropdowns (Design Node 6539, wie Tokens): Box in der
                 Marker-Farbe, öffnet sich per Klick nach unten, ✕ oder Klick
                 daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="td-pop">
                    <div
                        v-if="openTerm === key"
                        :class="['abs', 'td-pop', 'pop-' + term.marker]"
                        :style="{
                            left: term.box.left + 'px',
                            top: term.box.top + 'px',
                            width: term.box.width + 'px',
                            paddingTop: term.pad.top + 'px',
                            paddingRight: term.pad.right + 'px',
                            paddingBottom: term.pad.bottom + 'px',
                            paddingLeft: term.pad.left + 'px',
                            fontSize: term.fontSize + 'px',
                            fontWeight: term.fontWeight,
                        }"
                        :data-name="'Dropdown ' + key"
                    >
                        <button
                            type="button"
                            class="td-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="td-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.td-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 12855) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.td-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 6809px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.td-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.td-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.td-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase über dem Maskottchen: weiße Fläche, oranger Rand, eckige
   Ecke unten links (Node 13165, zeigt aufs Maskottchen — wie Halluzination). */
.td-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, farbiger Marker-Balken liegt
   hinter der Schrift (::before). Höhe 25px wie im Mock. */
.td-term {
    position: relative;
    /* Eigener Stacking-Kontext: Der ::before-Marker (z-index -1) bleibt
       sonst hinter positionierten Geschwistern (Blase, Welle) hangen */
    z-index: 0;
    display: inline-block;
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    cursor: pointer;
}

.td-term::before {
    content: "";
    position: absolute;
    z-index: -1;
    left: -4px;
    right: -4px;
    height: 25px;
    background: #ffcc73;
}

.term-30::before {
    top: 23px;
}

.term-45::before {
    top: 23px;
    height: 26px;
}

.mark-yellow::before {
    background: #ffcc73;
}

.mark-orange::before {
    background: #ff9873;
}

.td-term:hover.mark-yellow::before {
    background: #f9bd5c;
}

.td-term:hover.mark-orange::before {
    background: #ff855f;
}

.td-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539, wie Tokens): dunkelbrauner Text,
   ✕ oben rechts (31px Treffläche, 15,5px-X mit 2,58px Strichstärke).
   Grundfarbe gelb; Begriffe mit oranger Untermalung bekommen eine
   orange Box (.pop-orange) — hier nicht belegt, beide Marker sind gelb. */
.td-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.td-pop.pop-orange {
    background: #ff9873;
}

.td-pop p {
    margin: 0;
}

.td-pop-close {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 31px;
    height: 31px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
}

.td-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.td-pop-x::before,
.td-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.td-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.td-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.td-pop-enter-active,
.td-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.td-pop-enter-from,
.td-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
