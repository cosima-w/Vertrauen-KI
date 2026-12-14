<script setup>
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts } from "@/data/overlays"

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
    related: {
        type: Array,
        default: () => [],
    },
})

const emit = defineEmits(["navigate", "expand"])
</script>

<template>
    <div class="detail-panel">
        <h2 class="detail-title">{{ props.topic.name }}</h2>

        <p class="detail-description">{{ props.topic.description }}</p>

        <p class="related-heading">{{ overlayTexts.details.relatedHeading }}</p>

        <div class="related-pills">
            <button
                v-for="relatedTopic in props.related"
                :key="relatedTopic.id"
                class="related-pill"
                type="button"
                @click="emit('navigate', relatedTopic)"
            >
                {{ relatedTopic.name }}
            </button>
        </div>

        <div class="detail-footer">
            <button class="detail-continue" type="button" @click="emit('expand')">
                {{ overlayTexts.details.continueLabel }}
            </button>
        </div>
    </div>
</template>

<style scoped>
/* Kleines Themen-Fenster im Größenkanon der Game-Startscreens
   (ui/StartTitle, ui/TaskBox, ui/StartButton — Nutzer 12/2026):
   Headline 5cqh Bold orange, Lora-Text 2,5cqh, „Weiter geht's" wie der
   Start-CTA (orange Pille, 28px Extra Bold). cqh = 1 % der Fensterhöhe
   (kein Container-Vorfahre im Modal → Viewport-Fallback), damit alles
   wie bei den Games mit der Fensterhöhe mitwächst — im 1920×1080-Mock:
   1cqh = 10,8px. Pills entsprechend kleiner (Höhe 3,5cqh / Schrift
   2cqh). Vertikal kompakt, damit der Inhalt ohne Scrollen in die
   screenhohe Fläche passt; alles im normalen Textfluss. */
.detail-panel {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    padding: 7.037vh 69px 0; /* Titel-Top wie bei den Startscreens: 76/1080 */
}

/* Headline — identisch zu ui/StartTitle (Größe/Farbe/Schrift) */
.detail-title {
    margin: 0;
    color: var(--pp-accent);
    font-family: var(--pp-heading-font);
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    letter-spacing: -0.1cqh; /* -1,08/10,8 */
    line-height: 1.2;
}

/* Beschreibung — identisch zum TaskBox-Fließtext */
.detail-description {
    margin: 2.222cqh 0 0; /* 24/10,8 */
    max-width: 457px;
    color: var(--pp-ink);
    font-family: var(--pp-body-font);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 600;
    line-height: 3.889cqh; /* 42/10,8 */
}

.related-heading {
    margin: 4.444cqh 0 0; /* 48/10,8 */
    color: var(--pp-ink);
    font-family: var(--pp-body-font);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 600;
    line-height: 3.889cqh; /* 42/10,8 */
}

.related-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 1.111cqh; /* 12/10,8 */
    margin-top: 2.222cqh; /* 24/10,8 */
}

/* Pills entsprechend kleiner als die Endscreen-Pills (Höhe 45/Schrift 28):
   Höhe 3,5cqh (38/10,8), Schrift 2cqh (~22/10,8). Stil wie das Pill-Set
   „Pill" (FigCraft Node 1474): keine Füllung, 2px blauer Rand, Hover
   füllt blau (300ms easeOut). */
.related-pill {
    display: inline-flex;
    align-items: center;
    height: 3.5cqh; /* 38/10,8 */
    padding: 0 1.296cqh; /* 14/10,8 */
    border: 2px solid #0b27c6;
    border-radius: 100px;
    background: transparent;
    color: #0b27c6;
    font-family: var(--pp-heading-font);
    font-size: 2cqh; /* ~22/10,8 */
    font-weight: 700;
    line-height: 1;
    cursor: pointer;
    transition:
        background-color 0.3s ease-out,
        color 0.3s ease-out;
}

.related-pill:hover {
    background: #0b27c6;
    color: #ffffff;
}

.related-pill:focus-visible {
    outline: 3px solid #0b27c6;
    outline-offset: 2px;
}

/* „Weiter geht's" unten zentriert — identisch zum Game-Start-CTA
   (ui/StartButton): orange Pille, 28px Extra Bold, Hover dunkler. */
.detail-footer {
    margin-top: auto;
    display: flex;
    justify-content: center;
    padding: 2.222cqh 0 5.185cqh; /* 24 / 56 über dem unteren Rand */
}

.detail-continue {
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
    transition:
        background 0.15s ease,
        transform 0.15s ease,
        box-shadow 0.15s ease;
}

.detail-continue:hover {
    background: #c9552e;
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(224, 103, 60, 0.35);
}

.detail-continue:focus-visible {
    outline: 2px solid #0b27c6;
    outline-offset: 2px;
}

@media (max-width: 700px) {
    .detail-panel {
        padding: 48px 32px 0;
    }
}
</style>
