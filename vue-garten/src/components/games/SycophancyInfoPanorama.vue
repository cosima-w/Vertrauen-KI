<script setup>
// Sycophancy-Info-Panorama: ersetzt im TopicModal (Große Ansicht, Thema 4
// „Sycophancy“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“ durch das
// FigCraft-Design „Sycophancy“ (Node 19960, 9113×1080, Hintergrund
// #F2EFE4). Drei markierte Begriffe öffnen per Klick eine Erklärungs-Box
// nach dem Dropdown-Design (Node 6539): „Modell“ und „Sprachmodelle“
// (gelbe Marker → gelbe Box #FFCC73) sowie „RLHF“ (ORANGER Marker
// → orange Box #FF9873 wie bei Bilderkennung); die Begriffe/Erklärungen
// stammen aus „Dropdown-Begriffe_erklaerung“. Klick irgendwohin (oder ✕)
// schließt die Box wieder. Tabs aus dem Mock („Sycophancy ⭾ist“) sind als
// halbe Geviertstrich-Leerzeichen (&ensp;) gerendert. Die Arten-Sprechblase
// hat ihre eckige Ecke unten links (Zoom-Check Node 20548); das leere
// „image 162“ (Node 19977) ist im Mock ohne Inhalt → weggelassen.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 9113
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/sycophancy-panorama/sy-welle.svg", import.meta.url).href
// „image 68“ (Burger-Doodle) — gleicher Node-Name wie in den übrigen
// Panoramen; vorhandenes Asset wiederverwendet
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgErde = new URL("@/assets/sycophancy-panorama/sy-erde.png", import.meta.url).href
const imgKonflikt = new URL("@/assets/sycophancy-panorama/sy-konflikt.png", import.meta.url).href
const imgJa = new URL("@/assets/sycophancy-panorama/sy-ja.png", import.meta.url).href
const imgPapagei = new URL("@/assets/sycophancy-panorama/sy-papagei.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/sycophancy-panorama/sy-maskottchen.png", import.meta.url).href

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
onBeforeUnmount(() => {
    if (resizeObserver) resizeObserver.disconnect()
    document.removeEventListener("pointerdown", onDocPointerDown)
})

// ---- Begriffs-Dropdowns (Design Node 6539) -------------------------------
// Box-Regel: klappt an der Marker-Unterkante auf (Modell: 334+25 = 359,
// Sprachmodelle: 384+25 = 409, RLHF: 611+25 = 636) und deckt den Absatz
// des Begriffs in der Breite ab (+20px je Seite); z-index 30 hält sie
// über allen Textblöcken. Box-Farbe folgt der Marker-Farbe.
const openTerm = ref(null)

