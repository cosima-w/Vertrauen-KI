<script setup>
// Menschliche-Arbeit-Info-Panorama: ersetzt im TopicModal (Große Ansicht,
// Thema 9 „Menschliche Arbeit“) die Sektionen „01 / THEMA“ + „02 / INFORMA-
// TION“ durch das FigCraft-Design „Menschliche Arbeit“ (Node 17271,
// 7835×1080, Hintergrund #F2EFE4). Der gelb markierte Begriff
// („Sprachmodellen“ im 45px-Text) öffnet per Klick eine Erklär-Box nach dem
// Tokens-Dropdown-Design (Node 6539: gelbe Box #FFCC73 mit ✕ oben rechts);
// der Begriff/die Erklärung stammt aus „Dropdown-Begriffe_erklaerung“.
// Klick irgendwohin (oder ✕) schließt die Box. Wie bei den anderen
// Panoramen gilt die Box-Regel: klappt an der Marker-Unterkante auf und
// deckt den Absatz des Begriffs in der Breite ab (+20px je Seite);
// z-index 30 hält sie über allen Textblöcken.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 7835
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/menschliche-arbeit-panorama/ma-welle.svg", import.meta.url).href
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgWerkzeug = new URL("@/assets/menschliche-arbeit-panorama/ma-werkzeug.png", import.meta.url).href
const imgMarmelade = new URL("@/assets/menschliche-arbeit-panorama/ma-marmelade.png", import.meta.url).href
const imgDaumen = new URL("@/assets/menschliche-arbeit-panorama/ma-daumen.png", import.meta.url).href
const imgAmpel = new URL("@/assets/menschliche-arbeit-panorama/ma-ampel.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/menschliche-arbeit-panorama/ma-maskottchen.png", import.meta.url).href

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
// Der Marker im Mock ist gelb (#FFCC73) → Box gelb.
const openTerm = ref(null)

