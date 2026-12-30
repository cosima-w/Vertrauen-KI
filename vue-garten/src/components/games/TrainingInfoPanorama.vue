<script setup>
// Training-Info-Panorama: ersetzt im TopicModal (Große Ansicht,
// Thema 6 „Training“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“
// durch das FigCraft-Design „Training“ (Node 13733, 8578×1080,
// Hintergrund #F2EFE4). Gelb markierte Begriffe („KI-Modelle“ im Intro,
// „Reinforcement Learning from Human Feedback“ im Fine-Tuning-Text)
// öffnen per Klick eine Erklär-Box nach dem Tokens-Dropdown-Design (Node
// 6539: gelbe Box #FFCC73 mit ✕ oben rechts); die Begriffe/Erklärungen
// stammen aus „Dropdown-Begriffe_erklaerung“. Klick irgendwohin (oder ✕)
// schließt die Box. Wie bei den anderen Panoramen gilt die Box-Regel:
// klappt an der Marker-Unterkante auf und deckt den Absatz des Begriffs
// in der Breite ab (+20px je Seite); z-index 30 hält sie über allen
// Textblöcken.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 8578
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/training-panorama/training-welle.svg", import.meta.url).href
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/training-panorama/training-maskottchen.png", import.meta.url).href
const imgAuto = new URL("@/assets/training-panorama/training-auto.png", import.meta.url).href
const imgUnsupervised = new URL("@/assets/training-panorama/training-unsupervised.png", import.meta.url).href
const imgKnochen = new URL("@/assets/training-panorama/training-knochen.png", import.meta.url).href
const imgSterne = new URL("@/assets/training-panorama/training-sterne.png", import.meta.url).href
const imgHammer = new URL("@/assets/training-panorama/training-hammer.png", import.meta.url).href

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
// Beide Marker im Mock sind gelb (#FFCC73) → beide Boxen gelb. „RLHF“ ist
// im Mock zweizeilig markiert („Reinforcement“ + „Learning from Human
// Feedback“, zwei Marker-Rechtecke) → zwei Buttons, die dieselbe Box
// öffnen; die Box klappt unter der unteren Marke auf.
const openTerm = ref(null)

