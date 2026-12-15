<script setup>
import { computed } from "vue"
import BaseButton from "@/components/ui/BaseButton.vue"
// Zentrale Endscreen-Texte: Änderungen bitte in src/data/endscreens.js vornehmen
import { endscreenTexts, endscreenContents } from "@/data/endscreens"
// Zettel-Zeichnungen aus FigCraft (je eine Variante pro Spiel, blauer
// Handzeichnungs-Stil). Schlüssel = drawing-Feld in endscreenContents.
import zettelGame1 from "@/assets/endscreens/zettel-game1.svg"
import zettelGame2 from "@/assets/endscreens/zettel-game2.svg"
import zettelGame3 from "@/assets/endscreens/zettel-game3.svg"
import zettelGame4 from "@/assets/endscreens/zettel-game4.svg"
import zettelGame5 from "@/assets/endscreens/zettel-game5.svg"
import zettelGame6 from "@/assets/endscreens/zettel-game6.svg"
import zettelGame7 from "@/assets/endscreens/zettel-game7.svg"
import zettelGame8 from "@/assets/endscreens/zettel-game8.svg"
import zettelGame9 from "@/assets/endscreens/zettel-game9.svg"
import zettelGame10 from "@/assets/endscreens/zettel-game10.svg"

const drawings = {
    "zettel-game1": zettelGame1,
    "zettel-game2": zettelGame2,
    "zettel-game3": zettelGame3,
    "zettel-game4": zettelGame4,
    "zettel-game5": zettelGame5,
    "zettel-game6": zettelGame6,
    "zettel-game7": zettelGame7,
    "zettel-game8": zettelGame8,
    "zettel-game9": zettelGame9,
    "zettel-game10": zettelGame10,
}

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
    // "left" = gleitet beim Schließen nach links raus (weiter zu „Verwandte
    // Themen“), "right" = nach rechts zurück („Nochmal spielen“ zum Spiel).
    closing: {
        type: String,
        default: null,
    },
})

const emit = defineEmits(["complete", "replay"])

const content = computed(() => endscreenContents[props.topic.id] ?? null)

// Zettel- und Text-Geometrie pro Spiel, aus den FigCraft-Mock-Frames
// („Game1"–„Game10", je 1920×1080): Der Zettel bekommt Größe und Top in
// cqh (1 cqh = 10,8 Frame-px) und steht horizontal auf seiner Mock-Mitte
// (Prozent der Frame-Breite, translateX(-50%)); der Auflösungstext liegt
// in Prozent RELATIV zum Zettel. Fehlt ein Eintrag, gelten die
// Game-3-Werte aus dem CSS unten.
const geometries = {
    "zettel-game1": {
        zettel: { left: "50.034%", top: "9.427cqh", width: "99.847cqh", height: "79.446cqh" },
        text: { left: "28.703%", top: "28.227%", width: "42.565%" },
    },
    "zettel-game2": {
        zettel: { left: "50.729%", top: "11.481cqh", width: "100.926cqh", height: "75cqh" },
        text: { left: "24.679%", top: "31.358%", width: "52.936%" },
    },
    "zettel-game4": {
        zettel: { left: "50%", top: "10.37cqh", width: "108.912cqh", height: "87.13cqh" },
        text: { left: "19.904%", top: "30.499%", width: "67.673%" },
    },
    // Game 5: Zettel läuft im Mock oben über den Frame hinaus (top negativ)
    "zettel-game5": {
        zettel: { left: "50%", top: "-7.222cqh", width: "142.593cqh", height: "114.167cqh" },
        text: { left: "19.156%", top: "41.687%", width: "59.286%" },
    },
    "zettel-game6": {
        zettel: { left: "48.698%", top: "11.667cqh", width: "92.593cqh", height: "74.074cqh" },
        text: { left: "21.1%", top: "24.5%", width: "56.5%" },
    },
    "zettel-game7": {
        zettel: { left: "50%", top: "12.963cqh", width: "95.37cqh", height: "74.074cqh" },
        text: { left: "11.748%", top: "28.5%", width: "79.709%" },
    },
    // Game 8: Zettel läuft im Mock oben und unten über den Frame hinaus
    "zettel-game8": {
        zettel: { left: "46.729%", top: "-4.559cqh", width: "118.018cqh", height: "100.881cqh" },
        text: { left: "37.745%", top: "32.789%", width: "35.384%" },
    },
    "zettel-game9": {
        zettel: { left: "50.313%", top: "14.167cqh", width: "92.593cqh", height: "68.519cqh" },
        text: { left: "25.6%", top: "44.459%", width: "50.9%" },
    },
    "zettel-game10": {
        zettel: { left: "50%", top: "11.852cqh", width: "92.593cqh", height: "74.074cqh" },
        text: { left: "22.9%", top: "38.75%", width: "56.3%" },
    },
}

const zettelStyle = computed(() => {
    const geo = content.value ? geometries[content.value.drawing] : null
    return geo ? geo.zettel : null
})

const textStyle = computed(() => {
    const geo = content.value ? geometries[content.value.drawing] : null
    return geo ? geo.text : null
})
</script>

<template>
    <div
        v-if="content"
        class="game-end"
        :class="{ 'is-closing-left': props.closing === 'left', 'is-closing-right': props.closing === 'right' }"
    >
        <h2 class="game-end-headline">{{ endscreenTexts.headline }}</h2>

        <div class="game-end-zettel" :style="zettelStyle">
            <img class="game-end-drawing" :src="drawings[content.drawing]" alt="" />

            <div class="game-end-text" :style="textStyle">
                <p
                    v-for="block in content.blocks"
                    :key="block.text"
                    :class="{ 'is-bold': block.bold, 'has-gap': block.gap === 'big' }"
                >
                    {{ block.text }}
                </p>
            </div>
        </div>

        <BaseButton
            variant="pill"
            class="game-end-btn game-end-replay"
            @click="emit('replay')"
        >
            {{ endscreenTexts.replayLabel }}
        </BaseButton>
        <BaseButton
            variant="primary"
            class="game-end-btn game-end-complete"
            @click="emit('complete')"
        >
            {{ endscreenTexts.completeLabel }}
        </BaseButton>
    </div>
