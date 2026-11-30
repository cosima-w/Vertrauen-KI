<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import Game7SheepDetector from "./Game7SheepDetector.vue"
import BaseButton from "@/components/ui/BaseButton.vue"

// Code-to-Design-Umsetzung des Figma-Frames „Desktop - 58" (Node 13:11,
// file 6qcdzzwbZd0dzTVlqwbUg8). Das Spiel (Game 7 – Schafs-Detektor) steht
// DIREKT am Anfang und sperrt das Scrollen bis zum Abschluss; alle
// Design-Elemente liegen zusammen in einem Container, der dynamisch so weit
// nach rechts gerückt wird, dass er beim Spiel-Start nicht ins Sichtfeld ragt.
// Die Koordinaten innerhalb des Containers sind die Original-Figma-Werte.

const emit = defineEmits(["completed", "link"])

const DESIGN_W = 8693
const DESIGN_H = 1024

const imgImage70 = new URL("@/assets/game1-panorama/image-70.png", import.meta.url).href
const imgImage65 = new URL("@/assets/game1-panorama/image-65.png", import.meta.url).href
const imgVector19 = new URL("@/assets/game1-panorama/vector-19.svg", import.meta.url).href
const imgVector20 = new URL("@/assets/game1-panorama/vector-20.svg", import.meta.url).href
const imgEllipse21 = new URL("@/assets/game1-panorama/ellipse-21.svg", import.meta.url).href
const imgEllipse23 = new URL("@/assets/game1-panorama/ellipse-23.svg", import.meta.url).href
const imgEllipse24 = new URL("@/assets/game1-panorama/ellipse-24.svg", import.meta.url).href
const imgEllipse25 = new URL("@/assets/game1-panorama/ellipse-25.svg", import.meta.url).href
const imgEllipse27 = new URL("@/assets/game1-panorama/ellipse-27.svg", import.meta.url).href
const imgEllipse28 = new URL("@/assets/game1-panorama/ellipse-28.svg", import.meta.url).href
const imgVector30 = new URL("@/assets/game7-panorama/vector-30.svg", import.meta.url).href
const imgVector31 = new URL("@/assets/game7-panorama/vector-31.svg", import.meta.url).href
const imgVector32 = new URL("@/assets/game7-panorama/vector-32.svg", import.meta.url).href
const imgVector33 = new URL("@/assets/game7-panorama/vector-33.svg", import.meta.url).href
const imgVector16 = new URL("@/assets/game7-panorama/vector-16.svg", import.meta.url).href
const imgImage108 = new URL("@/assets/game7-panorama/image-108.png", import.meta.url).href
const imgImage109 = new URL("@/assets/game7-panorama/image-109.png", import.meta.url).href
const imgImage110 = new URL("@/assets/game7-panorama/image-110.png", import.meta.url).href
const imgImage111 = new URL("@/assets/game7-panorama/image-111.png", import.meta.url).href

const wrap = ref(null)
const scale = ref(1)
// Spiel direkt am Anfang sichtbar → Scroll-Lock gilt ab dem Mount.
const playing = ref(true)
// X-Versatz des Design-Bereichs: mind. eine Viewport-Breite (in Design-px)
// + Puffer, damit beim gelockten Spiel nichts rechts hereinragt.
const designOffset = ref(1900)
// Y-Versatz des gesamt Design-Inhalts inkl. Wellen nach unten — User-Wunsch:
// nochmal +160 tiefer als die letzte Stufe (150), auch wenn dadurch unten
// Inhalte über den Rand hinauslaufen (= geclippt).
const designYShift = 310

const canvasW = computed(() => designOffset.value + DESIGN_W)
const spaceWidth = computed(() => Math.max(0, canvasW.value * scale.value))
const canvasStyle = computed(() => ({
    transform: `scale(${scale.value})`,
    width: canvasW.value + "px",
}))
const designShiftStyle = computed(() => ({
    left: designOffset.value + "px",
    width: DESIGN_W + "px",
    height: DESIGN_H + "px",
}))

function updateScale() {
    const element = wrap.value
    if (!element) return
    scale.value = Math.max(0.2, element.clientHeight / DESIGN_H)
    designOffset.value = Math.ceil(element.clientWidth / scale.value) + 120
}

