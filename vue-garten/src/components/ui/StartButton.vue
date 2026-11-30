<script setup>
// Einheitlicher Start-CTA aller Startscreens (Nutzer: gleiche Größe, Farbe,
// Schrift und Position überall). Eigenes <button> statt BaseButton-Wrapper,
// damit die cqh-Maße und die Absolut-Position im Baustein liegen — ohne
// Spezifitäts-Kampf mit den BaseButton-Größenklassen. Hover folgt dem
// BaseButton-Primary-Look. Muss direktes Kind einer cqh-Bühne sein.
defineEmits(["click"])
</script>

<template>
    <button class="start-cta" type="button" @click="$emit('click')">
        <slot />
    </button>
</template>

<style scoped>
/* Orange-Pill 205×79, Text 28 Extrabold — Werte aus den Mocks
   (z. B. Figma 23:42), vorher in 9 Games dupliziert. */
.start-cta {
    position: absolute;
    top: 87.222%; /* 942/1080 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    padding: 2.222cqh 3.704cqh; /* 24/40 */
    border: none;
    border-radius: 999px;
    background: var(--pp-accent);
    color: #fff;
    font-family: var(--pp-heading-font);
    font-size: 2.593cqh; /* 28/10,8 */
    font-weight: 800;
    line-height: 2.87cqh; /* 31/10,8 */
    letter-spacing: normal;
    cursor: pointer;
    box-shadow: none;
    transition:
        background 0.15s ease,
        transform 0.15s ease,
        box-shadow 0.15s ease;
}

.start-cta:hover {
    background: #c9552e;
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(224, 103, 60, 0.35);
}

.start-cta:focus-visible {
    outline: 2px solid #0b27c6;
    outline-offset: 2px;
}
</style>
