<script setup>
// Blackbox-Info-Panorama: ersetzt im TopicModal (Große Ansicht, Thema 8
// „Blackbox“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“ durch das
// FigCraft-Design „Blackbox“ (Node 22841, 6433×1080, Hintergrund
// #F2EFE4). Zwei markierte Begriffe öffnen per Klick eine Erklärungs-Box
// nach dem Dropdown-Design (Node 6539): „Training“ (oranger Marker
// #FF9873 → orange Box wie bei Bilderkennung) und „Erklärbare KI“
// (gelber Marker #FFCC73 → gelbe Box wie bei Sycophancy); die Begriffe/
// Erklärungen stammen aus „Dropdown-Begriffe_erklaerung“. Klick
// irgendwohin (oder ✕) schließt die Box wieder. Weiches Trennen
// („Interpretier-barkeit“) als bedingter Trennstrich (&shy;) wie im Mock.
// Die Sprechblase hat ihre eckige Ecke unten links (Node 23402, Radien
// 50/50/50/0); das Maskottchen darunter zeigt mit erhobenem Arm auf sie
// (PNG-Export mit eingebackener 180°-Rotation).
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 6433
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/blackbox-panorama/bb-welle.svg", import.meta.url).href
// „image 68“ (Burger-Doodle) — gleicher Node-Name wie in den übrigen
// Panoramen; vorhandenes Asset wiederverwendet
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgUeei = new URL("@/assets/blackbox-panorama/bb-ueei.png", import.meta.url).href
const imgRechnung = new URL("@/assets/blackbox-panorama/bb-rechnung.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/blackbox-panorama/bb-maskottchen.png", import.meta.url).href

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

// ---- Begriffs-Dropdowns (Design Node 6539) -------------------------------
// Box-Regel: klappt an der Marker-Unterkante auf (Training: 169+25 = 194,
// Erklärbare KI: 586+25 = 611) und deckt den Absatz des Begriffs in der
// Breite ab (+20px je Seite); z-index 30 hält sie über allen Textblöcken.
// Box-Farbe folgt der Marker-Farbe.
const openTerm = ref(null)