function closeGame() {
    // Abbruch: Spiel schließen → Scrollen wieder frei (ohne "abgeschlossen")
    playing.value = false
}

function onGameCompleted() {
    playing.value = false
    emit("completed")
}

function onWheel(event) {
    if (playing.value) return // Scroll-Lock: kein horizontales Panorama-Scrollen im Spiel
    if (event.target.closest(".mini-game-box")) return
    const movement =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    if (movement !== 0) {
        event.preventDefault()
        wrap.value.scrollLeft += movement
    }
}

let dragState = null

function onDragMove(event) {
    if (!dragState || !wrap.value) return
    wrap.value.scrollLeft = dragState.startScroll - (event.pageX - dragState.startX)
}

function onDragEnd() {
    window.removeEventListener("mousemove", onDragMove)
    window.removeEventListener("mouseup", onDragEnd)
    dragState = null
}

function onDragStart(event) {
    if (playing.value) return // Scroll-Lock: kein Maus-Drag im Spiel
    if (event.target.closest("button")) return
    if (event.target.closest(".mini-game-box")) return
    dragState = {
        startX: event.pageX,
        startScroll: wrap.value ? wrap.value.scrollLeft : 0,
    }
    window.addEventListener("mousemove", onDragMove)
    window.addEventListener("mouseup", onDragEnd)
}

let resizeObserver = null

onMounted(() => {
    updateScale()
    // Modal-Inhalte klaffen beim Mount auf (Expand-Transition) — deshalb
    // das Element selbst beobachten, nicht nur das Fenster-Resize-Event.
    resizeObserver = new ResizeObserver(() => updateScale())
    resizeObserver.observe(wrap.value)
    window.addEventListener("resize", updateScale)
})

onBeforeUnmount(() => {
    if (resizeObserver) resizeObserver.disconnect()
    window.removeEventListener("resize", updateScale)
    onDragEnd()
})
</script>

