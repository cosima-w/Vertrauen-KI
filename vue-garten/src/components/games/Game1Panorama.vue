<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from "vue"
import Game1TokenGame from "./Game1TokenGame.vue"
import BaseButton from "@/components/ui/BaseButton.vue"

// Code-to-Design-Umsetzung des Figma-Frames „Desktop - 54" (Node 1:24,
// file 6qcdzzwbZd0dzTVlqwbUg8). Panorama im Originalmaßstab 10583 x 1024 px,
// uniform skaliert auf die Höhe des Overlays (großes scrollbares Overlay).
// Das Mini-Game läuft in der weißen Karte (Node 1:54) — kein extra Fenster.

const emit = defineEmits(["completed", "link"])

const DESIGN_W = 10583.008
const DESIGN_H = 1024

const imgImage71 = new URL("@/assets/game1-panorama/image-71.png", import.meta.url).href
const imgImage40 = new URL("@/assets/game1-panorama/image-40.png", import.meta.url).href
const imgImage68 = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgImage70 = new URL("@/assets/game1-panorama/image-70.png", import.meta.url).href
const imgImage67 = new URL("@/assets/game1-panorama/image-67.png", import.meta.url).href
const imgImage65 = new URL("@/assets/game1-panorama/image-65.png", import.meta.url).href
const imgImage69 = new URL("@/assets/game1-panorama/image-69.png", import.meta.url).href
const imgVector17 = new URL("@/assets/game1-panorama/vector-17.svg", import.meta.url).href
const imgVector16 = new URL("@/assets/game1-panorama/vector-16.svg", import.meta.url).href
const imgVector2 = new URL("@/assets/game1-panorama/vector-2.svg", import.meta.url).href
const imgVector21 = new URL("@/assets/game1-panorama/vector-21.svg", import.meta.url).href
const imgLinieWellen = new URL("@/assets/game1-panorama/linie-wellen.svg", import.meta.url).href
const imgEllipse20 = new URL("@/assets/game1-panorama/ellipse-20.svg", import.meta.url).href
const imgVector19 = new URL("@/assets/game1-panorama/vector-19.svg", import.meta.url).href
const imgEllipse21 = new URL("@/assets/game1-panorama/ellipse-21.svg", import.meta.url).href
const imgEllipse23 = new URL("@/assets/game1-panorama/ellipse-23.svg", import.meta.url).href
const imgEllipse24 = new URL("@/assets/game1-panorama/ellipse-24.svg", import.meta.url).href
const imgVector20 = new URL("@/assets/game1-panorama/vector-20.svg", import.meta.url).href
const imgEllipse25 = new URL("@/assets/game1-panorama/ellipse-25.svg", import.meta.url).href
const imgEllipse27 = new URL("@/assets/game1-panorama/ellipse-27.svg", import.meta.url).href
const imgEllipse28 = new URL("@/assets/game1-panorama/ellipse-28.svg", import.meta.url).href

const wrap = ref(null)
const scale = ref(1)
const playing = ref(false)

// Figma-Koordinaten der rosa Spiel-Bühne (Node 1:34)
const STAGE = { left: 6381, width: 1835 }

const spaceWidth = computed(() => Math.max(0, DESIGN_W * scale.value))
const canvasStyle = computed(() => ({
    transform: `scale(${scale.value})`,
}))

function updateScale() {
    const element = wrap.value
    if (!element) return
    scale.value = Math.max(0.2, element.clientHeight / DESIGN_H)
}

function startGame() {
    playing.value = true
    nextTick(() => {
        const element = wrap.value
        if (!element) return
        // Rosa Spiel-Bühne ins Sichtfeld rollen; danach gilt der Scroll-Lock
        element.scrollLeft = Math.max(0, STAGE.left * scale.value - 60)
    })
}

