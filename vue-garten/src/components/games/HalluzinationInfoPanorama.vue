<script setup>
// Halluzinationen-Info-Panorama: ersetzt im TopicModal (Große Ansicht,
// Thema 1 „Halluzinationen“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“
// durch das FigCraft-Design „Desktop - 99“ (Node 11266, 6218×1080,
// Hintergrund #F2EFE4). Gelb/orange markierte Begriffe öffnen per Klick eine
// Erklärungs-Box nach dem Tokens-Dropdown-Design (Node 6539: gelbe Box
// #FFCC73 mit ✕ oben rechts); die Begriffe/Erklärungen stammen aus
// „Dropdown-Begriffe_erklaerung“. Klick irgendwohin (oder ✕) schließt die Box.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 6218
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/halluzination-panorama/hallu-welle.svg", import.meta.url).href
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgMascot = new URL("@/assets/halluzination-panorama/hallu-maskottchen-liest.png", import.meta.url).href
const imgAstronaut = new URL("@/assets/halluzination-panorama/hallu-astronaut.png", import.meta.url).href
const imgZug = new URL("@/assets/halluzination-panorama/hallu-zug.png", import.meta.url).href
const imgZweiTokens = new URL("@/assets/halluzination-panorama/hallu-2tokens.png", import.meta.url).href
const imgFrosch = new URL("@/assets/halluzination-panorama/hallu-frosch.png", import.meta.url).href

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
onMounted(() => {
    updateScale()
    resizeObserver = new ResizeObserver(updateScale)
    if (wrap.value) resizeObserver.observe(wrap.value)
})
onBeforeUnmount(() => {
    if (resizeObserver) resizeObserver.disconnect()
    document.removeEventListener("pointerdown", onDocPointerDown)
})

// ---- Begriffs-Dropdowns (Design Node 6539, wie Tokens) --------------------
// Marker-Farben exakt aus dem Mock: gelb #FFCC73 / orange #FF9873. Die
// „LLM“-Begriffe (klein und groß) teilen sich die LLM-Erklärung aus der
// Begriffs-Datei. Box-Regel: klappt an der Marker-Unterkante auf und deckt
// den Absatz des Begriffs in der Breite ab (+20px je Seite); z-index 30
// hält sie über allen Textblöcken. Die Erklär-Box übernimmt die
// Marker-Farbe: orange Untermaldung → orange Kasten, gelbe → gelber Kasten.
const openTerm = ref(null)

