<script setup>
// Knowledge-Cutoff-Info-Panorama: ersetzt im TopicModal (Große Ansicht,
// Thema 2 „Knowledge Cutoff“) die Sektionen „01 / THEMA“ + „02 /
// INFORMATION“ durch das FigCraft-Design „Knowledge  Cutoff“ (Node 19196,
// 6690×1080, Hintergrund #F2EFE4). Gelb markierte Begriffe („KI-Modell“ im
// Intro, „RAG“ im 45px-Text) öffnen per Klick eine Erklärungs-Box nach dem
// Dropdown-Design (Node 6539, gelbe Box #FFCC73 mit ✕ oben rechts); die
// Begriffe/Erklärungen stammen aus „Dropdown-Begriffe_erklaerung“. Klick
// irgendwohin (oder ✕) schließt die Box wieder. Die weiße Sprechblase hat
// ihre eckige Ecke unten links und zeigt aufs neutrale Maskottchen (Zoom-
// Check Nodes 19204/19740); der Suchleisten-Doodle gehört zum Blasen-Text
// („Dokumentation prüfen“). Der leere Text-Node 19209 ist im Mock ohne
// Inhalt → weggelassen.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 6690
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/knowledge-cutoff-panorama/kc-welle.svg", import.meta.url).href
// „image 68“ (Burger-Doodle) — gleicher Node-Name wie in den übrigen
// Panoramen; vorhandenes Asset wiederverwendet
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgTanken = new URL("@/assets/knowledge-cutoff-panorama/kc-tanken.png", import.meta.url).href
const imgZeitung = new URL("@/assets/knowledge-cutoff-panorama/kc-zeitung.png", import.meta.url).href
const imgSuchleiste = new URL("@/assets/knowledge-cutoff-panorama/kc-suchleiste.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/knowledge-cutoff-panorama/kc-maskottchen.png", import.meta.url).href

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
// Box-Regel: klappt an der Marker-Unterkante auf (KI-Modell: 663+25 = 688,
// RAG: 168+23 = 191) und deckt den Absatz des Begriffs in der Breite ab
// (+20px je Seite); z-index 30 hält sie über allen Textblöcken. Beide
// Marker sind gelb (#FFCC73) → gelbe Boxen.
const openTerm = ref(null)

