<script setup>
// Bilderkennung-Info-Panorama: ersetzt im TopicModal (Große Ansicht,
// Thema 10 „Bilderkennung“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“
// durch das FigCraft-Design „Bilderkennung“ (Node 14304, 8623×1080,
// Hintergrund #F2EFE4). Der orange markierte Begriff („Training“ im
// Merkmale-Text) öffnet per Klick eine Erklär-Box nach dem Tokens-
// Dropdown-Design (Node 6539); die Box übernimmt die Marker-Farbe und ist
// hier orange (#FF9873). Begriff/Erklärung stammen aus
// „Dropdown-Begriffe_erklaerung“. Klick irgendwohin (oder ✕) schließt die
// Box. Wie bei den anderen Panoramen gilt die Box-Regel: klappt an der
// Marker-Unterkante auf und deckt den Absatz des Begriffs in der Breite
// ab (+20px je Seite); z-index 30 hält sie über allen Textblöcken.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 8623
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/bilderkennung-panorama/bild-welle.svg", import.meta.url).href
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgPixel = new URL("@/assets/bilderkennung-panorama/bild-pixel.png", import.meta.url).href
const imgPixelKante = new URL("@/assets/bilderkennung-panorama/bild-pixel-kante.png", import.meta.url).href
const imgTomate = new URL("@/assets/bilderkennung-panorama/bild-tomate.png", import.meta.url).href
const imgKatze = new URL("@/assets/bilderkennung-panorama/bild-katze.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/bilderkennung-panorama/bild-maskottchen.png", import.meta.url).href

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
// Der einzige Marker im Mock ist orange (#FF9873) → orange Box. Die Blase
// (Node 14311) enthält den Pixel-Text und ist im Mock mostly hinter dem
// Maskottchen — ihre y-Koordinate aus dem Design ist die Unterkante,
// eingesetzt wird die visuelle Oberkante (wie bei Training).
const openTerm = ref(null)