</template>

<style scoped>
/* Spiel-Endscreen — Vorlage: Frames „Game1"–„Game10" aus FigCraft
   (1920×1080). 1:1-Bühne wie die Spiel-Startscreens: Positionen als
   Prozentwerte des Frames, Maße und Typografie in cqh (1 cqh = 1 % der
   Fensterhöhe = 10,8 Frame-px). Deckt die gesamte Große Ansicht (inset 0)
   und liegt unter den Fenster-Icons und dem Belohnungs-Popup (z 10000).
   Die Zettel-/Text-Geometrie pro Spiel steht oben in `geometries` —
   die Werte hier unten sind der Game-3-Fallback. */
.game-end {
    position: absolute;
    inset: 0;
    z-index: 9000;
    background: #ffffff;
    overflow: hidden;
    /* Gleitet von rechts herein statt hart zu erscheinen — wirkt wie der
       bekannte horizontale Sektions-Scroll (gleiche Kurve wie panel-in
       des Modals). */
    animation: game-end-in 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes game-end-in {
    from {
        transform: translateX(100%);
    }
    to {
        transform: translateX(0);
    }
}

/* Schließen: nach links weiter zu „Verwandte Themen“ (nach dem Belohnungs-
   Popup) bzw. nach rechts zurück zum Spiel („Nochmal spielen“) — wieder
   als Gleitbewegung in Scrollrichtung; forwards hält die Endposition bis
   die Komponente ausgehängt wird. */
.game-end.is-closing-left {
    animation: game-end-out-left 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.game-end.is-closing-right {
    animation: game-end-out-right 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes game-end-out-left {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(-100%);
    }
}

@keyframes game-end-out-right {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(100%);
    }
}

/* Kopfzeile „Reflexion“: Cabinet Grotesk Bold 54, orange, zentriert
   (Text-Top 67,5/1080, Zeilenhöhe 120 %, Laufweite −2 %). Farbe über
   --pp-accent (vereinheitlichte App-Palette statt Mock-#E56837). */
.game-end-headline {
    position: absolute;
    top: 6.25cqh; /* 67,5/10,8 */
    left: 0;
    right: 0;
    margin: 0;
    color: var(--pp-accent);
    font-family: var(--pp-heading-font);
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    text-align: center;
    /* Über dem Zettel stacken: dessen weiße Papierfläche (SVG enthält nur
       die blauen Handzeichnungen) reicht bis in seinen transparenten
       oberen Rand hinein und würde die Headline sonst verdecken — im
       Mock steht „Reflexion" genau in diesem Randbereich. */
    z-index: 1;
}

/* Zettel (Game-3-Fallback): weißes Papier 1244×995 mittig (x Mitte 960),
   oben 42/1080; die blaue Handzeichnung (Rahmen + Pins) liegt als SVG
   darüber. Andere Spiele überschreiben per Inline-Style aus `geometries`. */
.game-end-zettel {
    position: absolute;
    left: 50%;
    top: 3.889cqh; /* 42/10,8 */
    transform: translateX(-50%);
    width: 115.185cqh; /* 1244/10,8 */
    height: 92.13cqh; /* 995/10,8 */
    background: #ffffff;
}

.game-end-drawing {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

/* Auflösungstext: Lora Medium 30/150 %, #332c29, Laufweite −1,1 % —
   exakt an Design-Koordinaten innerhalb des Papiers (525−338/1244 usw.). */
.game-end-text {
    position: absolute;
    left: 15.032%; /* 187/1244 */
    top: 32.06%; /* 319/995 */
    width: 75.402%; /* 938/1244 */
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: 2.778cqh; /* 30/10,8 */
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.5;
}

.game-end-text p {
    margin: 0;
    /* base.css setzt per Universal-Selektor font-weight: normal auf alle
       Elemente — das schlägt die Vererbung. Mock: Lora Medium 500. */
    font-weight: 500;
}

/* Leerzeile zwischen Absätzen (�� im Mock) — eine Zeilenhöhe bei 150 %. */
.game-end-text p.has-gap {
    margin-top: 4.167cqh; /* 45/10,8 */
}

.game-end-text p.is-bold {
    font-weight: 700;
}

/* Zwei Knöpfe unten nebeneinander (79 hoch, Text 28 Bold): Outline-Pill
   in Orange und gefüllte Primär-Pill — Positionen exakt aus dem Mock. */
.game-end .game-end-btn {
    position: absolute;
    top: 87.5%; /* 945/1080 */
    height: 7.315cqh; /* 79/10,8 */
    padding: 0;
    border-radius: 999px;
    font-size: 2.593cqh; /* 28/10,8 */
    font-weight: 700;
}

.game-end .game-end-replay {
    left: 34.583%; /* 664/1920 */
    width: 26.574cqh; /* 287/10,8 */
    border: 2px solid var(--pp-accent);
    background: transparent;
    color: var(--pp-accent);
}

.game-end .game-end-replay:hover:not(:disabled) {
    background: var(--pp-accent);
    color: #ffffff;
}

.game-end .game-end-complete {
    left: 50.729%; /* 974/1920 */
    width: 21.296cqh; /* 230/10,8 */
}
</style>