const terms = {
    kimodell: {
        box: { left: 88, top: 688, width: 639 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Ein KI-Modell ist ein Computerprogramm, das mit großen Datenmengen trainiert wurde, um bestimmte Aufgaben zu lösen. Dazu gehören beispielsweise Sprachmodelle, die Texte generieren, und Bildmodelle, die Bilder erzeugen.",
    },
    rag: {
        box: { left: 4273, top: 191, width: 851 },
        pad: { top: 35, right: 38, bottom: 26, left: 25 },
        fontSize: 25,
        fontWeight: 500,
        text: "Bei RAG (Retrieval-Augmented Generation) sucht eine KI passende Informationen in einer Quelle (Retrieval), stellt sie dem KI-Modell zur Verfügung (Augmented) und nutzt sie, um eine Antwort zu generieren (Generation).",
    },
}

function toggleTerm(key) {
    openTerm.value = openTerm.value === key ? null : key
}

// Klick irgendwoanders schließt (Begriffs-Buttons togglen selbst; die
// offene Box ist ebenfalls ausgenommen, damit ✕/Klick im Text sie behält).
function onDocPointerDown(event) {
    if (event.target.closest(".kc-term, .kc-pop")) return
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
    <div ref="wrap" class="kc-wrap" data-node-id="19196" data-name="Knowledge Cutoff (Bereich 01+02)">
        <div class="kc-canvas" :style="canvasStyle">
            <!-- 19203 Linie Wellen (SVG-Export mit Stroke-Überstand); als
                 erstes Kind gerendert, damit das Canvas-große <img> nichts
                 überdeckt (wie in allen Panoramen) -->
            <img
                class="abs"
                style="left: 487.751px; top: 535.785px; width: 6416.883px; height: 584.754px"
                :src="imgWelle"
                alt=""
                data-node-id="19203"
            />
            <!-- 19200 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="19200"
            />
            <!-- 19199 Titel -->
            <h1 class="abs kc-heading" style="left: 108px; top: 269px" data-node-id="19199">Knowledge Cutoff</h1>
            <!-- 19198 Intro-Text (Umbruch vor „KI-Modell“ wie im Mock) mit
                 Begriff „KI-Modell“ -->
            <p class="abs kc-body" style="left: 108px; top: 425px; width: 599px" data-node-id="19198">
                Der Knowledge Cutoff beschreibt den Zeitpunkt, an dem die Datensammlung stoppt, mit
                der die KI trainiert wurde. Das ist die Wissensgrenze. Alles, was nach diesem
                Zeitpunkt passiert, kennt das<br />
                <button
                    type="button"
                    class="kc-term term-30"
                    :aria-expanded="openTerm === 'kimodell'"
                    @click="toggleTerm('kimodell')"
                >KI-Modell</button>
                nicht aus den Trainingsdaten.
            </p>

            <!-- 19205 Beispiel-Zwischentitel -->
            <h1 class="abs kc-heading" style="left: 1230px; top: 107px" data-node-id="19205">Beispiel</h1>
            <!-- 19208 Tanken-Beispiel (Absatzluke wie im Mock) -->
            <p class="abs kc-body" style="left: 1243px; top: 246px; width: 599px" data-node-id="19208">
                Wer eine KI fragt, wann man am günstigsten tanken kann, könnte eine Antwort
                basierend auf früheren Preisregeln bekommen. Denn das Modell kennt die neue
                Regelung von 2026 nicht.
                <br />
                <br />
                Auch wenn ihr wichtige Informationen fehlen, kann KI trotzdem eine selbstbewusst
                formulierte Antwort geben.
            </p>
            <!-- 19305 Zeitung-Illustration (ragt wie im Mock oben aus dem Frame) -->
            <img
                class="abs"
                style="left: 2321px; top: -9px; width: 500px; height: 500px"
                :src="imgZeitung"
                alt="Illustration: Zeitung"
                data-node-id="19305"
            />
            <!-- 19211 Zeitung-Vergleich -->
            <p class="abs kc-body" style="left: 2434px; top: 473px; width: 348px" data-node-id="19211">
                Stell dir das wie bei einer Zeitung vor. Was nach dem Redaktionsschluss passiert,
                steht nicht drin.
            </p>
            <!-- 19212 Tanken-Illustration -->
            <img
                class="abs"
                style="left: 1293px; top: 620px; width: 500px; height: 500px"
                :src="imgTanken"
                alt="Illustration: Tanken an der Ladestation"
                data-node-id="19212"
            />

            <!-- 19204 Sprechblase (ecke unten links eckig, zeigt aufs
                 Maskottchen — Zoom-Check Nodes 19204/19740) -->
            <div
                class="abs kc-bubble"
                style="left: 3409px; top: 112px; width: 517px; height: 391px"
                data-node-id="19204"
            ></div>
            <!-- 19206 Blasentext -->
            <p class="abs kc-body" style="left: 3504px; top: 151px; width: 354px" data-node-id="19206">
                Es ist sinnvoll, die Wissensgrenze in der Dokumentation des KI Anbieters zu prüfen.
                Fragt man ein KI-Modell nach seinem Stichtag, liegt es oft falsch.
            </p>
            <!-- 19740 Maskottchen (neutral, sprechblase gehört dazu) -->
            <img
                class="abs"
                style="left: 3052px; top: 456px; width: 446px; height: 446px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen"
                data-node-id="19740"
            />
            <!-- 19700 Suchleisten-Doodle (zum Blasen-Text: Dokumentation prüfen) -->
            <img
                class="abs"
                style="left: 4356px; top: 212px; width: 500px; height: 500px"
                :src="imgSuchleiste"
                alt="Illustration: Suchleiste"
                data-node-id="19700"
            />

            <!-- 19202 RAG-Erklärtext mit Begriff „RAG“ -->
            <p class="abs kc-body-strong" style="left: 4293px; top: 139px; width: 811px" data-node-id="19202">
                Mit
                <button
                    type="button"
                    class="kc-term term-45"
                    :aria-expanded="openTerm === 'rag'"
                    @click="toggleTerm('rag')"
                >RAG</button>
                kann KI auf externe Quellen wie das Internet oder Dokumente zugreifen und so ihren
                Wissensstand erweitern.
            </p>
            <!-- 19207 RAG-Grenzen -->
            <p class="abs kc-body-strong" style="left: 5570px; top: 139px; width: 827px" data-node-id="19207">
                Durch RAG können Antworten aktueller sein. Allerdings können die gefundenen
                Informationen unvollständig oder falsch sein, oder KI kann sie fehlerhaft
                wiedergeben. Halluzinationen können durch RAG also nicht umgangen werden.
            </p>
            <!-- 19210 Prüfungs-Vergleich (zwei Leerzeilen wie im Mock) -->
            <p class="abs kc-body" style="left: 4356px; top: 566px; width: 608px" data-node-id="19210">
                <br />
                <br />
                Das ist vergleichbar mit einer Prüfung.<br />
                Bei einer Prüfung ohne Hilfsmittel muss man sich auf sein eigenes Wissen verlassen.
                Bei einer offenen Prüfung kann man Informationen nachschlagen und dadurch Fragen
                beantworten, für die man nicht gelernt hat.
            </p>

            <!-- Erklärungs-Dropdowns (Design Node 6539): gelbe Box, öffnet
                 sich per Klick nach unten, ✕ oder Klick daneben schließt. -->
            <template v-for="(term, key) in terms" :key="key">
                <Transition name="kc-pop">
                    <div
                        v-if="openTerm === key"
                        class="abs kc-pop"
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
                            class="kc-pop-close"
                            aria-label="Erklärung schließen"
                            @click="openTerm = null"
                        >
                            <span class="kc-pop-x"></span>
                        </button>
                        <p>{{ term.text }}</p>
                    </div>
                </Transition>
            </template>
        </div>
    </div>
</template>

<style scoped>
.kc-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 19196) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.kc-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 6690px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.kc-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.kc-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.kc-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Sprechblase: weiße Fläche, oranger Rand, eckige Ecke unten links
   (zeigt aufs Maskottchen — Zoom-Check Node 19204). */
.kc-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Begriffs-Button: unsichtbar über dem Wort, gelber Marker-Balken liegt
   hinter der Schrift (::before). KI-Modell: 25px hoch (Node 19197),
   RAG: 23px hoch (Node 19201). */
.kc-term {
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

.kc-term::before {
    content: "";
    position: absolute;
    z-index: -1;
    left: -4px;
    right: -4px;
    height: 25px;
    background: #ffcc73;
}

.term-30::before {
    top: 13px;
}

.term-45::before {
    top: 29px;
    height: 23px;
}

.kc-term:hover::before {
    background: #f9bd5c;
}

.kc-term:focus-visible {
    outline: 2px solid var(--pp-accent);
    outline-offset: 2px;
}

/* Erklärungs-Box (Node 6539): sattes Gelb, dunkelbrauner Text, ✕ oben
   rechts (31px Treffläche, 15,5px-X mit 2,58px Strichstärke). */
.kc-pop {
    z-index: 30;
    box-sizing: border-box;
    background: #ffcc73;
    color: #332c29;
    font-family: var(--pp-body-font);
    line-height: 1.25;
}

.kc-pop p {
    margin: 0;
}

.kc-pop-close {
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

.kc-pop-x {
    position: relative;
    width: 15.5px;
    height: 15.5px;
}

.kc-pop-x::before,
.kc-pop-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 21.9px;
    height: 2.58px;
    background: #332c29;
    border-radius: 2px;
}

.kc-pop-x::before {
    transform: translate(-50%, -50%) rotate(45deg);
}

.kc-pop-x::after {
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Öffnen nach unten: Kasten klappt von der Oberkante auf (scaleY ab
   top), Schließen umgekehrt. */
.kc-pop-enter-active,
.kc-pop-leave-active {
    transition:
        opacity 0.18s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;
}

.kc-pop-enter-from,
.kc-pop-leave-to {
    opacity: 0;
    transform: scaleY(0);
}
</style>