const terms = {
    llm: {
        marker: "orange",
        box: { left: 2936, top: 239, width: 600 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "LLM steht für „Large Language Model“, ist also ein großes Sprachmodell. Es wurde mit riesigen Textmengen trainiert, um menschliche Sprache zu verstehen und Texte zu generieren.",
    },
    sprachmodell: {
        marker: "yellow",
        box: { left: 2936, top: 329, width: 600 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Bei Sprachmodellen oder auch LLMs (Large Language Models) genannt, handelt es sich um KI-Modelle, die mit großen Textmengen trainiert wurden. Es können menschliche Sprache verarbeiten und Texte generieren. Ein bekanntes Beispiel ist ChatGPT.",
    },
    llms: {
        marker: "yellow",
        box: { left: 3883, top: 190, width: 840 },
        pad: { top: 36, right: 40, bottom: 36, left: 36 },
        fontSize: 35,
        fontWeight: 600,
        text: "LLM steht für „Large Language Model“, ist also ein großes Sprachmodell. Es wurde mit riesigen Textmengen trainiert, um menschliche Sprache zu verstehen und Texte zu generieren.",
    },
    token: {
        marker: "orange",
        box: { left: 3883, top: 302, width: 840 },
        pad: { top: 36, right: 40, bottom: 36, left: 36 },
        fontSize: 35,
        fontWeight: 600,
        text: "Ein Token ist die kleinste Einheit, in die ein Text von einer KI zerlegt wird, um ihn zu verarbeiten.",
    },
    modell: {
        marker: "yellow",
        box: { left: 5038, top: 134, width: 867 },
        pad: { top: 36, right: 40, bottom: 36, left: 36 },
        fontSize: 35,
        fontWeight: 600,
        text: "Ein Modell ist eine vereinfachte Darstellung eines bestimmten Systems. Ein KI-Modell ist ein Computerprogramm, das mit großen Datenmengen trainiert wurde, um bestimmte Aufgaben zu lösen.",
    },
    llm2: {
        marker: "orange",
        box: { left: 5038, top: 415, width: 867 },
        pad: { top: 36, right: 40, bottom: 36, left: 36 },
        fontSize: 35,
        fontWeight: 600,
        text: "LLM steht für „Large Language Model“, ist also ein großes Sprachmodell. Es wurde mit riesigen Textmengen trainiert, um menschliche Sprache zu verstehen und Texte zu generieren.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".hi-term, .hi-pop")) return
    openTerm.value = null
}
onMounted(() => {
    document.addEventListener("pointerdown", onDocPointerDown)
})
</script>

<template>
    <div ref="wrap" class="hi-wrap" data-node-id="11266" data-name="Halluzinationen (Bereich 01+02)">
        <div class="hi-canvas" :style="canvasStyle">
            <!-- 11818 Linie Wellen (SVG-Export mit Stroke-Überstand) -->
            <img
                class="abs"
                style="left: 182.07px; top: 420.25px; width: 6061.156px; height: 696.313px"
                :src="imgWelle"
                alt=""
                data-node-id="11818"
            />
            <!-- 11269 image 68 (Burger-Icon oben links — gleicher Node-Name wie
                 im alten Panorama, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="11269"
            />
            <!-- 11267 Titel -->
            <h1 class="abs hi-heading" style="left: 108px; top: 269px" data-node-id="11267">Halluzinationen</h1>
            <!-- 11268 Intro-Text -->
            <p class="abs hi-body" style="left: 108px; top: 425px; width: 599px" data-node-id="11268">
                Bei Halluzinationen handelt es sich um faktisch falsche Informationen, die
                überzeugend und selbstsicher formuliert sind.
            </p>

            <!-- 12637 Maskottchen (liest ein Buch) -->
            <img
                class="abs"
                style="left: 958px; top: 585px; width: 459px; height: 459px"
                :src="imgMascot"
                alt="Illustration: Maskottchen liest ein Buch"
                data-node-id="12637"
            />
            <!-- 12635 Sprechblase über dem Maskottchen (ecke unten links eckig) -->
            <div
                class="abs hi-bubble"
                style="left: 1288px; top: 257px; width: 459px; height: 358px"
                data-node-id="12635"
            ></div>
            <!-- 12636 Blasentext (Aufzählung mit festen Umbrüchen wie im Mock) -->
            <p class="abs hi-body" style="left: 1386px; top: 334px; width: 337px" data-node-id="12636">
                KI erfindet unter anderem:<br />Personen, Zahlen,<br />Links, Dokumente<br />Ereignisse
            </p>

            <!-- 11825 Beispiel-Titel -->
            <h1 class="abs hi-heading" style="left: 2169px; top: 86px" data-node-id="11825">Beispiel</h1>
            <!-- 11829 weiße Ellipse -->
            <div
                class="abs hi-ellipse"
                style="left: 2107px; top: 451px; width: 567px; height: 567px"
                data-node-id="11829"
            ></div>
            <!-- 11830 Ellipsen-Text (Absatz wie im Mock) -->
            <p class="abs hi-body" style="left: 2169px; top: 608px; width: 445px" data-node-id="11830">
                Es kann auch korrekte Fakten kombinieren, so dass etwas Falsches dabei
                rauskommt.<br /><br />Beispiel: Menschen waren auf dem Mars.
            </p>
            <!-- 12087 Astronaut mit MARS-Flagge -->
            <img
                class="abs"
                style="left: 2040px; top: 113px; width: 595px; height: 595px"
                :src="imgAstronaut"
                alt="Illustration: Astronaut mit MARS-Flagge"
                data-node-id="12087"
            />

            <!-- 11833 Grund-Text mit Begriffen „LLM“ (orange) + „Sprachmodell“ (gelb) -->
            <p class="abs hi-body" style="left: 2956px; top: 151px; width: 560px" data-node-id="11833">
                Ein Grund für Halluzinationen ist unter anderem, dass ein
                <button
                    type="button"
                    :class="['hi-term', 'term-30', 'mark-' + terms.llm.marker]"
                    :aria-expanded="openTerm === 'llm'"
                    @click="toggleTerm('llm')"
                >LLM</button>
                nur ein Modell von Sprache ist und keine Vorstellung von Wahrheit hat. Das
                <button
                    type="button"
                    :class="['hi-term', 'term-30', 'mark-' + terms.sprachmodell.marker]"
                    :aria-expanded="openTerm === 'sprachmodell'"
                    @click="toggleTerm('sprachmodell')"
                >Sprachmodell</button>
                lernt Muster aus großen Datenmengen und kombiniert sie neu.
            </p>
            <!-- 11827 Modelleisenbahn-Vergleich -->
            <p class="abs hi-body" style="left: 2956px; top: 477px; width: 587px" data-node-id="11827">
                So wie eine Modelleisenbahn versucht eine Eisenbahn abzubilden, versucht ein
                Sprachmodell Sprache abzubilden.
            </p>
            <!-- 11270 Eisenbahn -->
            <img
                class="abs"
                style="left: 2974px; top: 532px; width: 500px; height: 500px"
                :src="imgZug"
                alt="Illustration: Modelleisenbahn"
                data-node-id="11270"
            />

            <!-- 11832 starker Text mit „LLMs“ (gelb) + „Token“ (orange) -->
            <p class="abs hi-body-strong" style="left: 3903px; top: 139px; width: 800px" data-node-id="11832">
                <button
                    type="button"
                    :class="['hi-term', 'term-45', 'mark-' + terms.llms.marker]"
                    :aria-expanded="openTerm === 'llms'"
                    @click="toggleTerm('llms')"
                >LLMs</button>
                generieren Antworten, indem sie das statistisch wahrscheinlichste nächste
                <button
                    type="button"
                    :class="['hi-term', 'term-45', 'mark-' + terms.token.marker]"
                    :aria-expanded="openTerm === 'token'"
                    @click="toggleTerm('token')"
                >Token</button>
                vorhersagen. Es basiert also auf Wahrscheinlichkeiten, nicht auf Faktenprüfung.
            </p>
            <!-- 12336 „2 Tokens“ / „Hal lo“-Doodle -->
            <img
                class="abs"
                style="left: 4029px; top: 588px; width: 500px; height: 500px"
                :src="imgZweiTokens"
                alt="Illustration: Zwei Tokens — Hal und lo"
                data-node-id="12336"
            />

            <!-- 11826 starker Text mit „Modell“ (gelb) + „LLM“ (orange) -->
            <p class="abs hi-body-strong" style="left: 5058px; top: 83px; width: 827px" data-node-id="11826">
                Wenn dem
                <button
                    type="button"
                    :class="['hi-term', 'term-45', 'mark-' + terms.modell.marker]"
                    :aria-expanded="openTerm === 'modell'"
                    @click="toggleTerm('modell')"
                >Modell</button>
                Informationen fehlen oder es unsicher ist, kann es diese Lücken mit plausibel
                klingenden, aber falschen Informationen füllen. Dabei können auch Quellen oder
                Fakten vom
                <button
                    type="button"
                    :class="['hi-term', 'term-45', 'mark-' + terms.llm2.marker]"
                    :aria-expanded="openTerm === 'llm2'"
                    @click="toggleTerm('llm2')"
                >LLM</button>
                erfunden werden.
            </p>
            <!-- 11834 Frosch an der Klausur -->
            <img
                class="abs"
                style="left: 5086px; top: 410px; width: 500px; height: 500px"
                :src="imgFrosch"
                alt="Illustration: Frosch schreibt an der Klausur"
                data-node-id="11834"
            />
            <!-- 11828 Klausur-Vergleich -->
            <p class="abs hi-body" style="left: 5579px; top: 515px; width: 382px" data-node-id="11828">
                Das ist wie bei einer Klausur auf gut Glück irgendetwas hinzu-schreiben, anstatt
                die Frage unbeantwortet zu lassen.
            </p>

            <!-- Erklärungs-Dropdowns (Design Node 6539, wie Tokens): Box in der
                 Marker-Farbe (orange Untermalung → orange Kasten, gelbe → gelber),
                 öffnet sich per Klick nach unten, ✕ oder Klick daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="hi-pop">
                    <div
                        v-if="openTerm === key"
                        :class="['abs', 'hi-pop', 'pop-' + term.marker]"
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
                            class="hi-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="hi-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.hi-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 11266) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.hi-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 6218px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.hi-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.hi-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.hi-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase über dem Maskottchen: weiße Fläche, oranger Rand, eckige
   Ecke unten links (Node 12635, zeigt aufs Maskottchen — wie Tokens). */
.hi-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Weiße Ellipse unter dem Astronauten (Node 11829). */
.hi-ellipse {
    background: #fff;
    border-radius: 50%;
}

/* Begriffs-Button: unsichtbar über dem Wort, farbiger Marker-Balken liegt
   hinter der Schrift (::before). Höhe 25px wie im Mock. Gelb/orange je
   nach Marker-Rechteck im Design (11822-11824 gelb, 11819-11821 orange). */
.hi-term {
    position: relative;
    /* Eigener Stacking-Kontext: Der ::before-Marker (z-index -1) bleibt
       sonst hinter positionierten Geschwistern (Blase, Ellipse) hangen */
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

.hi-term::before {
    content: "";
    position: absolute;
    z-index: -1;
    left: -4px;
    right: -4px;
    height: 25px;
    background: #ffcc73;
}

.term-30::before {
    top: 18px;
}

.term-45::before {
    top: 26px;
}

.mark-yellow::before {
    background: #ffcc73;
}

.mark-orange::before {
    background: #ff9873;
}

.hi-term:hover.mark-yellow::before {
    background: #f9bd5c;
}

.hi-term:hover.mark-orange::before {
    background: #ff855f;
}

.hi-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539, wie Tokens): dunkelbrauner Text,
   ✕ oben rechts (31px Treffläche, 15,5px-X mit 2,58px Strichstärke).
   Grundfarbe gelb; Begriffe mit oranger Untermalung bekommen eine
   orange Box (.pop-orange). */
.hi-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.hi-pop.pop-orange {
    background: #ff9873;
}

.hi-pop p {
    margin: 0;
}

.hi-pop-close {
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

.hi-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.hi-pop-x::before,
.hi-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.hi-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.hi-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.hi-pop-enter-active,
.hi-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.hi-pop-enter-from,
.hi-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