const terms = {
    modell: {
        box: { left: 1028, top: 359, width: 867 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        bg: "#ffcc73",
        text: "Ein Modell ist eine vereinfachte Darstellung eines bestimmten Systems. Ein KI-Modell ist ein Computerprogramm, das mit großen Datenmengen trainiert wurde, um bestimmte Aufgaben zu lösen.",
    },
    sprachmodelle: {
        box: { left: 6365, top: 409, width: 867 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        bg: "#ffcc73",
        text: "Bei Sprachmodellen oder auch LLMs (Large Language Models) genannt, handelt es sich um KI-Modelle, die mit großen Textmengen trainiert wurden. Es können menschliche Sprache verarbeiten und Texte generieren. Ein bekanntes Beispiel ist ChatGPT.",
    },
    rlhf: {
        box: { left: 6365, top: 636, width: 867 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        bg: "#ff9873",
        text: "RLHF steht für „Reinforcement Learning from Human Feedback“ und ist eine Methode zur Weiterentwicklung von KI-Modellen. Menschen bewerten KI-Antworten, damit es lernt, bessere Antworten zu geben.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".sy-term, .sy-pop")) return
    openTerm.value = null
}
onMounted(() => {
    updateScale()
    resizeObserver = new ResizeObserver(updateScale)
    if (wrap.value) resizeObserver.observe(wrap.value)
    document.addEventListener("pointerdown", onDocPointerDown)
})
</script>

<template>
    <div ref="wrap" class="sy-wrap" data-node-id="19960" data-name="Sycophancy (Bereich 01+02)">
        <div class="sy-canvas" :style="canvasStyle">
            <!-- 19967 Linie Wellen (SVG-Export mit Stroke-Überstand); als
                 erstes Kind gerendert, damit das Canvas-große <img> nichts
                 überdeckt (wie in allen Panoramen) -->
            <img
                class="abs"
                style="left: 172.966px; top: 94.833px; width: 8967.649px; height: 1012.568px"
                :src="imgWelle"
                alt=""
                data-node-id="19967"
            />
            <!-- 19963 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="19963"
            />
            <!-- 19962 Titel -->
            <h1 class="abs sy-heading" style="left: 108px; top: 269px" data-node-id="19962">Sycophancy</h1>
            <!-- 19961 Intro-Text (Tab wie im Mock) -->
            <p class="abs sy-body" style="left: 108px; top: 425px; width: 599px" data-node-id="19961">
                Sycophancy&ensp;beschreibt die Tendenz von Sprachmodellen, ihre Antworten gezielt an
                die geäußerten Überzeugungen der Nutzer anzupassen.
            </p>

            <!-- 19975 starker Text (45px) mit Begriff „Modell“ (gelb, Zeile 4) -->
            <p class="abs sy-body-strong" style="left: 1048px; top: 140px; width: 827px" data-node-id="19975">
                Sycophancy&ensp;ist die Tendenz von Sprachmodellen, dem Nutzer zuzustimmen, auch
                wenn er falsch liegt. Das
                <button
                    type="button"
                    class="sy-term term-modell"
                    :aria-expanded="openTerm === 'modell'"
                    @click="toggleTerm('modell')"
                >Modell</button>
                bevorzugt es, den Nutzer zu&ensp;bestätigen, anstatt ihn zu korrigieren.
            </p>
            <!-- 20061 Konflikt-Illustration („Sprechblase“-Frame zeigt den
                 Stern-Burst-Doodle) -->
            <img
                class="abs"
                style="left: 926px; top: 535px; width: 500px; height: 500px"
                :src="imgKonflikt"
                alt="Illustration: Zusammenprall"
                data-node-id="20061"
            />
            <!-- 19976 Konfliktscheu-Vergleich -->
            <p class="abs sy-body" style="left: 1372px; top: 700px; width: 485px" data-node-id="19976">
                Das ist vergleichbar mit einer konfliktscheuen Person, die versucht es allen recht
                zu machen und niemandem widerspricht.
            </p>

            <!-- 19968 Beispiel-Zwischentitel -->
            <h1 class="abs sy-heading" style="left: 2245px; top: 106px" data-node-id="19968">Beispiel</h1>
            <!-- 19978 Erd-Scheibe-Beispiel (Absatzluke wie im Mock) -->
            <p class="abs sy-body" style="left: 2174px; top: 517px; width: 538px" data-node-id="19978">
                Ein Nutzer sagt: „Ich bin mir sicher, dass die Erde flach ist. Das stimmt doch,
                oder?“
                <br />
                <br />
                Eine KI könnte dieser Meinung zustimmen, anstatt klarzustellen, dass die Erde
                kugelförmig ist.
            </p>
            <!-- 19980 Erde-Scheibe-Illustration -->
            <img
                class="abs"
                style="left: 2174px; top: 117px; width: 500px; height: 500px"
                :src="imgErde"
                alt="Illustration: Erde als Scheibe"
                data-node-id="19980"
            />

            <!-- 20548 Arten-Sprechblase (ecke unten links eckig, zeigt aufs
                 Maskottchen — Zoom-Check Nodes 20548/20550) -->
            <div
                class="abs sy-bubble"
                style="left: 3361px; top: 239px; width: 518px; height: 283px"
                data-node-id="20548"
            ></div>
            <!-- 20549 Blasentext -->
            <p class="abs sy-body" style="left: 3455px; top: 334px; width: 337px" data-node-id="20549">
                Es gibt mehrere Arten von Sycophancy.
            </p>
            <!-- 20550 Maskottchen (laufend, winkend) -->
            <img
                class="abs"
                style="left: 3092px; top: 543px; width: 467px; height: 467px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen"
                data-node-id="20550"
            />

            <!-- 19969 Feedback-Sycophancy -->
            <p class="abs sy-body" style="left: 4165px; top: 150px; width: 531px" data-node-id="19969">
                Feedback-Sycophancy: Das LLM gibt übermäßig positives Feedback zu Argumenten oder
                Ideen, wenn der Nutzer angibt, diese zu mögen.
            </p>
            <!-- 19970 Answer Sycophancy -->
            <p class="abs sy-body" style="left: 5121px; top: 150px; width: 484px" data-node-id="19970">
                Answer Sycophancy: Wenn ein Nutzer eine Vermutung oder Meinung äußert, neigt das
                Modell dazu, dieser Überzeugung zuzustimmen, anstatt neutral darüber zu
                informieren.
            </p>
            <!-- 20115 „ja ja“-Illustration -->
            <img
                class="abs"
                style="left: 4599px; top: 193px; width: 500px; height: 500px"
                :src="imgJa"
                alt="Illustration: ja ja"
                data-node-id="20115"
            />
            <!-- 19973 Mimicry Sycophancy -->
            <p class="abs sy-body" style="left: 4165px; top: 609px; width: 518px" data-node-id="19973">
                Mimicry Sycophancy: Macht der Nutzer einen Denkfehler oder eine falsche
                Schlussfolgerung, korrigiert die KI diesen Fehler oft nicht, sondern übernimmt ihn.
            </p>
            <!-- 19972 „Are you sure?“ Sycophancy (Tabs wie im Mock) -->
            <p class="abs sy-body" style="left: 5072px; top: 609px; width: 581px" data-node-id="19972">
                „Are&ensp;you sure?“ Sycophancy: Wird die Antwort der KI vom Nutzer hinterfragt,
                entschuldigt sich&ensp;die KI häufig. Oft ändert sie auch korrekte Antworten ab, um
                dem Nutzer nicht zu widersprechen.
            </p>

            <!-- 19974 Ursachen-Text (45px) mit Begriffen „Sprachmodelle“
                 (gelb, Zeile 1) und „RLHF“ (orange, Zeile 5) -->
            <p class="abs sy-body-strong" style="left: 6385px; top: 358px; width: 827px" data-node-id="19974">
                <button
                    type="button"
                    class="sy-term term-sprachmodelle"
                    :aria-expanded="openTerm === 'sprachmodelle'"
                    @click="toggleTerm('sprachmodelle')"
                >Sprachmodelle</button>
                werden darauf trainiert, zufriedenstellende Antworten zu geben. Durch menschliches
                Feedback im Trainingsprozess, beispielsweise
                <button
                    type="button"
                    class="sy-term term-rlhf"
                    :aria-expanded="openTerm === 'rlhf'"
                    @click="toggleTerm('rlhf')"
                >RLHF</button>,
                werden Antworten bewertet und das Modell entsprechend angepasst. Wenn zustimmende
                Antworten bevorzugt werden, kann das dazu führen, dass ein Modell lernt
                zuzustimmen, anstatt Aussagen auf ihre Richtigkeit zu prüfen.
            </p>
            <!-- 19979 Papagei-Vergleich -->
            <p class="abs sy-body" style="left: 7324px; top: 425px; width: 484px" data-node-id="19979">
                Das kann wirken wie ein Papagei, der einem alles nachplappert.
            </p>
            <!-- 20362 Papagei-Illustration -->
            <img
                class="abs"
                style="left: 7234px; top: 527px; width: 500px; height: 500px"
                :src="imgPapagei"
                alt="Illustration: Papagei"
                data-node-id="20362"
            />

            <!-- 19971 Folgen (Absatzluke + bedingter Trennstrich wie im Mock) -->
            <p class="abs sy-body" style="left: 8348px; top: 150px; width: 519px" data-node-id="19971">
                Durch die übermäßige Zustimmung können Nutzer in ihren Ansichten bestärkt werden,
                falsche Informa&shy;tionen für wahr halten oder KI mehr vertrauen, als gerechtfertigt
                ist.
                <br />
                <br />
                Problematisch kann das auch bei sensiblen Themen sein, wenn KI unrealistische oder
                Überzeugungen verstärkt.
            </p>

            <!-- Erklärungs-Dropdowns (Design Node 6539): Box-Farbe folgt der
                 Marker-Farbe, ✕ oder Klick daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="sy-pop">
                    <div
                        v-if="openTerm === key"
                        class="abs sy-pop"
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
                            class="sy-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="sy-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.sy-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 19960) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.sy-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 9113px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.sy-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.sy-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.sy-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase: weiße Fläche, oranger Rand, eckige Ecke unten links
   (zeigt aufs Maskottchen — Zoom-Check Node 20548). */
.sy-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, farbiger Marker-Balken liegt
   hinter der Schrift (::before). Alle drei Marker 25px hoch (Nodes
   19964/19966/19965); „RLHF“ ist orange → orange Box. */
.sy-term {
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

.sy-term::before {
    content: "";
    position: absolute;
    z-index: -1;
    left: -4px;
    right: -4px;
    height: 25px;
    background: #ffcc73;
}

/* Marker-Top pro Mock (45px-Text, Zeilenhöhe 56,25px): „Modell“ Zeile 4
   (334), „Sprachmodelle“ Zeile 1 (384), „RLHF“ Zeile 5 (611). */
.term-modell::before {
    top: 25px;
}

.term-sprachmodelle::before {
    top: 26px;
}

.term-rlhf::before {
    top: 28px;
    background: #ff9873;
}

.term-rlhf:hover::before {
    background: #f8855c;
}

.sy-term:hover::before {
    background: #f9bd5c;
}

.term-rlhf:hover::before {
    background: #f8855c;
}

.sy-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539): dunkelbrauner Text, ✕ oben rechts
   (31px Treffläche, 15,5px-X mit 2,58px Strichstärke); die Grundfarbe
   (gelb/orange) kommt je Begriff aus dem terms-Config. */
.sy-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.sy-pop p {
    margin: 0;
}

.sy-pop-close {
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

.sy-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.sy-pop-x::before,
.sy-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.sy-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.sy-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.sy-pop-enter-active,
.sy-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.sy-pop-enter-from,
.sy-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