<template>
    <div
        ref="wrap"
        class="pano-wrap grabber"
        :class="{ 'pano-locked': playing }"
        data-node-id="13:11"
        data-name="Desktop - 58"
        @wheel="onWheel"
        @mousedown.left="onDragStart"
    >
        <div class="pano-space" :style="{ width: spaceWidth + 'px' }">
            <div class="pano-canvas" :style="canvasStyle">
                <!-- ══ Design-Teil (Desktop - 58): dynamisch nach rechts gerückt ══ -->
                <div class="abs design-shift" :style="designShiftStyle">
                    <!-- Inhalt + Wellen komplett nach unten gerückt -->
                    <div class="design-stack" :style="{ top: designYShift + 'px' }">
                    <!-- 13:15 Vector 30 (Welle unten, über gesamtes Panorama) -->
                    <div class="abs" style="left: 406px; top: -60px; width: 9616px; height: 1109.853px">
                        <img
                            class="wave-inset"
                            style="inset: -0.98% 0 -1.85% -0.18%"
                            :src="imgVector30"
                            alt=""
                            data-node-id="13:15"
                        />
                    </div>
                    <!-- 13:16 Vector 31 (zweite Welle, rechter Bereich) -->
                    <div class="abs" style="left: 6528px; top: 262.37px; width: 3494px; height: 793.474px">
                        <img
                            class="wave-inset"
                            style="inset: -2.58% -0.59% -2.58% 0"
                            :src="imgVector31"
                            alt=""
                            data-node-id="13:16"
                        />
                    </div>
                    <!-- 13:17 Deko-Rechteck -->
                    <div
                        class="abs rect"
                        style="left: 4664px; top: 576px; width: 239px; height: 26px; background: #ffcc73"
                        data-node-id="13:17"
                    ></div>
                    <!-- 13:13 Vector 33 (Doodle beim Beispiel) -->
                    <img
                        class="abs fill"
                        style="left: 1350.12px; top: 251px; width: 151.879px; height: 202px"
                        :src="imgVector33"
                        alt=""
                        data-node-id="13:13"
                    />
                    <!-- 13:14 Vector 32 (Doodle bei Hose/Oktoberfest) -->
                    <img
                        class="abs fill"
                        style="left: 5888px; top: 676.5px; width: 201px; height: 147.5px"
                        :src="imgVector32"
                        alt=""
                        data-node-id="13:14"
                    />
                    <!-- 13:19 Vector 16 (Doodle hinter Rosamüll) -->
                    <img
                        class="abs fill"
                        style="left: 3407px; top: 477px; width: 226px; height: 237px"
                        :src="imgVector16"
                        alt=""
                        data-node-id="13:19"
                    />
                    <!-- 13:21 Sprechblase (flache Ecke unten links, Rand #ff9873) -->
                    <div
                        class="abs speech-box"
                        style="left: 2329.57px; top: 113.58px; width: 517.138px; height: 391px"
                        data-node-id="13:21"
                    ></div>
                    <!-- 13:27 Bubble-Text (Cabinet Grotesk, 30px) — GPT-4-Beispiel -->
                    <p
                        class="abs pp-bubble-text"
                        style="left: 2419px; top: 173px; width: 337px"
                        data-node-id="13:27"
                    >
                        Große Sprachmodelle wie GPT-4 verwenden Billionen von Wörtern aus Büchern,
                        Artikeln und Internetseiten als Trainingsdaten, um Kontexte und Bedeutungen
                        zu verstehen.
                    </p>
                    <!-- 13:54 image 110 (Illustration: Buch) -->
                    <img
                        class="abs cover"
                        style="left: 1211px; top: 246px; width: 285px; height: 209px"
                        :src="imgImage110"
                        alt="Illustration: Buch"
                        data-node-id="13:54"
                    />
                    <!-- 13:53 image 109 (Illustration: Rosamüll) -->
                    <img
                        class="abs cover"
                        style="left: 3407px; top: 427px; width: 226px; height: 287px"
                        :src="imgImage109"
                        alt="Illustration: Rosamüll"
                        data-node-id="13:53"
                    />
                    <!-- 13:52 image 108 (Illustration: Lederhose über gelber Füllung) -->
                    <img
                        class="abs cover"
                        style="left: 5891px; top: 572px; width: 199px; height: 252px"
                        :src="imgImage108"
                        alt="Illustration: Lederhose"
                        data-node-id="13:52"
                    />

                    <!-- Charakter rechts (13:35-13:40 + 13:49): Figur + Füße -->
                    <img
                        class="abs fill"
                        style="left: 7898.38px; top: 278.59px; width: 273.758px; height: 243.778px"
                        :src="imgVector20"
                        alt=""
                        data-node-id="13:35"
                    />
                    <img
                        class="abs fill"
                        style="left: 7988.6px; top: 354.36px; width: 42.015px; height: 33.235px"
                        :src="imgEllipse25"
                        alt=""
                        data-node-id="13:36"
                    />
                    <img
                        class="abs fill"
                        style="left: 8038.77px; top: 360.63px; width: 42.015px; height: 33.235px"
                        :src="imgEllipse25"
                        alt=""
                        data-node-id="13:37"
                    />
                    <img
                        class="abs fill"
                        style="left: 7999.89px; top: 364.39px; width: 15.677px; height: 15.677px"
                        :src="imgEllipse27"
                        alt=""
                        data-node-id="13:38"
                    />
                    <img
                        class="abs fill"
                        style="left: 8046.29px; top: 368.16px; width: 17.558px; height: 17.558px"
                        :src="imgEllipse28"
                        alt=""
                        data-node-id="13:39"
                    />
                    <img
                        class="abs cover"
                        style="left: 7845px; top: 275px; width: 349.285px; height: 335.211px"
                        :src="imgImage70"
                        alt="Illustration: Comic-Figur"
                        data-node-id="13:40"
                    />
                    <img
                        class="abs cover"
                        style="left: 7847px; top: 278px; width: 345px; height: 329px"
                        :src="imgImage65"
                        alt="Illustration: Comic-Figur"
                        data-node-id="13:49"
                    />

                    <!-- Charakter links, gespiegelt (13:41-13:47): Füße + Figur -->
                    <img
                        class="abs mx-flip"
                        style="left: 2096.81px; top: 575.34px; width: 331.294px; height: 295.013px"
                        :src="imgVector19"
                        alt=""
                        data-node-id="13:42"
                    />
                    <img
                        class="abs mx-flip"
                        style="left: 2268.07px; top: 667.04px; width: 50.845px; height: 40.221px"
                        :src="imgEllipse21"
                        alt=""
                        data-node-id="13:43"
                    />
                    <img
                        class="abs mx-flip"
                        style="left: 2207.36px; top: 674.63px; width: 50.845px; height: 40.221px"
                        :src="imgEllipse21"
                        alt=""
                        data-node-id="13:44"
                    />
                    <img
                        class="abs mx-flip"
                        style="left: 2286.28px; top: 679.18px; width: 18.972px; height: 18.972px"
                        :src="imgEllipse23"
                        alt=""
                        data-node-id="13:45"
                    />
                    <img
                        class="abs mx-flip"
                        style="left: 2227.85px; top: 683.74px; width: 21.249px; height: 21.249px"
                        :src="imgEllipse24"
                        alt=""
                        data-node-id="13:46"
                    />
                    <img
                        class="abs mx-flip"
                        style="left: 2070px; top: 571px; width: 422.695px; height: 405.664px"
                        :src="imgImage70"
                        alt=""
                        data-node-id="13:47"
                    />

                    <!-- 13:55 image 111 (Illustration: Kopf, oben links) -->
                    <img
                        class="abs cover"
                        style="left: 118px; top: 107px; width: 143px; height: 138px"
                        :src="imgImage111"
                        alt="Illustration: handgezeichneter Kopf"
                        data-node-id="13:55"
                    />

                    <!-- 13:24 Titel: Trainingsdaten -->
                    <h1
                        class="abs pp-heading"
                        style="left: 108px; top: 272px"
                        data-node-id="13:24"
                    >
                        Trainingsdaten
                    </h1>
                    <!-- 13:26 Titel: Beispiel -->
                    <h1
                        class="abs pp-heading"
                        style="left: 1211px; top: 40px"
                        data-node-id="13:26"
                    >
                        Beispiel
                    </h1>
                    <!-- 13:25 Titel: Hier gibt's noch mehr zu entdecken -->
                    <h1
                        class="abs pp-heading pp-heading-tight"
                        style="left: 7132px; top: 174px"
                        data-node-id="13:25"
                    >
                        Hier gibt’s noch mehr<br />zu entdecken
                    </h1>

                    <!-- 13:28 Definition (Lora) -->
                    <p
                        class="abs pp-body"
                        style="left: 108px; top: 431px; width: 543px"
                        data-node-id="13:28"
                    >
                        Trainingsdaten sind Daten, die verwendet werden, um KI-Modelle zu trainieren.
                        Es handelt sich dabei unter anderem um Sammlungen von Texten, Bildern und
                        Videos.
                    </p>
                    <!-- 13:50 Schulbücher-Metapher (Lora) -->
                    <p
                        class="abs pp-body"
                        style="left: 1087px; top: 551px; width: 574px"
                        data-node-id="13:50"
                    >
                        Trainingsdaten sind die „Schulbücher“ und Übungsaufgaben, mit denen eine KI
                        lernt, also das Lernmaterial
                    </p>
                    <!-- 13:51 Müll rein, Müll raus (Lora) -->
                    <p
                        class="abs pp-body"
                        style="left: 3224px; top: 186px; width: 591px"
                        data-node-id="13:51"
                    >
                        Künstliche Intelligenz ist nur so „smart“ wie die Daten, mit denen sie
                        trainiert wurde. Hier gilt: Müll rein, Müll raus.
                    </p>
                    <!-- 13:29 Oktoberfest-Metapher (Lora) -->
                    <div
                        class="abs pp-body"
                        style="left: 6131px; top: 594px; width: 472px"
                        data-node-id="13:29"
                    >
                        <p>
                            Das ist so, als würde jemand Deutschland nur vom Oktoberfest kennen und
                            deshalb denken, dass alle Deutschen Tracht tragen und Brezeln essen.
                        </p>
                        <p>&#8203;</p>
                    </div>
                    <!-- 13:12 Folgen einseitiger Daten (Lora SemiBold, 45px) -->
                    <div
                        class="abs pp-body-strong"
                        style="left: 5456px; top: 177px; width: 827px"
                        data-node-id="13:12"
                    >
                        <p>
                            Sind die Trainingsdaten unvollständig, fehlerhaft oder einseitig, kann
                            das zu falschen oder diskriminierenden Ergebnissen führen. Denn KI
                            übernimmt auch gesellschaftliche Vorurteile, die in den Daten stecken.
                        </p>
                        <p>&#8203;</p>
                    </div>
                    <!-- 13:18 Fundament-Text (Lora SemiBold, 45px) -->
                    <p
                        class="abs pp-body-strong"
                        style="left: 4249px; top: 497px; width: 776px"
                        data-node-id="13:18"
                    >
                        Trainingsdaten sind das Fundament eines erfolgreichen KI-Modells. Ihre
                        Qualität, Vielfalt und Menge bestimmen, wie gut es performt. Ein KI-Modell
                        kann nur Muster und Zusammenhänge lernen, die in den Trainingsdaten enthalten
                        sind.
                    </p>
                    <!-- 13:31 Mehr-Infos-Text -->
                    <div
                        class="abs pp-body"
                        style="left: 7132px; top: 385px; width: 713px"
                        data-node-id="13:31"
                    >
                        <p>Sieh dir jetzt das nächste Thema an.</p>
                        <p>Hier gibt es mehr Infos zu:</p>
                    </div>
                    <!-- 13:32-13:34 Content-Pills (verlinkte Themen): Outline, Hover-Füllung -->
                    <BaseButton
                        class="abs"
                        variant="pill"
                        size="lg"
                        style="left: 7134px; top: 506px"
                        data-node-id="13:34"
                        @click="emit('link', 'Training')"
                    >
                        Training
                    </BaseButton>
                    <BaseButton
                        class="abs"
                        variant="pill"
                        size="lg"
                        style="left: 7264px; top: 506px"
                        data-node-id="13:32"
                        @click="emit('link', 'Bias')"
                    >
                        Bias
                    </BaseButton>
                    <BaseButton
                        class="abs"
                        variant="pill"
                        size="lg"
                        style="left: 7353px; top: 506px"
                        data-node-id="13:33"
                        @click="emit('link', 'Knowledge Cutoff')"
                    >
                        Knowledge Cutoff
                    </BaseButton>
                    </div>
                </div>

                <!-- Spiel-Bühne: direkt am Anfang; Scroll-Lock bis zum Abschluss.
                     Bewusst als Geschwister von design-shift INNERHALB des
                     Canvas: Sie erbt damit die Panorama-Skalierung und füllt
                     immer exakt die Fensterhöhe. Vorher hing sie als pano-wrap-
                     Kind außerhalb der Skalierung in rohen 1024 px — auf
                     Fenstern < 1024 px Höhe war der untere Teil (Start-Button!)
                     im versteckten Überlauf (Nutzer-Hinweis 11/2026). -->
                <div class="pp-game-stage" data-name="Mini Game läuft">
                    <div class="pp-game-stage-inner">
                        <Game7SheepDetector @completed="onGameCompleted" />
                    </div>
                </div>
            </div>
        </div>

        <!-- Spiel-Abbruch: viewport-fest platziert (neben Overlay-Steuerung), immer erreichbar -->
        <button
            v-if="playing"
            class="pp-game-back"
            type="button"
            aria-label="Mini Game beenden und Panorama ansehen"
            @click="closeGame"
        >
            ✕ Spiel beenden
        </button>
    </div>
</template>

<style scoped>
.pano-wrap {
    position: absolute;
    inset: 0;
    overflow-x: auto;
    overflow-y: hidden;
    background: #f2efe4;
    cursor: grab;
    overscroll-behavior-x: contain;
    scrollbar-width: thin;
    scrollbar-color: #777 transparent;
}

.pano-wrap:active {
    cursor: grabbing;
}

.pano-wrap::-webkit-scrollbar {
    height: 7px;
}

.pano-wrap::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 20px;
}

