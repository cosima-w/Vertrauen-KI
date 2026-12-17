<script setup>
// Tokens-Info-Panorama: ersetzt im TopicModal (Große Ansicht, Thema 5
// „Tokens“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“ durch das
// FigCraft-Design „Tokens“ (Node 7390, 8545×1080, Hintergrund #F2EFE4).
// Gelb markierte Begriffe öffnen per Klick eine Erklärungs-Box nach dem
// Dropdown-Design (Node 6539, gelbe Box #FFCC73 mit ✕ oben rechts); die
// Begriffe/Erklärungen stammen aus „Dropdown-Begriffe_erklaerung“.
// Klick irgendwohin (oder ✕) schließt die Box wieder.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 8545
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/tokens-panorama/linie-wellen.svg", import.meta.url).href
// „image 68“ (Burger-Doodle) — in diesem Design genauso benannt wie im alten
// Figma-Panorama (Node 1:63); der Export aus FigCraft war nur ein Platzhalter
// (fehlende Bildfüllung), daher das vorhandene Asset wiederverwendet
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgMascot = new URL("@/assets/tokens-panorama/maskottchen.png", import.meta.url).href
const imgLego = new URL("@/assets/tokens-panorama/tokens-lego.png", import.meta.url).href
const imgHallo = new URL("@/assets/tokens-panorama/tokens-hallo.png", import.meta.url).href
const imgPapier = new URL("@/assets/tokens-panorama/tokens-papierstreifen.png", import.meta.url).href
const imgTisch = new URL("@/assets/tokens-panorama/tokens-tisch.png", import.meta.url).href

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

// ---- Begriffs-Dropdowns (Design Node 6539) -------------------------------
// Box-Koordinaten/Paddings aus dem Mock; „token“ zeigt bewusst die
// Token-Erklärung aus der Begriffe-Datei (der Mock hatte dort fälschlich
// den Modell-Text dupliziert). Box-Regel: klappt an der Marker-Unterkante
// auf und deckt den Absatz des Begriffs in der Breite ab (+20px je Seite);
// z-index 30 hält sie über allen Textblöcken.
const openTerm = ref(null)