const terms = {
    training: {
        box: { left: 4343, top: 194, width: 738 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        bg: "#ff9873",
        text: "Durch das Training lernen KI-Modelle  mit großen Datenmengen Sprachmuster und Zusammenhänge. Dadurch können sie beispielsweise Texte generieren und verschiedene Aufgaben bearbeiten.",
    },
    erklaerbareKi: {
        box: { left: 5371, top: 611, width: 743 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        bg: "#ffcc73",
        text: "Auch  Explainable AI, kurz XAI genannt, umfasst Methoden, mit denen Menschen nachvollziehen können, wie und warum ein KI-System ein bestimmtes Ergebnis generiert.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".bb-term, .bb-pop")) return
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
    <div ref="wrap" class="bb-wrap" data-node-id="22841" data-name="Blackbox (Bereich 01+02)">
        <div class="bb-canvas" :style="canvasStyle">
            <!-- 22849 Linie Wellen (SVG-Export mit Stroke-Überstand); als
                 erstes Kind gerendert, damit das Canvas-große <img> keine
                 Klicks auf die Begriffe abfängt (wie in allen Panoramen) -->
            <img
                class="abs"
                style="left: 182.161px; top: 526.038px; width: 6283.045px; height: 590.609px"
                :src="imgWelle"
                alt=""
                data-node-id="22849"
            />
            <!-- 22846 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="22846"
            />
            <!-- 22845 Titel -->
            <h1 class="abs bb-heading" style="left: 108px; top: 269px" data-node-id="22845">Blackbox</h1>
            <!-- 22844 Intro-Text -->
            <p class="abs bb-body" style="left: 108px; top: 425px; width: 599px" data-node-id="22844">
                Bei KI-Systemen wird oft von einer Blackbox gesprochen. Man erhält ein
                Ergebnis der KI, kann aber nicht nachvollziehen, wie sie auf dieses
                Ergebnis kommt.
            </p>

            <!-- 22850 Problem-Text (Absatzluke wie im Mock, weiche Trennung) -->
            <p class="abs bb-body" style="left: 1093px; top: 105px; width: 630px" data-node-id="22850">
                Das Problem ist vor allem die Interpretier&shy;barkeit. Die Art und Weise wie
                KI-Systeme funktionieren, ist oft unklar. Wie KI zu ihren Ergebnissen
                kommt, ist für Nutzende nicht nachvollziehbar. Es mangelt hier an
                Trans&shy;parenz.
                <br />
                <br />
                Wie bei einem Ü-Ei sind die Ergebnisse einer KI oft eine kleine
                Überraschung.
            </p>
            <!-- 22854 Ü-Ei-Illustration („Überraschung“-Vergleich) -->
            <img
                class="abs"
                style="left: 1094px; top: 574px; width: 500px; height: 500px"
                :src="imgUeei"
                alt="Illustration: Ü-Ei"
                data-node-id="22854"
            />

            <!-- 23402 Sprechblase (weiß, oranger Rand, eckige Ecke unten
                 links — zeigt aufs Maskottchen) -->
            <div
                class="abs bb-bubble"
                style="left: 2642px; top: 210px; width: 427px; height: 297px"
                data-node-id="23402"
            ></div>
            <!-- 23403 Blasentext -->
            <p class="abs bb-body" style="left: 2683px; top: 246px; width: 345px" data-node-id="23403">
                Selbst die Entwickler von KI verstehen nicht immer, wie bestimmte
                Entscheidungen zustande kommen.
            </p>
            <!-- 23158 Maskottchen (zeigt nach oben, Rotation im PNG) -->
            <img
                class="abs"
                style="left: 2351px; top: 517px; width: 465px; height: 465px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen zeigt nach oben"
                data-node-id="23158"
            />

            <!-- 22853 Beispiel-Zwischentitel -->
            <h1 class="abs bb-heading" style="left: 3388px; top: 106px" data-node-id="22853">Beispiel</h1>
            <!-- 22852 Intransparenz-Folgen -->
            <p class="abs bb-body" style="left: 3388px; top: 241px; width: 520px" data-node-id="22852">
                Durch die Intransparenz können auch Fehler, Vorurteile oder falsche
                Zusammenhänge schwerer erkannt werden.
            </p>
            <!-- 22851 Mathe-Klausur-Vergleich -->
            <p class="abs bb-body" style="left: 3388px; top: 517px; width: 576px" data-node-id="22851">
                Bei einer Matheklausur kann der Lehrer das Ergebnis des Schülers ohne
                den Rechenweg auch nicht nachvollziehen.
            </p>
            <!-- 22975 Rechnungs-Illustration („8:2(2+2)=16“ ohne Rechenweg) -->
            <img
                class="abs"
                style="left: 3341px; top: 550px; width: 500px; height: 500px"
                :src="imgRechnung"
                alt="Illustration: Rechnung ohne Rechenweg"
                data-node-id="22975"
            />

            <!-- 22848 Ursachen-Text (45px) mit Begriff „Training“ (orange,
                 Zeile 1, Zeilenumbruch wie im Mock) -->
            <p class="abs bb-body-strong" style="left: 4363px; top: 140px; width: 698px" data-node-id="22848">
                Grund dafür ist das
                <button
                    type="button"
                    class="bb-term term-training"
                    :aria-expanded="openTerm === 'training'"
                    @click="toggleTerm('training')"
                >Training</button>.
                <br />
                KI lernt komplexe Muster und Zusammenhänge. Wie sie auf dieser Grundlage zu
                einer bestimmten Entscheidung kommt, ist oft schwer nachvollziehbar.
            </p>

            <!-- 22843 Lösungs-Text (45px) mit Begriff „Erklärbare KI“
                 (gelb, Zeile 2, weiche Trennung wie im Mock) -->
            <p class="abs bb-body-strong" style="left: 5391px; top: 506px; width: 703px" data-node-id="22843">
                Als Lösung für dieses Problem wurde
                <button
                    type="button"
                    class="bb-term term-erklaerbare-ki"
                    :aria-expanded="openTerm === 'erklaerbareKi'"
                    @click="toggleTerm('erklaerbareKi')"
                >Erklärbare KI</button>
                entwickelt. Sie soll verständlich machen, wie eine KI zu ihren Ergebnissen und Entscheidungen gelangt.
            </p>

            <!-- Erklärungs-Dropdowns (Design Node 6539): Box-Farbe folgt der
                 Marker-Farbe, ✕ oder Klick daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="bb-pop">
                    <div
                        v-if="openTerm === key"
                        class="abs bb-pop"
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
                            background: term.bg,
                        }"
                        :data-name="'Dropdown ' + key"
                    >
                        <button
                            type="button"
                            class="bb-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="bb-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.bb-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 22841) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.bb-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 6433px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.bb-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.bb-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.bb-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase: weiße Fläche, oranger Rand, eckige Ecke unten links
   (Node 23402, Radien 50/50/50/0 — zeigt aufs Maskottchen). */
.bb-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 50px 50px 50px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, farbiger Marker-Balken liegt
   hinter der Schrift (::before). Beide Marker 25px hoch (Nodes
   22847/22842); „Training“ ist orange → orange Box, „Erklärbare KI“
   gelb → gelbe Box. */
.bb-term {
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

.bb-term::before {
    content: "";
    position: absolute;
    z-index: -1;
    left: -4px;
    right: -4px;
    height: 25px;
    background: #ffcc73;
}

/* Marker-Top pro Mock (45px-Text, Zeilenhöhe 56,25px): „Training“ Zeile 1
   (169−140 = 29), „Erklärbare KI“ Zeile 2 (586−562,25 ≈ 24). */
.term-training::before {
    top: 29px;
    background: #ff9873;
}

.term-erklaerbare-ki::before {
    top: 24px;
    background: #ffcc73;
}

.term-training:hover::before {
    background: #f8875f;
}

.term-erklaerbare-ki:hover::before {
    background: #f9bd5c;
}

.bb-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539): dunkelbrauner Text, ✕ oben rechts
   (31px Treffläche, 15,5px-X mit 2,58px Strichstärke); die Grundfarbe
   (gelb/orange) kommt je Begriff aus dem terms-Config. */
.bb-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.bb-pop p {
    margin: 0;
}

.bb-pop-close {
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

.bb-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.bb-pop-x::before,
.bb-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.bb-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.bb-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.bb-pop-enter-active,
.bb-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.bb-pop-enter-from,
.bb-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