/* Scroll-Lock während des Spiels: kein seitliches Scrollen, keine Scrollbar
   (Touch: pan unterbinden; die Spiel-Bühne selbst erlaubt vertikales Panning) */
.pano-locked {
    overflow-x: hidden;
    scrollbar-width: none;
    touch-action: none;
}

.pano-locked::-webkit-scrollbar {
    display: none;
}

.pano-space {
    height: 100%;
    position: relative;
}

.pano-canvas {
    position: absolute;
    left: 0;
    top: 0;
    height: 1024px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

/* Inhalts-Stapel (alles außer Wellen): als Ganzes nach unten gerückt */
.design-stack {
    position: absolute;
    left: 0;
    width: 100%;
    height: 1024px;
}

.rect {
    border-radius: 0;
}

.fill {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
}

.cover {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    max-width: none;
    pointer-events: none;
}

.mx-flip {
    transform: scaleX(-1);
}

.wave-inset {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    position: absolute;
}

.pp-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.pp-heading-tight {
    line-height: 1.1;
    white-space: normal;
    max-width: 720px;
}

.pp-body {
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #000;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.pp-body p {
    margin: 0;
    line-height: 1.5;
}

.pp-body-strong {
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #000;
    letter-spacing: -0.495px;
    line-height: 1.15;
    white-space: pre-wrap;
}

.pp-body-strong p {
    margin: 0;
    line-height: 1.15;
}

/* 13:27 Bubble-Text: Cabinet Grotesk Medium, enge Zeilen */
.pp-bubble-text {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 30px;
    color: #000;
    letter-spacing: -0.33px;
    line-height: 1.1;
}

/* Sprechblase 13:21: weiß, Rand #ff9873, flache Ecke unten links
   (transformfrei: border-radius entspricht dem gespiegelten Original) */
.speech-box {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 150px 150px 150px 0;
    box-sizing: border-box;
}

/* Spiel-Bühne: am Panorama-Anfang — cremefarbener Untergrund,
   maximale Höhe nutzen, damit das Spiel ohne Abschnitt komplett sichtbar ist */
.pp-game-stage {
    position: absolute;
    left: 0;
    top: 0;
    width: 1600px;
    height: 1024px;
    padding: 14px 40px 14px;
    overflow-y: auto;
    overflow-x: hidden;
    box-sizing: border-box;
    scrollbar-width: thin;
    scrollbar-color: rgba(224, 103, 60, 0.45) transparent;
    touch-action: pan-y;
}

.pp-game-stage-inner {
    max-width: 1480px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Game-7-Komponente auf der Bühne einpassen (überschreibt dessen Viewport-Basis).
   Zoom 1.25: Game kleiner ziehen — Intro UND Labor passen komplett in die
   Bühnenhöhe, nichts ist unten abgeschnitten. */
.pp-game-stage :deep(.game7-root) {
    zoom: 1.25;
    max-height: none;
    overflow-y: visible;
    touch-action: pan-y;
}

/* Startscreen-Bühne nachziehen: Ihr max-height ist auf den Modal-Kontext
   getunt (zoom 1.08, 100vh) — hier zoomt der Root aber 1.25, die Bühne
   renderte damit (100vh − 28)/1,08 × 1,25 ≈ 15,7 % höher als der
   1024-px-Kasten und der Start-Button wurde unten abgeschnitten
   (Nutzer-Hinweis 11/2026). Aufhebung an zoom 1.25 anpassen:
   (1024 − 28)/1,25 = 796,8 → rendert exakt die 996 px des Kastens. */
.pp-game-stage :deep(.game7-overview) {
    max-height: calc(calc(1024px - 28px) / 1.25);
}

/* Abbruch-/Weiter-Button: außerhalb des skalierten Canvas viewport-fest */
.pp-game-back {
    position: fixed;
    left: 74px;
    top: 18px;
    z-index: 20;
    padding: 9px 16px;
    border: 1px solid var(--pp-pill);
    border-radius: 10px;
    background: #fff;
    color: var(--pp-accent);
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 13px;
    cursor: pointer;
    box-shadow: 0 3px 12px rgba(224, 103, 60, 0.18);
    transition:
        background 0.15s ease,
        transform 0.15s ease;
}

.pp-game-back:hover {
    background: #ffece3;
    transform: scale(1.03);
}
</style>