function closeGame() {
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

onMounted(() => {
    updateScale()
    window.addEventListener("resize", updateScale)
})

onBeforeUnmount(() => {
    window.removeEventListener("resize", updateScale)
    onDragEnd()
})
</script>

<template>
    <div
        ref="wrap"
        class="pano-wrap grabber"
        :class="{ 'pano-locked': playing }"
        data-node-id="1:24"
        data-name="Desktop - 54"
        @wheel="onWheel"
        @mousedown.left="onDragStart"
    >
        <div class="pano-space" :style="{ width: spaceWidth + 'px' }">
            <div class="pano-canvas" :style="canvasStyle">
                <!-- 1:25 Vector 17 (winkende pinkene Figur, rotiert) -->
                <div
                    class="abs"
                    style="
                        left: 5117.16px;
                        top: 475px;
                        width: 230.967px;
                        height: 173.67px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    "
                >
                    <img
                        class="ss-vector17"
                        style="width: 205.683px; height: 124.511px"
                        :src="imgVector17"
                        alt=""
                        data-node-id="1:25"
                    />
                </div>
                <!-- 1:26 image 71 -->
                <img
                    class="abs cover"
                    style="left: 5105px; top: 483px; width: 343px; height: 339px"
                    :src="imgImage71"
                    alt="Illustration: pinkene Comic-Figur winkt"
                    data-node-id="1:26"
                />
                <!-- 1:27 Vector 16 -->
                <img
                    class="abs fill"
                    style="left: 3182px; top: 677px; width: 164.093px; height: 112px"
                    :src="imgVector16"
                    alt=""
                    data-node-id="1:27"
                />
                <!-- 1:28 Vector 2 (Welle unten) -->
                <div class="abs" style="left: 195px; top: 32px; width: 10790.008px; height: 1425px">
                    <img
                        class="wave-inset"
                        style="inset: 0 0 0 69.17%"
                        :src="imgVector2"
                        alt=""
                        data-node-id="1:28"
                    />
                </div>
                <!-- 1:29 Vector 21 (Welle oben) -->
                <div class="abs" style="left: 195px; top: -8px; width: 10790.008px; height: 1425px">
                    <img
                        class="wave-inset"
                        style="inset: 0 0 0 69.17%"
                        :src="imgVector21"
                        alt=""
                        data-node-id="1:29"
                    />
                </div>
                <!-- 1:31 Linie Wellen -->
                <div
                    class="abs"
                    style="left: 196.5px; top: 11.85px; width: 10790.008px; height: 1030.147px"
                    data-name="Linie Wellen"
                >
                    <img
                        class="wave-inset"
                        style="inset: -1.99% -0.1% -1.41% -0.13%"
                        :src="imgLinieWellen"
                        alt="Orange Welle durch das Panorama"
                        data-node-id="1:31"
                    />
                </div>
                <!-- 1:32 / 1:33 Deko-Rechtecke -->
                <div
                    class="abs rect"
                    style="left: 4055px; top: 291px; width: 140px; height: 25px; background: #ff9873"
                    data-node-id="1:32"
                ></div>
                <div
                    class="abs rect"
                    style="left: 3905px; top: 191px; width: 99px; height: 25px; background: #ffcc73"
                    data-node-id="1:33"
                ></div>
                <!-- 1:34 Rectangle 27 (Peach-Block hinter Mini Game & More) -->
                <div
                    class="abs rect"
                    style="left: 6381px; top: -3px; width: 1835px; height: 1027px; background: #ffd8c9"
                    data-node-id="1:34"
                ></div>
                <!-- 1:35 Rectangle 24 (Sprechblase) -->
                <div
                    class="abs"
                    style="left: 1190.88px; top: 102.31px; width: 540.278px; height: 422.163px"
                    data-node-id="1:35"
                >
                    <div class="speech-rot">
                        <div class="speech-box"></div>
                    </div>
                </div>
                <!-- 1:38 Titel: Halluzinationen -->
                <h1
                    class="abs pp-heading"
                    style="left: 108px; top: 272px"
                    data-node-id="1:38"
                >
                    Halluzinationen
                </h1>
                <!-- 1:39 Titel: Hier gibt's noch mehr zu entdecken -->
                <h1
                    class="abs pp-heading pp-heading-tight"
                    style="left: 8412px; top: 174px"
                    data-node-id="1:39"
                >
                    Hier gibt’s noch mehr<br />zu entdecken
                </h1>
                <!-- 1:40 Titel: Beispiel -->
                <h1
                    class="abs pp-heading"
                    style="left: 2169px; top: 86px"
                    data-node-id="1:40"
                >
                    Beispiel
                </h1>
                <!-- 1:41 Titel: Mini Game (verschwindet während des Spiels) -->
                <h1
                    v-if="!playing"
                    class="abs pp-heading"
                    style="left: 6559px; top: 85px"
                    data-node-id="1:41"
                >
                    Mini Game
                </h1>
                <!-- 1:42 KI erfindet ... -->
                <p
                    class="abs pp-body"
                    style="left: 1333px; top: 197px; width: 337px"
                    data-node-id="1:42"
                >
                    KI erfindet unter anderem:<br />Personen, Zahlen,<br />Links, Dokumente<br />Ereignisse
                </p>
                <!-- 1:43 Bei Halluzinationen ... -->
                <p
                    class="abs pp-body"
                    style="left: 108px; top: 431px; width: 599px"
                    data-node-id="1:43"
                >
                    Bei Halluzinationen handelt es sich um faktisch falsche Informationen, die überzeugend und selbstsicher formuliert sind.
                </p>
                <!-- 1:44 Wenn dem Modell ... -->
                <p
                    class="abs pp-body-strong"
                    style="left: 5151px; top: 110px; width: 827px"
                    data-node-id="1:44"
                >
                    Wenn dem Modell Informationen fehlen oder es unsicher ist, kann es diese Lücken mit plausibel klingenden, aber falschen Informationen füllen. Dabei können auch Quellen oder Fakten vom LLM erfunden werden.
                </p>
                <!-- 1:45 So wie eine Modelleisenbahn ... -->
                <p
                    class="abs pp-body"
                    style="left: 2900px; top: 384px; width: 587px"
                    data-node-id="1:45"
                >
                    So wie eine Modelleisenbahn versucht eine Eisenbahn abzubilden, versucht ein Sprachmodell Sprache abzubilden.
                </p>
                <!-- 1:46 Rectangle 30 (Deko) -->
                <div
                    class="abs rect"
                    style="left: 3953px; top: 627px; width: 88px; height: 13px; background: #f28a2e"
                    data-node-id="1:46"
                ></div>
                <!-- 1:47 Das ist wie bei einer Klausur ... -->
                <p
                    class="abs pp-body"
                    style="left: 5497px; top: 547px; width: 348px"
                    data-node-id="1:47"
                >
                    Das ist wie bei einer Klausur auf gut Glück irgendetwas hinzuschreiben, als gar nichts.
                </p>
                <!-- 1:48 Temperatur ... -->
                <p
                    class="abs pp-body"
                    style="left: 4395px; top: 915px; width: 632px"
                    data-node-id="1:48"
                >
                    Temperatur: Mehr Varianz bei Antworten
                </p>
                <!-- 1:50 Sieh dir jetzt das nächste Thema an ... -->
                <div
                    class="abs pp-body"
                    style="left: 8412px; top: 385px; width: 713px"
                    data-node-id="1:50"
                >
                    <p>Sieh dir jetzt das nächste Thema an.</p>
                    <p>Hier gibt es mehr Infos zu:</p>
                </div>
                <!-- 1:51-1:53 Content-Pills (verlinkte Themen): Outline, Hover-Füllung -->
                <BaseButton
                    class="abs"
                    variant="pill"
                    size="lg"
                    style="left: 8414px; top: 506px"
                    data-node-id="1:51"
                    @click="emit('link', 'Tokens')"
                >
                    Tokens →
                </BaseButton>
                <BaseButton
                    class="abs"
                    variant="pill"
                    size="lg"
                    style="left: 8563px; top: 506px"
                    data-node-id="1:52"
                    @click="emit('link', 'Daten')"
                >
                    Daten
                </BaseButton>
                <BaseButton
                    class="abs"
                    variant="pill"
                    size="lg"
                    style="left: 8679px; top: 506px"
                    data-node-id="1:53"
                    @click="emit('link', 'Training')"
                >
                    Training
                </BaseButton>
                <!-- Rosa Spiel-Bühne (Node 1:34): Karte/Text/Start nur im Intro-Zustand -->
                <template v-if="!playing">
                    <!-- 1:54 Mini-Game-Karte (weißer Hintergrund für den Intro-Zustand) -->
                    <div
                        class="abs rect"
                        style="left: 6553px; top: 251px; width: 1183px; height: 677px; background: #fff"
                        data-node-id="1:54"
                    ></div>
                    <!-- 1:55 Mini-Game-Text -->
                    <div
                        class="abs"
                        style="left: 6665px; top: 355px; width: 632px"
                        data-node-id="1:55"
                    >
                        <p class="pp-mini-title">Probiere es selbst aus!</p>
                        <p class="pp-body">&#8203;</p>
                        <p class="pp-body">So geht’s:</p>
                        <p class="pp-body">
                            Ein Zielsatz ist vorgegeben. Bastle ihn Token für Token nach:
                            Wähle jeweils eine Wahrscheinlichkeit – das Wort dahinter
                            erscheint erst nach deiner Auswahl.
                        </p>
                        <p class="pp-body">&#8203;</p>
                    </div>
                    <!-- 1:56 Starten-Button -->
                    <BaseButton
                        class="abs"
                        variant="primary"
                        size="xl"
                        style="left: 6673.75px; top: 756px"
                        data-node-id="1:56"
                        @click="startGame"
                    >
                        Starten
                    </BaseButton>
                </template>
                <div v-else class="pp-game-stage" data-name="Mini Game läuft">
                    <div class="pp-game-stage-inner">
                        <Game1TokenGame @completed="onGameCompleted" />
                    </div>
                </div>
                <!-- 1:60 image 40 -->
                <img
                    class="abs cover"
                    style="left: 3955px; top: 555px; width: 392px; height: 386px"
                    :src="imgImage40"
                    alt="Illustration"
                    data-node-id="1:60"
                />
                <!-- 1:61 Ellipse 20 (Planet-Hintergrund) -->
                <img
                    class="abs fill"
                    style="left: 2107px; top: 485px; width: 567px; height: 567px"
                    :src="imgEllipse20"
                    alt=""
                    data-node-id="1:61"
                />
                <!-- 1:62 Es kann auch korrekte Fakten kombinieren ... -->
                <div
                    class="abs pp-body"
                    style="left: 2169px; top: 629px; width: 445px"
                    data-node-id="1:62"
                >
                    <p>
                        Es kann auch korrekte Fakten kombinieren, so dass etwas Falsches dabei
                        rauskommt.
                    </p>
                    <p>&#8203;</p>
                    <p>Beispiel:<br />Menschen waren auf dem Mars</p>
                </div>
                <!-- 1:63 image 68 (Laptop-Icon) -->
                <img
                    class="abs cover"
                    style="left: 108px; top: 96px; width: 167px; height: 145px"
                    :src="imgImage68"
                    alt="Illustration: handgezeichneter Burger"
                    data-node-id="1:63"
                />
                <!-- 1:64-1:68 Vector 19 + Ellipsen (Füße links) -->
                <img
                    class="abs mx-flip"
                    style="left: 1006.81px; top: 535.34px; width: 331.294px; height: 295.013px"
                    :src="imgVector19"
                    alt=""
                    data-node-id="1:64"
                />
                <img
                    class="abs mx-flip"
                    style="left: 1178.07px; top: 627.04px; width: 50.845px; height: 40.221px"
                    :src="imgEllipse21"
                    alt=""
                    data-node-id="1:65"
                />
                <img
                    class="abs mx-flip"
                    style="left: 1117.36px; top: 634.63px; width: 50.845px; height: 40.221px"
                    :src="imgEllipse21"
                    alt=""
                    data-node-id="1:66"
                />
                <img
                    class="abs mx-flip"
                    style="left: 1196.28px; top: 639.18px; width: 18.972px; height: 18.972px"
                    :src="imgEllipse23"
                    alt=""
                    data-node-id="1:67"
                />
                <img
                    class="abs mx-flip"
                    style="left: 1137.85px; top: 643.74px; width: 21.249px; height: 21.249px"
                    :src="imgEllipse24"
                    alt=""
                    data-node-id="1:68"
                />
                <!-- 1:69-1:73 Vector 20 + Ellipsen (Füße rechts) -->
                <img
                    class="abs fill"
                    style="left: 9088.38px; top: 318.59px; width: 273.758px; height: 243.778px"
                    :src="imgVector20"
                    alt=""
                    data-node-id="1:69"
                />
                <img
                    class="abs fill"
                    style="left: 9178.6px; top: 394.36px; width: 42.015px; height: 33.235px"
                    :src="imgEllipse25"
                    alt=""
                    data-node-id="1:70"
                />
                <img
                    class="abs fill"
                    style="left: 9228.77px; top: 400.63px; width: 42.015px; height: 33.235px"
                    :src="imgEllipse25"
                    alt=""
                    data-node-id="1:71"
                />
                <img
                    class="abs fill"
                    style="left: 9189.89px; top: 404.39px; width: 15.677px; height: 15.677px"
                    :src="imgEllipse27"
                    alt=""
                    data-node-id="1:72"
                />
                <img
                    class="abs fill"
                    style="left: 9236.29px; top: 408.16px; width: 17.558px; height: 17.558px"
                    :src="imgEllipse28"
                    alt=""
                    data-node-id="1:73"
                />
                <!-- 1:74 image 70 -->
                <img
                    class="abs cover"
                    style="left: 9035px; top: 315px; width: 349.285px; height: 335.211px"
                    :src="imgImage70"
                    alt="Illustration: Comic-Figur"
                    data-node-id="1:74"
                />
                <!-- 1:75 image 51 (x-gespiegelt) -->
                <img
                    class="abs mx-flip"
                    style="left: 980px; top: 531px; width: 422.695px; height: 405.664px"
                    :src="imgImage70"
                    alt=""
                    data-node-id="1:75"
                />
                <!-- 1:77 image 67 (Planeten) -->
                <img
                    class="abs cover"
                    style="left: 2107px; top: 274px; width: 418px; height: 318px"
                    :src="imgImage67"
                    alt="Illustration: Planeten"
                    data-node-id="1:77"
                />
                <!-- 1:78 image 65 -->
                <img
                    class="abs cover"
                    style="left: 9037px; top: 318px; width: 345px; height: 329px"
                    :src="imgImage65"
                    alt="Illustration: Comic-Figur"
                    data-node-id="1:78"
                />
                <!-- 1:79 image 69 (Modelleisenbahn) -->
                <img
                    class="abs cover"
                    style="left: 2965px; top: 618px; width: 381px; height: 217px"
                    :src="imgImage69"
                    alt="Illustration: Modelleisenbahn"
                    data-node-id="1:79"
                />
                <!-- 1:80 LLMs generieren Antworten ... -->
                <p
                    class="abs pp-body-strong"
                    style="left: 3903px; top: 162px; width: 776px"
                    data-node-id="1:80"
                >
                    LLMs generieren Antworten, indem sie das statistisch wahrscheinlichste nächste
                    Token vorhersagen. Es basiert also auf Wahrscheinlichkeiten, nicht auf
                    Faktenprüfung.
                </p>
            </div>
        </div>
        <!-- Spiel-Abbruch: viewport-fest platziert (neben Overlay-Steuerung), immer erreichbar -->
        <button
            v-if="playing"
            class="pp-game-back"
            type="button"
            aria-label="Mini Game beenden"
            @click="closeGame"
        >
            ← Panorama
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
    width: 10583.008px;
    height: 1024px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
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

/* 1:25 Vector 17: zentriert im Wrapper, nur rotiert (kein Flip) */
.ss-vector17 {
    display: block;
    max-width: none;
    rotate: -15.06deg;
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
    color: #e0673c;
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
}

.pp-mini-title {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 700;
    font-size: 40px;
    color: #e0673c;
    letter-spacing: -0.44px;
    line-height: 1.5;
}

/* Sprechblase 1:35 (rotiert + gespiegelt wie im Original) */
.speech-rot {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.speech-box {
    width: 517.138px;
    height: 391px;
    background: #fff;
    border: 1px solid #f28705;
    border-radius: 150px 150px 0 150px;
    /* scaleY(-1) * rotate(176.46deg) === scaleX(-1) * rotate(-176.46deg) */
    transform: scaleX(-1) rotate(-176.46deg);
}

/* Spiel-Bühne: füllt die rosa Fläche (Node 1:34) komplett aus — kein extra Fenster */
.pp-game-stage {
    position: absolute;
    left: 6381px;
    top: 0;
    width: 1835px;
    height: 1024px;
    padding: 88px 0 26px;
    overflow-y: auto;
    overflow-x: hidden;
    box-sizing: border-box;
    scrollbar-width: thin;
    scrollbar-color: rgba(224, 103, 60, 0.45) transparent;
    touch-action: pan-y;
}

.pp-game-stage-inner {
    max-width: 1720px;
    margin: 0 auto;
    padding: 0 40px;
}

/* Game-Komponente auf der Bühne einpassen (überschreibt dessen Viewport-Basis).
   Zoom 1.9: Das Spiel (Basis 850px) füllt die rosa Fläche; Fließtext landet
   damit beim Panorama-Body-Text (17px * 1.9 ≈ 32px Design-Maßstab). */
.pp-game-stage :deep(.game1-root) {
    zoom: 1.9;
    max-height: none;
    overflow-y: visible;
    touch-action: pan-y;
    /* Typo wie im Overlay: Lora überall, Cabinet Grotesk für Headlines/Buttons */
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* Abbruch-Button: außerhalb des skalierten Canvas viewport-fest (neben Overlay-Steuerung) */
.pp-game-back {
    position: fixed;
    left: 74px;
    top: 18px;
    z-index: 20;
    padding: 9px 16px;
    border: 1px solid #ffd8c9;
    border-radius: 10px;
    background: #fff;
    color: #e0673c;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif);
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
