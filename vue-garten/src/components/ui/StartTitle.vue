<script setup>
// Einheitliche Game-Headline für alle Startscreens (Nutzer: gleiche Größe,
// Farbe, Schrift und Position überall). Muss direktes Kind einer cqh-Bühne
// sein (Container mit container-type: size) — 5cqh = 54 px im 1920×1080-Mock.
defineProps({
    text: { type: String, required: true },
})
</script>

<template>
    <h2 class="start-title">{{ text }}</h2>
</template>

<style scoped>
/* h2 im Selektor, damit das Baustein-Stylesheet die gameX-root-h2-Regeln
   (z. B. letter-spacing aus Game 2) zuverlässig schlägt. */
h2.start-title {
    position: absolute;
    top: 7.037%; /* 76/1080 */
    left: 0;
    right: 0;
    margin: 0;
    text-align: center; /* selbstzentriert — unabhängig vom Einbauort */
    font-family: var(--pp-heading-font);
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.1cqh; /* -1,08/10,8 */
    color: var(--pp-accent);
}
</style>
