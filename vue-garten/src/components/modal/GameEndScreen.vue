<script setup>
import { computed } from "vue"
import BaseButton from "@/components/ui/BaseButton.vue"
// Zentrale Endscreen-Texte: Änderungen bitte in src/data/endscreens.js vornehmen
import { endscreenTexts, endscreenContents } from "@/data/endscreens"
// Zettel-Zeichnungen aus FigCraft (je eine Variante pro Spiel, blauer
// Handzeichnungs-Stil). Schlüssel = drawing-Feld in endscreenContents.
import zettelGame3 from "@/assets/endscreens/zettel-game3.svg"

const drawings = {
    "zettel-game3": zettelGame3,
}

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
})

const emit = defineEmits(["complete", "replay"])

const content = computed(() => endscreenContents[props.topic.id] ?? null)
</script>

<template>
    <div v-if="content" class="game-end">
        <h2 class="game-end-headline">{{ endscreenTexts.headline }}</h2>

        <div class="game-end-zettel">
            <img class="game-end-drawing" :src="drawings[content.drawing]" alt="" />

            <div class="game-end-text">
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
/* Spiel-Endscreen — Vorlage: Frame „Game3" aus FigCraft (1920×1080).
   1:1-Bühne wie die Spiel-Startscreens: Positionen als Prozentwerte des
   Frames, Maße und Typografie in cqh (1 cqh = 1 % der Fensterhöhe =
   10,8 Frame-px). Deckt die gesamte Große Ansicht (inset 0) und liegt
   unter den Fenster-Icons und dem Belohnungs-Popup (z 10000). */
.game-end {
    position: absolute;
    inset: 0;
    z-index: 9000;
    background: #ffffff;
    overflow: hidden;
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

/* Zettel: weißes Papier 1244×995 mittig (x Mitte 960), oben 42/1080;
   die blaue Handzeichnung (Rahmen + Pins) liegt als SVG darüber. */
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