const terms = {
    training: {
        marker: "orange",
        box: { left: 3558, top: 697, width: 631 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Durch das Training lernen KI-Modelle  mit großen Datenmengen Sprachmuster und Zusammenhänge. Dadurch können sie beispielsweise Texte generieren und verschiedene Aufgaben bearbeiten.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".bk-term, .bk-pop")) return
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
    <div ref="wrap" class="bk-wrap" data-node-id="14304" data-name="Bilderkennung (Bereich 01+02)">
        <div class="bk-canvas" :style="canvasStyle">
            <!-- 14305 Linie Wellen (SVG-Export mit Stroke-Überstand); als
                 erstes Kind gerendert, damit das Canvas-große <img> keine
                 Klicks auf die Begriffe abfängt (wie in allen Panoramen) -->
            <img
                class="abs"
                style="left: 182.068px; top: 217.536px; width: 8468.101px; height: 893.027px"
                :src="imgWelle"
                alt=""
                data-node-id="14305"
            />
            <!-- 14310 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="14310"
            />
            <!-- 14309 Titel -->
            <h1 class="abs bk-heading" style="left: 108px; top: 269px" data-node-id="14309">Bilderkennung</h1>
            <!-- 14308 Intro-Text (Umbruch nach „darum,“ wie im Mock) -->
            <p class="abs bk-body" style="left: 108px; top: 425px; width: 599px" data-node-id="14308">
                Bei Bilderkennung geht es darum,<br />dass KI unter anderem Objekte, Orte,
                Personen und Schrift in Bildern erkennt.
            </p>
            <!-- 14315 Menschen-vs-KI-Text -->
            <p class="abs bk-body" style="left: 1108px; top: 150px; width: 574px" data-node-id="14315">
                Menschen erkennen Gegenstände auf Bildern ganz intuitiv. Eine KI sieht Bilder
                nicht wie ein Mensch. Sie verarbeitet ihre Zahlenwerte und erkennt darin
                bestimmte Muster.
            </p>
            <!-- 14318 Pixel-Illustration -->
            <img
                class="abs"
                style="left: 1136px; top: 497px; width: 500px; height: 500px"
                :src="imgPixel"
                alt="Illustration: Pixelraster"
                data-node-id="14318"
            />
            <!-- 14311 Sprechblase (Ecke unten links eckig; liegt im Mock hinter
                 dem Maskottchen) -->
            <div
                class="abs bk-bubble"
                style="left: 2500px; top: 148px; width: 545px; height: 436px"
                data-node-id="14311"
            ></div>
            <!-- 14313 Blasentext (Pixel-Zahlenwerte) -->
            <p class="abs bk-body" style="left: 2583px; top: 200px; width: 379px" data-node-id="14313">
                Bilder bestehen aus Pixeln. Jedem Pixel werden Zahlenwerte zugeordnet, die
                seine Farbe beschreiben. KI verarbeitet diese Zahlenwerte und sucht nach
                auffälligen Kombinationen.
            </p>
            <!-- 17090 Maskottchen (laufend, winkt) -->
            <img
                class="abs"
                style="left: 2120px; top: 537px; width: 467px; height: 467px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen"
                data-node-id="17090"
            />
            <!-- 14307 Merkmale-Text mit Begriff „Training“ (orange) -->
            <p class="abs bk-body" style="left: 3578px; top: 424px; width: 591px" data-node-id="14307">
                KI sucht nach Merkmalen wie Kanten, Farbunterschieden, Formen und Texturen.
                Bestimmte Linien und Rundungen können ein Auge oder einer Nase
                repräsentieren. KI vergleicht die erkannten Muster mit dem, was sie im
                <button
                    type="button"
                    :class="['bk-term', 'term-30', 'mark-' + terms.training.marker]"
                    :aria-expanded="openTerm === 'training'"
                    @click="toggleTerm('training')"
                >Training</button>
                gelernt hat. So kann sie beispielsweise erkennen, dass ein bestimmtes Muster
                zu einem Hund gehört. Allerdings weiß KI nicht wirklich, was ein Hund ist.
                Sie weiß nur, wo sich die typischen Merkmale befinden.
            </p>
            <!-- 16795 Katzen-Illustration (ImageNet-Kategorie) -->
            <img
                class="abs"
                style="left: 4537px; top: 77px; width: 500px; height: 500px"
                :src="imgKatze"
                alt="Illustration: Katze"
                data-node-id="16795"
            />
            <!-- 14312 ImageNet-Text -->
            <p class="abs bk-body" style="left: 4979px; top: 147px; width: 557px" data-node-id="14312">
                Für das Training benötigt KI viele Trainingsbilder. Ein bekanntes Beispiel
                ist der Datensatz ImageNet mit Millionen von Bildern, die verschiedenen
                Kategorien zugeordnet wurden.
            </p>
            <!-- 16455 Pixel-Kanten-Illustration -->
            <img
                class="abs"
                style="left: 5939px; top: 232px; width: 500px; height: 500px"
                :src="imgPixelKante"
                alt="Illustration: Kanten im Pixelraster"
                data-node-id="16455"
            />
            <!-- 14317 Kanten-Text -->
            <p class="abs bk-body" style="left: 5904px; top: 683px; width: 570px" data-node-id="14317">
                Wenn sich die Zahlenwerte benachbarter Pixel stark unterscheiden, kann das
                auf Kanten hindeuten. Beispielsweise wenn braune Pixel auf weiße Pixel
                treffen. Solche Unterschiede helfen, Umrisse und Formen zu erkennen.
            </p>
            <!-- 14314 Objekterkennung-Text -->
            <p class="abs bk-body" style="left: 7045px; top: 144px; width: 497px" data-node-id="14314">
                Bei der Objekterkennung kann KI bestimmen, wo sich ein Objekt im Bild
                befindet. Typischerweise wird das Objekt mit einem Rahmen markiert.
            </p>
            <!-- 16587 Tomaten-Illustration (erkanntes Objekt mit Rahmen) -->
            <img
                class="abs"
                style="left: 7032px; top: 312px; width: 500px; height: 500px"
                :src="imgTomate"
                alt="Illustration: Tomate mit Erkennungsrahmen"
                data-node-id="16587"
            />
            <!-- 14316 Medizin-Text -->
            <p class="abs bk-body" style="left: 7886px; top: 275px; width: 472px" data-node-id="14316">
                Da KI große Mengen an Bilddaten analysieren und Muster erkennen kann, wird
                sie in der Medizin eingesetzt. Dort kann sie helfen, Auffälligkeiten in
                Aufnahmen zu erkennen, die für Menschen schwer zu entdecken sind.
            </p>

            <!-- Erklärungs-Dropdowns (Design Node 6539, wie Tokens): Box in der
                 Marker-Farbe (hier orange), öffnet sich per Klick nach unten,
                 ✕ oder Klick daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="bk-pop">
                    <div
                        v-if="openTerm === key"
                        :class="['abs', 'bk-pop', 'pop-' + term.marker]"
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
                            class="bk-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="bk-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.bk-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 14304) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.bk-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 8623px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.bk-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.bk-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

/* Sprechblase über dem Maskottchen: weiße Fläche, oranger Rand, eckige
   Ecke unten links (Node 14311, zeigt aufs Maskottchen — wie die anderen
   Panoramen). */
.bk-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, farbiger Marker-Balken liegt
   hinter der Schrift (::before). Höhe 25px wie im Mock. */
.bk-term {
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

.bk-term::before {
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

.bk-term:hover.mark-yellow::before {
    background: #f9bd5c;
}

.bk-term:hover.mark-orange::before {
    background: #ff855f;
}

.bk-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539, wie Tokens): dunkelbrauner Text,
   ✕ oben rechts (31px Treffläche, 15,5px-X mit 2,58px Strichstärke).
   Grundfarbe gelb; der Begriff hier hat eine orange Untermalung und
   bekommt deshalb eine orange Box (.pop-orange). */
.bk-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.bk-pop.pop-orange {
    background: #ff9873;
}

.bk-pop p {
    margin: 0;
}

.bk-pop-close {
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

.bk-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.bk-pop-x::before,
.bk-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.bk-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.bk-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.bk-pop-enter-active,
.bk-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.bk-pop-enter-from,
.bk-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
