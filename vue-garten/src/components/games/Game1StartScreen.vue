<script setup>
// Game 1 – Startscreen (Figma 31:83, „Das nächste Wort, bitte!“).
//
// Titel, animierte Illustration (Game1StartArt), Aufgabenbox und CTA in
// einer 1:1-Bühne. Die Größe gibt der Einbauort vor, der Inhalt skaliert
// über cqh (1 cqh = 1 % der Bühnenhöhe = 10,8 Frame-px des 1920×1080-
// Figma-Frames):
// - Modal-Pfad (Game1TokenGame): cqh-Bühne wie bei Game 2/3/4
//   (aspect-ratio 1920/1502, max-height aus dem Viewport).
// - Panorama-Pfad (Game1Panorama): füllt die rosa Spiel-Bühne
//   (1835×1024 Design-px) und ersetzt dort die alte „Mini Game /
//   Probiere es selbst aus!“-Karte.
// „Los geht’s“ emitiert `start` – der Einbauort entscheidet, was
// gestartet wird (Runden im Modal, Spiel-Bühne im Panorama).
import BaseButton from "@/components/ui/BaseButton.vue"
import Game1StartArt from "./Game1StartArt.vue"
import { game1Data } from "@/data/games/game1"

const emit = defineEmits(["start"])
</script>

<template>
    <div class="game1-start-screen">
        <h2 class="game1-title">{{ game1Data.title }}</h2>

        <Game1StartArt class="game1-art" />

        <div class="game1-task-box">
            <div class="game1-task-inner">
                <span class="game1-task-label">{{ game1Data.task.label }}</span>
                <p class="game1-task-text">{{ game1Data.task.text }}</p>
            </div>
        </div>

        <BaseButton class="game1-cta" variant="primary" size="md" @click="emit('start')">
            Los geht’s
        </BaseButton>
    </div>
</template>

<style scoped>
/* Bühne: die Größe kommt vom Einbauort (Modal-Bühne bzw. Panorama-
   Spiel-Bühne); alle Positionen/Maße sind 1:1 aus Figma 31:83 und
   hängen an cqh. */
.game1-start-screen {
    position: relative;
    width: 100%;
    height: 100%;
    container-type: size;
    text-align: center;
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert (31:87) */
.game1-start-screen .game1-title {
    position: absolute;
    top: 7.037%; /* 76/1080 */
    left: 0;
    right: 0;
    margin: 0;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.1cqh; /* -1,08/10,8 */
    color: #e56837;
}

/* Illustration (image 267): 725×301, top 253/1080, Mittelpunkt
   86,5 Frame-px rechts der Frame-Mitte (31:91) */
.game1-start-screen .game1-art {
    position: absolute;
    top: 23.426%; /* 253/1080 */
    left: calc(50% + 8.009cqh); /* +86,5/10,8 */
    transform: translateX(-50%);
    width: 67.13cqh; /* 725/10,8 */
    height: 27.87cqh; /* 301/10,8 */
}

/* Aufgabe-Box („Zielsatz“): 1243×254, Creme, Radius 32 (31:89) */
.game1-start-screen .game1-task-box {
    position: absolute;
    top: 60.093%; /* 649/1080 */
    left: 0;
    right: 0;
    width: 115.093cqh; /* 1243/10,8 */
    min-height: 23.519cqh; /* 254/10,8 */
    margin: 0 auto;
    padding: 2.963cqh; /* 32/10,8 */
    border-radius: 2.963cqh;
    background: #fff5ef;
    display: flex;
    justify-content: center;
    text-align: left;
}

/* Textblock: 1074 Frame-px breit, horizontal im Box-Zentrum */
.game1-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Aufgabe“ + Fließtext: Lora, einheitliche 42-px-Zeilenhöhe;
   Text hier 26 px (Figma 31:90) mit Absatzumbruch per \n */
.game1-start-screen .game1-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game1-start-screen .game1-task-text {
    margin: 0;
    font-size: 2.407cqh; /* 26/10,8 */
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
    white-space: pre-line;
}

/* CTA „Los geht’s“: Orange-Pill, Text 28 Extrabold (31:85) */
.game1-start-screen .game1-cta {
    position: absolute;
    top: 87.222%; /* 942/1080 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    padding: 2.222cqh 3.704cqh; /* 24/40 */
    border-radius: 999px;
    background: #e56837;
    box-shadow: none;
    font-size: 2.593cqh; /* 28/10,8 */
    font-weight: 800;
    line-height: 2.87cqh; /* 31/10,8 */
    letter-spacing: normal;
}
</style>
