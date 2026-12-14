<script setup>
import BaseButton from "@/components/ui/BaseButton.vue"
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
            <BaseButton variant="primary" @click="emit('expand')">
                {{ overlayTexts.details.continueLabel }}
            </BaseButton>
        </div>
    </div>
</template>

<style scoped>
/* Kleines Themen-Fenster nach FigCraft „Frame 7" (Node 1711/1712,
   600×1080). Headline, Beschreibung und Pills benutzen DIESELben
   vw-clamp-Formeln wie der Endscreen („End-Screen2", RelatedEndscreen) —
   sie sind damit bei jeder Fensterbreite exakt so groß wie dort und
   schrumpfen mit dem Fenster mit. Die vertikalen Abstände sind kompakt
   gehalten, damit der Inhalt ohne Scrollen in die screenhohe (100vh)
   Fläche passt (Nutzerfeedback 12/2026); alles bleibt im normalen
   Textfluss — eine mehrzeilige Headline schiebt den folgenden Text
   von selbst nach oben. */
.detail-panel {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    padding: min(103px, 9vh) 69px 0;
}

/* Headline — identisch zur Endscreen-Titel-Typo */
.detail-title {
    margin: 0;
    color: #e56837;
    font-family: var(--pp-heading-font);
    font-size: clamp(34px, 3.854vw, 74px);
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.1;
}

/* Beschreibung — identisch zur Endscreen-Unterzeile */
.detail-description {
    margin: 24px 0 0;
    max-width: 457px;
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: clamp(17px, 1.5625vw, 30px);
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.5;
}

.related-heading {
    margin: 48px 0 0;
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: clamp(17px, 1.5625vw, 30px);
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.5;
}

.related-pills {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(10px, 0.885vw, 17px);
    margin-top: 24px;
}

/* Pill exakt nach dem Komponenten-Set „Pill" (FigCraft Node 1474) —
   gleiche Größen wie die Endscreen-Pills: keine Füllung, 2px blauer
   Rand + blauer Text; Hover füllt blau (300ms easeOut). */
.related-pill {
    display: inline-flex;
    align-items: center;
    height: clamp(38px, 2.344vw, 45px);
    padding: 0 clamp(12px, 0.833vw, 16px);
    border: 2px solid #0b27c6;
    border-radius: 100px;
    background: transparent;
    color: #0b27c6;
    font-family: var(--pp-heading-font);
    font-size: clamp(18px, 1.458vw, 28px);
    font-weight: 700;
    letter-spacing: 0.0036em;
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

/* „Weiter geht's" unten zentriert, 56px über dem unteren Rand — ein
   ganz normaler App-Button (BaseButton primary, Standardgröße), wie
   alle anderen Buttons der Website. */
.detail-footer {
    margin-top: auto;
    display: flex;
    justify-content: center;
    padding: 24px 0 56px;
}

@media (max-width: 700px) {
    .detail-panel {
        padding: 48px 32px 0;
    }
}
</style>
