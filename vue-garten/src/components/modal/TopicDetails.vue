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
/* Kleines Themen-Fenster nach FigCraft „Frame 7" (Node 1711/1712,
   600×1080): orange Cabinet-Grotesk-Headline (74px) über der
   Lora-Beschreibung (30px, max. 457px), darunter der Verwandten-Block
   mit Pills, unten zentriert der „Weiter geht's"-Knopf in die Große
   Ansicht. Alles im normalen Textfluss — wird die Headline mehrzeilig,
   rückt der folgende Text von selbst nach oben (Nutzerwunsch). */
.detail-panel {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    padding: 103px 69px 0;
}

.detail-title {
    margin: 0;
    color: #e56837;
    font-family: var(--pp-heading-font);
    font-size: 74px;
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.1;
}

.detail-description {
    margin: 32px 0 0;
    max-width: 457px;
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: 30px;
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.5;
}

.related-heading {
    margin: 107px 0 0;
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: 30px;
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.5;
}

.related-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 18px 17px;
    margin-top: 26px;
}

/* Pill exakt nach dem Komponenten-Set „Pill" (FigCraft Node 1474) —
   gleicher Stil wie die Endscreen-Pills: keine Füllung, 2px blauer
   Rand + blauer Text; Hover füllt blau (300ms easeOut). */
.related-pill {
    display: inline-flex;
    align-items: center;
    height: 45px;
    padding: 0 16px;
    border: 2px solid #0b27c6;
    border-radius: 100px;
    background: transparent;
    color: #0b27c6;
    font-family: var(--pp-heading-font);
    font-size: 28px;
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

/* „Weiter geht's" unten zentriert, 56px über dem unteren Rand
   (Design: y945 + h79 bei 1080) — orangefüllte Pille mit Extra-Bold-
   Beschriftung, Hover wie der Game-Primary-Button. */
.detail-footer {
    margin-top: auto;
    display: flex;
    justify-content: center;
    padding: 40px 0 56px;
}

.detail-continue {
    padding: 24px 40px;
    border: none;
    border-radius: 999px;
    background: var(--pp-accent);
    color: #fff;
    font-family: var(--pp-heading-font);
    font-size: 28px;
    font-weight: 800;
    line-height: 31px;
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
        padding: 64px 32px 0;
    }

    .detail-title {
        font-size: 48px;
    }

    .detail-description,
    .related-heading {
        font-size: 20px;
    }

    .related-heading {
        margin-top: 56px;
    }

    .related-pill {
        height: 38px;
        padding: 0 12px;
        font-size: 18px;
    }

    .detail-continue {
        padding: 16px 28px;
        font-size: 20px;
        line-height: 1.1;
    }
}
</style>