const terms = {
    kiModelle: {
        marker: "yellow",
        // Box öffnet UNTER dem Begriff (Nutzerbefund 30.12.2026: „zu weit
        // oben") — Marker-Unterkante y=515 (Zeile 2 des Intro-Texts),
        // +3 px wie bei rlhf (Marker unten 605, Box 608). Stand vorher:
        // top 473, die Box überdeckte den Begriff selbst.
        box: { left: 88, top: 518, width: 639 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Ein KI-Modell ist ein Computerprogramm, das mit großen Datenmengen trainiert wurde, um bestimmte Aufgaben zu lösen. Dazu gehören beispielsweise Sprachmodelle, die Texte generieren, und Bildmodelle, die Bilder erzeugen.",
    },
    rlhf: {
        marker: "yellow",
        box: { left: 6300, top: 608, width: 518 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "RLHF steht für „Reinforcement Learning from Human Feedback“ und ist eine Methode zur Weiterentwicklung von KI-Modellen. Menschen bewerten KI-Antworten, damit es lernt, bessere Antworten zu geben.",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".ti-term, .ti-pop")) return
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
    <div ref="wrap" class="ti-wrap" data-node-id="13733" data-name="Training (Bereich 01+02)">
        <div class="ti-canvas" :style="canvasStyle">
            <!-- 13740 Linie Wellen (SVG-Export mit Stroke-Überstand); als
                 erstes Kind gerendert, damit das Canvas-große <img> keine
                 Klicks auf die Begriffe abfängt (wie in allen Panoramen) -->
            <img
                class="abs"
                style="left: 179.77px; top: 247.89px; width: 8450.291px; height: 865.959px"
                :src="imgWelle"
                alt=""
                data-node-id="13740"
            />
            <!-- 13737 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="13737"
            />
            <!-- 13736 Titel -->
            <h1 class="abs ti-heading" style="left: 108px; top: 269px" data-node-id="13736">Training</h1>
            <!-- 13735 Intro-Text mit Begriff „KI-Modelle“ (gelb) — Nutzerfassung
                 30.12.2026: Satz umgestellt, zweiter Satz gestrichen -->
            <p class="abs ti-body" style="left: 108px; top: 425px; width: 599px" data-node-id="13735">
                Durch das Training mit großen Datenmengen lernen die
                <button
                    type="button"
                    :class="['ti-term', 'term-30', 'mark-' + terms.kiModelle.marker]"
                    :aria-expanded="openTerm === 'kiModelle'"
                    @click="toggleTerm('kiModelle')"
                >KI-Modelle</button>
                Sprachmuster und Zusammenhänge.
            </p>
            <!-- 13741 Sprechblase über dem Maskottchen (Ecke unten links eckig;
                 liegt im Mock hinter dem Maskottchen) -->
            <div
                class="abs ti-bubble"
                style="left: 1294px; top: 198px; width: 517.14px; height: 391px"
                data-node-id="13741"
            ></div>
            <!-- 13742 Blasentext (Überblick Trainingsarten; Doppelleerzeichen
                 vor „bestärkendem“ wie im Mock) -->
            <p class="abs ti-body" style="left: 1403px; top: 241px; width: 337px" data-node-id="13742">
                Training ist der Lernvorgang. Man unterscheidet zwischen überwachtem Lernen,
                unüberwachtem Lernen und&nbsp; bestärkendem Lernen.
            </p>
            <!-- 13743 starker Text (Transferleistung) -->
            <p class="abs ti-body-strong" style="left: 7178px; top: 140px; width: 783px" data-node-id="13743">
                Im Anschluss versucht KI das Wissen auf neue Situationen anzuwenden. Die
                Transferleistung funktioniert nicht immer zuverlässig. So kann KI
                Zusammenhänge erkennen, die gar nicht zueinander passen.
            </p>
            <!-- 13744 Text überwachtes Lernen -->
            <p class="abs ti-body" style="left: 3164px; top: 425px; width: 587px" data-node-id="13744">
                Beim überwachten Lernen werden Trainingsdaten von Menschen mit Labels
                (Beschreibungen) versehen. Diese helfen der KI, die richtigen Zusammenhänge
                zu erkennen.
            </p>
            <!-- 13745 Text unüberwachtes Lernen (Umbruch nach „selbstständig,“
                 wie im Mock) -->
            <p class="abs ti-body" style="left: 4200px; top: 425px; width: 587px" data-node-id="13745">
                Bei unüberwachtem Lernen werden Trainingsdaten ohne Labels verwendet. Das
                Modell versucht selbstständig,<br />Muster in den Daten zu finden.
            </p>
            <!-- 13746 Text bestärkendes Lernen („Bewer-tungen“ getrennt wie im Mock) -->
            <p class="abs ti-body" style="left: 5233px; top: 150px; width: 548px" data-node-id="13746">
                Beim bestärkenden Lernen bekommt ein Modell Rückmeldungen in Form von
                Belohnungen oder negativen Bewer-tungen. Wenn es belohnt wird, steigt die
                Wahrscheinlichkeit, dass das Modell in einer ähnlichen Situation erneut so
                handelt. Durch viele Wiederholungen wird das Modell besser.
            </p>
            <!-- 13747 Hunde-Vergleich -->
            <p class="abs ti-body" style="left: 5477px; top: 667px; width: 451px" data-node-id="13747">
                Das ist vergleichbar mit einem Hund, den man belohnt, wenn er etwas richtig macht.
            </p>
            <!-- 13748 Hammer-Vergleich -->
            <p class="abs ti-body" style="left: 7645px; top: 700px; width: 525px" data-node-id="13748">
                Wir wissen, wenn wir ein Bild aufhängen und es klappt, wird es in der neuen
                Wohnung vermutlich auch klappen. Ein Hammer ist aber nicht für jede
                handwerkliche Aufgabe das richtige Werkzeug.
            </p>
            <!-- 13749 Parameter-Text -->
            <p class="abs ti-body" style="left: 2292px; top: 243px; width: 445px" data-node-id="13749">
                Beim Training lernt ein KI-Modell anhand großer Datenmengen Zusammenhänge.
                Dafür werden Millionen von Parametern angepasst, bis das Modell immer bessere
                Ergebnisse liefert.
            </p>
            <!-- 13750 Auto-Illustration (überwachtes Lernen) -->
            <img
                class="abs"
                style="left: 3192px; top: 596px; width: 500px; height: 500px"
                :src="imgAuto"
                alt="Illustration: Auto"
                data-node-id="13750"
            />
            <!-- 13912 Hammer-Illustration (Transferleistung) -->
            <img
                class="abs"
                style="left: 7178px; top: 578px; width: 500px; height: 500px"
                :src="imgHammer"
                alt="Illustration: Hammer"
                data-node-id="13912"
            />
            <!-- 13939 Fine-Tuning-Text mit zweizeilig markiertem Begriff
                 „Reinforcement Learning from Human Feedback“ (gelb; im Mock
                 zwei Marker-Rechtecke → zwei Buttons, gemeinsam eine Box) -->
            <p class="abs ti-body" style="left: 6320px; top: 380px; width: 478px" data-node-id="13939">
                Nach dem eigentlichen Training wird das Modell durch Fine-Tuning verbessert.
                Das passiert zum Beispiel durch
                <button
                    type="button"
                    :class="['ti-term', 'term-30', 'mark-' + terms.rlhf.marker]"
                    :aria-expanded="openTerm === 'rlhf'"
                    @click="toggleTerm('rlhf')"
                >Reinforcement</button>
                <button
                    type="button"
                    :class="['ti-term', 'term-30', 'mark-' + terms.rlhf.marker]"
                    :aria-expanded="openTerm === 'rlhf'"
                    @click="toggleTerm('rlhf')"
                >Learning from Human Feedback</button>
                (kurz RLHF). Hier bewerten Menschen die KI-Antworten, um das Modell weiter
                anzupassen.
            </p>
            <!-- 13940 Sterne-Illustration (Fine-Tuning) -->
            <img
                class="abs"
                style="left: 6288px; top: -1px; width: 500px; height: 500px"
                :src="imgSterne"
                alt="Illustration: Sterne"
                data-node-id="13940"
            />
            <!-- 13981 Knochen-Illustration (Hunde-Vergleich) -->
            <img
                class="abs"
                style="left: 4983px; top: 463px; width: 500px; height: 500px"
                :src="imgKnochen"
                alt="Illustration: Knochen"
                data-node-id="13981"
            />
            <!-- 13994 Punkte-Illustration (unüberwachtes Lernen) -->
            <img
                class="abs"
                style="left: 4206px; top: -1px; width: 500px; height: 500px"
                :src="imgUnsupervised"
                alt="Illustration: Punkte"
                data-node-id="13994"
            />
            <!-- 14181 Maskottchen (zwinkert und winkt) -->
            <img
                class="abs"
                style="left: 947px; top: 542px; width: 470px; height: 470px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen"
                data-node-id="14181"
            />

            <!-- Erklärungs-Dropdowns (Design Node 6539, wie Tokens): Box in der
                 Marker-Farbe, öffnet sich per Klick nach unten, ✕ oder Klick
                 daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="ti-pop">
                    <div
                        v-if="openTerm === key"
                        :class="['abs', 'ti-pop', 'pop-' + term.marker]"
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
                            class="ti-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="ti-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.ti-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 13733) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.ti-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 8578px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.ti-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.ti-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.ti-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase über dem Maskottchen: weiße Fläche, oranger Rand, eckige
   Ecke unten links (Node 13741, zeigt aufs Maskottchen — wie Trainings-
   daten/Halluzination). */
.ti-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, farbiger Marker-Balken liegt
   hinter der Schrift (::before). Höhe 25px wie im Mock. */
.ti-term {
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

.ti-term::before {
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

.ti-term:hover.mark-yellow::before {
    background: #f9bd5c;
}

.ti-term:hover.mark-orange::before {
    background: #ff855f;
}

.ti-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539, wie Tokens): dunkelbrauner Text,
   ✕ oben rechts (31px Treffläche, 15,5px-X mit 2,58px Strichstärke).
   Grundfarbe gelb; Begriffe mit oranger Untermalung bekommen eine
   orange Box (.pop-orange) — hier nicht belegt, beide Marker sind gelb. */
.ti-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.ti-pop.pop-orange {
    background: #ff9873;
}

.ti-pop p {
    margin: 0;
}

.ti-pop-close {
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

.ti-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.ti-pop-x::before,
.ti-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.ti-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.ti-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.ti-pop-enter-active,
.ti-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.ti-pop-enter-from,
.ti-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