const terms = {
    sprachmodell: {
        marker: "yellow",
        box: { left: 5598, top: 195, width: 780 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Bei Sprachmodellen oder auch LLMs (Large Language Models) genannt, handelt es sich um KI-Modelle, die mit großen Textmengen trainiert wurden. Es können menschliche Sprache verarbeiten und Texte generieren. Ein bekanntes Beispiel ist ChatGPT.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".ma-term, .ma-pop")) return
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
    <div ref="wrap" class="ma-wrap" data-node-id="17271" data-name="Menschliche Arbeit (Bereich 01+02)">
        <div class="ma-canvas" :style="canvasStyle">
            <!-- 17276 Linie Wellen (SVG-Export mit Stroke-Überstand); als
                 erstes Kind gerendert, damit das Canvas-große <img> keine
                 Klicks auf die Begriffe abfängt (wie in allen Panoramen) -->
            <img
                class="abs"
                style="left: 378.609px; top: 247.682px; width: 7484.341px; height: 854.329px"
                :src="imgWelle"
                alt=""
                data-node-id="17276"
            />
            <!-- 17274 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="17274"
            />
            <!-- 17273 Titel -->
            <h1 class="abs ma-heading" style="left: 108px; top: 269px" data-node-id="17273">Menschliche Arbeit</h1>
            <!-- 17272 Intro-Text -->
            <p class="abs ma-body" style="left: 108px; top: 425px; width: 599px" data-node-id="17272">
                Hinter KI-Systemen steckt menschliche Arbeit. Menschen helfen dabei, Daten zu sammeln,
                vorzubereiten, zu sortieren und zu bewerten.
            </p>
            <!-- 17288 Werkzeug-Illustration (Werkzeugkoffer-Vergleich) -->
            <img
                class="abs"
                style="left: 1333px; top: 199px; width: 500px; height: 500px"
                :src="imgWerkzeug"
                alt="Illustration: Werkzeugkoffer"
                data-node-id="17288"
            />
            <!-- 17277 Zwischenüberschrift „Beispiel“ -->
            <h2 class="abs ma-heading" style="left: 1471px; top: 108px" data-node-id="17277">Beispiel</h2>
            <!-- 17281 Datenbasis-Text mit Werkzeugkoffer-Vergleich
                 (Absatzluke wie im Mock) -->
            <p class="abs ma-body" style="left: 1281px; top: 610px; width: 623px" data-node-id="17281">
                Menschen müssen Daten sammeln, auswählen und aufbereiten. Außerdem legen sie fest, was ein
                Modell lernen soll und wie seine Ergebnisse bewertet werden.
                <br />
                <br />
                Eine gut aufbereitete Datenbasis ist dabei wie ein gut sortierter Werkzeugkoffer. Wenn
                alles übersichtlich geordnet ist, lässt es sich leichter finden und verwenden.
            </p>
            <!-- 17286 Sprechblase über dem Maskottchen (Ecke unten links
                 eckig; liegt im Mock hinter dem Maskottchen) -->
            <div
                class="abs ma-bubble"
                style="left: 2554px; top: 149px; width: 517.14px; height: 391px"
                data-node-id="17286"
            ></div>
            <!-- 17287 Blasentext (Annotationsarbeit) -->
            <p class="abs ma-body" style="left: 2608px; top: 242px; width: 432px" data-node-id="17287">
                Eine wichtige Aufgabe ist die Annotationsarbeit. Dabei werden die Trainingsdaten von
                Menschen mit Labels, also Beschriftungen, versehen.
            </p>
            <!-- 18007 Maskottchen (zeigt nach oben) -->
            <img
                class="abs"
                style="left: 2575px; top: 506px; width: 465px; height: 465px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen"
                data-node-id="18007"
            />
            <!-- 17282 Bilderkennung-Text -->
            <p class="abs ma-body" style="left: 3543px; top: 197px; width: 714px" data-node-id="17282">
                Bei der Bilderkennung markieren Menschen beispielsweise, wo sich ein Hund auf einem Bild
                befindet, oder kennzeichnen das gesamte Bild mit dem Label „Hund“. Dadurch erhält die KI
                Informationen darüber, welche Merkmale zu welcher Kategorie gehören.
            </p>
            <!-- 17671 Marmeladen-Illustration (Beschriftungs-Vergleich) -->
            <img
                class="abs"
                style="left: 3448px; top: 466px; width: 500px; height: 500px"
                :src="imgMarmelade"
                alt="Illustration: Marmeladenglas"
                data-node-id="17671"
            />
            <!-- 17283 Marmeladen-Vergleich -->
            <p class="abs ma-body" style="left: 3905px; top: 565px; width: 432px" data-node-id="17283">
                Das ist vergleichbar mit Marmeladengläsern. Durch die Beschriftung können wir ihren Inhalt
                leichter zuordnen.
            </p>
            <!-- 17284 Clickworker-Text -->
            <p class="abs ma-body" style="left: 4841px; top: 656px; width: 418px" data-node-id="17284">
                Der Annotationsprozess wird von Millionen von sogenannten Clickworkern vorangetrieben, die
                auch Bilder sortieren oder Objekte darauf zu markieren.
            </p>
            <!-- 17280 Sprachmodell-Text (45px, fett) mit Begriff
                 „Sprachmodellen“ (gelb) -->
            <p class="abs ma-body-strong" style="left: 5618px; top: 139px; width: 740px" data-node-id="17280">
                Auch bei
                <button
                    type="button"
                    :class="['ma-term', 'term-45', 'mark-' + terms.sprachmodell.marker]"
                    :aria-expanded="openTerm === 'sprachmodell'"
                    @click="toggleTerm('sprachmodell')"
                >Sprachmodellen</button>
                ist menschliches Feedback wichtig. Menschen bewerten Antworten einer KI. Mit den
                Bewertungen wird das Modell verbessert.
            </p>
            <!-- 17285 Sozialen-Medien-Vergleich (Leerzeile oben wie im Mock) -->
            <p class="abs ma-body" style="left: 5618px; top: 471px; width: 465px" data-node-id="17285">
                <br />
                Das ist so ähnlich wie mit sozialen Medien. Dort können wir Beiträge liken oder ablehnen
                und Bewertungen abgeben.
            </p>
            <!-- 17912 Daumen-hoch-Illustration (Feedback) -->
            <img
                class="abs"
                style="left: 5899px; top: 512px; width: 500px; height: 500px"
                :src="imgDaumen"
                alt="Illustration: Daumen hoch"
                data-node-id="17912"
            />
            <!-- 17940 Ampel-Illustration (reCAPTCHA) -->
            <img
                class="abs"
                style="left: 6914px; top: 31px; width: 500px; height: 500px"
                :src="imgAmpel"
                alt="Illustration: Ampel"
                data-node-id="17940"
            />
            <!-- 17278 reCAPTCHA-Text (Node 17279 „image 64“ ist im Mock ein
                 leeres Rechteck ohne Füllung → weggelassen) -->
            <p class="abs ma-body" style="left: 6858px; top: 608px; width: 703px" data-node-id="17278">
                Vielleicht hast du auch schon einmal bei Googles reCAPTCHA Bilder ausgewählt, auf denen
                beispielsweise Ampeln zu sehen sind. Solche Aufgaben dienen dazu, zu überprüfen, ob ein
                Mensch oder ein Bot die Seite aufruft. Die dort entstehenden Ergebnisse können auch zur
                Verbesserung von Bilderkennungssystemen beitragen.
            </p>

            <!-- Erklärungs-Dropdowns (Design Node 6539, wie Tokens): Box in der
                 Marker-Farbe, öffnet sich per Klick nach unten, ✕ oder Klick
                 daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="ma-pop">
                    <div
                        v-if="openTerm === key"
                        :class="['abs', 'ma-pop', 'pop-' + term.marker]"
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
                            class="ma-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="ma-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.ma-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 17271) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.ma-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 7835px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.ma-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.ma-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.ma-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase über dem Maskottchen: weiße Fläche, oranger Rand, eckige
   Ecke unten links (Node 17286, zeigt aufs Maskottchen — wie Training). */
.ma-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, farbiger Marker-Balken liegt
   hinter der Schrift (::before). Höhe 25px wie im Mock. */
.ma-term {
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

.ma-term::before {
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

/* 45px-Text: Mock-Balken liegt 31px unter der Textkante (Text 139,
   Marker 170), 25px hoch */
.term-45::before {
    top: 31px;
}

.mark-yellow::before {
    background: #ffcc73;
}

.mark-orange::before {
    background: #ff9873;
}

.ma-term:hover.mark-yellow::before {
    background: #f9bd5c;
}

.ma-term:hover.mark-orange::before {
    background: #ff855f;
}

.ma-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539, wie Tokens): dunkelbrauner Text,
   ✕ oben rechts (31px Treffläche, 15,5px-X mit 2,58px Strichstärke).
   Grundfarbe gelb; Begriffe mit oranger Untermalung bekommen eine
   orange Box (.pop-orange) — hier nicht belegt, der Marker ist gelb. */
.ma-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.ma-pop.pop-orange {
    background: #ff9873;
}

.ma-pop p {
    margin: 0;
}

.ma-pop-close {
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

.ma-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.ma-pop-x::before,
.ma-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.ma-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.ma-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.ma-pop-enter-active,
.ma-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.ma-pop-enter-from,
.ma-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
