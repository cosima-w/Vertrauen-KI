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
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import Game1StartArt from "./Game1StartArt.vue"
import { game1Data } from "@/data/games/game1"

const emit = defineEmits(["start"])
</script>

<template>
    <div class="game1-start-screen">
        <StartTitle :text="game1Data.title" />

        <Game1StartArt class="game1-art" />

        <TaskBox :label="game1Data.task.label" :text="game1Data.task.text" />

        <StartButton @click="emit('start')">
            Los geht’s
        </StartButton>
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
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* Titel, Aufgabenkasten und Start-CTA: ui/StartTitle, ui/TaskBox,
   ui/StartButton (Kanon-Positionen wie in allen Games; der Task-Text
   ging von 26 px auf die einheitlichen 27 px über). */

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

</style>
