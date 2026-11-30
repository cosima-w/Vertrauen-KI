<script setup>
// Aufgabenkasten der Startscreens: Cream-Box mit Label („Aufgabe“ o. ä.)
// und Fließtext — überall gleiche Größe, Typo und Position (Nutzer).
// Muss direktes Kind einer cqh-Bühne sein (container-type: size).
defineProps({
    label: { type: String, default: "Aufgabe" },
    text: { type: String, required: true },
})
</script>

<template>
    <div class="task-box">
        <div class="task-inner">
            <span class="task-label">{{ label }}</span>
            <p class="task-text">{{ text }}</p>
        </div>
    </div>
</template>

<style scoped>
/* Aufgabe-Box: 1243×254, Creme, Radius 32 — Werte aus den Mocks
   (z. B. Figma 31:89), vorher in 9 Games dupliziert. */
.task-box {
    position: absolute;
    top: 60.093%; /* 649/1080 */
    left: 0;
    right: 0;
    width: 115.093cqh; /* 1243/10,8 */
    min-height: 23.519cqh; /* 254/10,8 */
    margin: 0 auto;
    padding: 2.963cqh; /* 32/10,8 */
    border-radius: 2.963cqh;
    background: var(--pp-cream);
    display: flex;
    justify-content: center;
    text-align: left;
}

/* Textblock: 1074 Frame-px breit, horizontal im Box-Zentrum */
.task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* Label + Fließtext: Lora 27/26, einheitliche 42-px-Zeilenhöhe;
   Absatzumbrüche im Text per \n (pre-line). */
.task-label {
    display: block;
    font-family: var(--pp-heading-font);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: var(--pp-accent);
}

.task-text {
    margin: 0;
    font-size: 2.5cqh;
    font-weight: 600;
    line-height: 3.889cqh;
    color: var(--pp-ink);
    white-space: pre-line;
}
</style>