const terms = {
    sprachmodell: {
        box: { left: 1325, top: 282, width: 518 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Bei Sprachmodellen oder auch LLMs (Large Language Models) genannt, handelt es sich um KI-Modelle, die mit großen Textmengen trainiert wurden. Es können menschliche Sprache verarbeiten und Texte generieren. Ein bekanntes Beispiel ist ChatGPT.",
    },
    modell: {
        box: { left: 2393, top: 284, width: 549 },
        pad: { top: 35, right: 40, bottom: 26, left: 30 },
        fontSize: 25,
        fontWeight: 500,
        text: "Ein Modell ist eine vereinfachte Darstellung eines bestimmten Systems. Ein KI-Modell ist ein Computerprogramm, das mit großen Datenmengen trainiert wurde, um bestimmte Aufgaben zu lösen.",
    },
    token: {
        box: { left: 4707, top: 281, width: 867 },
        pad: { top: 36, right: 40, bottom: 36, left: 36 },
        fontSize: 35,
        fontWeight: 600,
        text: "Ein Token ist die kleinste Einheit, in die ein Text von einer KI zerlegt wird, um ihn zu verarbeiten.",
    },
    tokenizer: {
        box: { left: 5890, top: 605, width: 455 },
        pad: { top: 35, right: 34, bottom: 26, left: 26 },
        fontSize: 25,
        fontWeight: 500,
        text: "Tokenizer ist das Werkzeug, das Text in kleinere Einheiten, also Tokens, zerlegt.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".tki-term, .tki-pop")) return
    openTerm.value = null
}
onMounted(() => {
    document.addEventListener("pointerdown", onDocPointerDown)
})
</script>

<template>
    <div ref="wrap" class="tki-wrap" data-node-id="7390" data-name="Tokens (Bereich 01+02)">
        <div class="tki-canvas" :style="canvasStyle">
            <!-- 7398 Linie Wellen (SVG-Export mit Stroke-Überstand) -->
            <img
                class="abs"
                style="left: 180.97px; top: 199.66px; width: 8402.578px; height: 905.728px"
                :src="imgWelle"
                alt=""
                data-node-id="7398"
            />
            <!-- 7394 image 68 (Icon oben links) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="7394"
            />
            <!-- 7393 Titel -->
            <h1 class="abs tki-heading" style="left: 108px; top: 269px" data-node-id="7393">Tokens</h1>
            <!-- 7392 Intro-Text (Umbruch nach „KI“ wie im Mock) -->
            <p class="abs tki-body" style="left: 108px; top: 425px; width: 599px" data-node-id="7392">
                Ein Token ist die kleinste sprachliche Einheit, in die ein Text von einer KI<br />zerlegt wird, um ihn zu verarbeiten.
            </p>

            <!-- 7404 Sprechblase (ecke unten links eckig, zeigt aufs Maskottchen) -->
            <div
                class="abs tki-bubble"
                style="left: 1294px; top: 171px; width: 543px; height: 414px"
                data-node-id="7404"
            ></div>
            <!-- 7668 Blasentext mit Begriff „Sprachmodell“ -->
            <p class="abs tki-body" style="left: 1345px; top: 239px; width: 478px" data-node-id="7668">
                Damit ein
                <button
                    type="button"
                    class="tki-term term-30"
                    :aria-expanded="openTerm === 'sprachmodell'"
                    @click="toggleTerm('sprachmodell')"
                >Sprachmodell</button>
                Text verarbeiten kann, wird er in sogenannte Tokens zerlegt. Das können Wörter, Wortbestandteile oder Satzzeichen sein. Diesen Vorgang nennt man Tokenisierung.
            </p>
            <!-- 7669 Maskottchen (rotation 180 im Mock — Export ist aufrecht) -->
            <img
                class="abs"
                style="left: 980px; top: 561px; width: 460px; height: 460px"
                :src="imgMascot"
                alt="Illustration: Maskottchen zeigt auf die Sprechblase"
                data-node-id="7669"
            />

            <!-- 7399/8230 Beispiel-Block mit Begriff „Modell“ -->
            <h1 class="abs tki-heading" style="left: 2413px; top: 86px" data-node-id="7399">Beispiel</h1>
            <p class="abs tki-body" style="left: 2413px; top: 241px; width: 509px" data-node-id="8230">
                Ein
                <button
                    type="button"
                    class="tki-term term-30"
                    :aria-expanded="openTerm === 'modell'"
                    @click="toggleTerm('modell')"
                >Modell</button>
                liest also keine ganzen Wörter oder einzelne Buchstaben, sondern Wortbausteine. „Hallo“ wird zum Beispiel in „Hal“ und „lo“ aufgeteilt.
            </p>
            <p class="abs tki-body" style="left: 2413px; top: 517px; width: 493px" data-node-id="7402">
                Das ist ähnlich wie beim Bauen mit Legosteinen. Mit einzelnen kleinen Bausteinen kann man verschiedene Konstrukte zusammensetzen.
            </p>
            <!-- 7405 Tokens-lego2 -->
            <img
                class="abs"
                style="left: 2722px; top: 607px; width: 500px; height: 500px"
                :src="imgLego"
                alt="Illustration: Legostein"
                data-node-id="7405"
            />

            <!-- 7848 Tokens-hallo2 („Hal“/„lo“-Zeichnung) -->
            <img
                class="abs"
                style="left: 3618px; top: 274px; width: 500px; height: 500px"
                :src="imgHallo"
                alt="Illustration: Hallo wird in Hal und lo zerlegt"
                data-node-id="7848"
            />
            <!-- 7403 Token-ID -->
            <p class="abs tki-body" style="left: 3605px; top: 700px; width: 561px" data-node-id="7403">
                Jedem Token wird eine Zahl (Token-ID) zugeordnet, mit der das Modell arbeiten kann.
            </p>

            <!-- 6544/7395 großer Erklärtext mit Begriff „Token“ -->
            <p class="abs tki-body-strong" style="left: 4727px; top: 230px; width: 827px" data-node-id="7395">
                Das Modell lernt, das nächste
                <button
                    type="button"
                    class="tki-term term-45"
                    :aria-expanded="openTerm === 'token'"
                    @click="toggleTerm('token')"
                >Token</button>
                vorherzusagen. Bei der Textgenerierung berechnet das Modell das jeweils statistisch wahrscheinlichste nächste Token voraus. So entsteht nach und nach zusammenhängender Text.
            </p>

            <!-- 8229 Tokenizer-Block mit Begriff „Tokenizer“ -->
            <p class="abs tki-body" style="left: 5910px; top: 517px; width: 415px" data-node-id="8229">
                Je nach Modell unterscheiden sich die
                <button
                    type="button"
                    class="tki-term term-30"
                    :aria-expanded="openTerm === 'tokenizer'"
                    @click="toggleTerm('tokenizer')"
                >Tokenizer</button>.
                Deshalb kann derselbe Satz bei ChatGPT und Claude unterschiedlich viele Tokens ergeben.
            </p>
            <!-- 8057 Tokens-papierstreifen2 -->
            <img
                class="abs"
                style="left: 5877px; top: 649px; width: 500px; height: 500px"
                :src="imgPapier"
                alt="Illustration: Papierstreifen"
                data-node-id="8057"
            />

            <!-- 7400 Kontextfenster -->
            <p class="abs tki-body" style="left: 7003px; top: 151px; width: 771px" data-node-id="7400">
                Die Anzahl der Tokens ist außerdem wichtig, weil KI-Modelle nur eine begrenzte Menge an Text gleichzeitig verarbeiten können. Das nennt man Kontextfenster. Innerhalb dieses Fensters berücksichtigt das Modell den bisherigen Gesprächsverlauf. Dadurch kann es kontextbezogene Antworten erzeugen.
            </p>
            <!-- 7401 Schreibtisch-Vergleich -->
            <p class="abs tki-body" style="left: 7213px; top: 516px; width: 512px" data-node-id="7401">
                Das ist wie ein Schreibtisch, auf dem alle Informationen liegen. Wird der Schreibtisch zu voll, müssen ältere Informationen weggeräumt werden und können nicht mehr berücksichtigen werden.
            </p>
            <!-- 8110 Tokens-tisch2 -->
            <img
                class="abs"
                style="left: 7712px; top: 417px; width: 500px; height: 500px"
                :src="imgTisch"
                alt="Illustration: Schreibtisch"
                data-node-id="8110"
            />

            <!-- Erklärungs-Dropdowns (Design Node 6539): gelbe Box, öffnet
                 sich per Klick nach unten, ✕ oder Klick daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="tki-pop">
                    <div
                        v-if="openTerm === key"
                        class="abs tki-pop"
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
                            class="tki-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="tki-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.tki-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 7390) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.tki-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 8545px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.tki-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.tki-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.tki-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase: weiße Fläche, oranger Rand, eckige Ecke unten links
   (zeigt aufs Maskottchen — Zoom-Check Node 7404). */
.tki-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, gelber Marker-Balken liegt
   hinter der Schrift (::before). Höhe 25px wie im Mock (Nodes 7667/7396/
   7391/7397). */
.tki-term {
    position: relative;
    /* Eigener Stacking-Kontext: Der ::before-Marker (z-index -1) bleibt
       sonst hinter positionierten Geschwistern (Sprechblase, Welle) hangen */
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

.tki-term::before {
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

.tki-term:hover::before {
    background: #f9bd5c;
}

.tki-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539): sattes Gelb, dunkelbrauner Text, ✕ oben
   rechts (31px Treffläche, 15,5px-X mit 2,58px Strichstärke). */
.tki-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.tki-pop p {
    margin: 0;
}

.tki-pop-close {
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

.tki-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.tki-pop-x::before,
.tki-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.tki-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.tki-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.tki-pop-enter-active,
.tki-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.tki-pop-enter-from,
.tki-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
