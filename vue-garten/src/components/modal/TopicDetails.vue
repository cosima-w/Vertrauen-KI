<script setup>
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { computed } from "vue"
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

// Optionaler Durchstreichen-Anteil der Beschreibung: topics.js kann per
// „strikeSuffix" den exakten Endabsatz markieren, der im Overlay
// durchgestrichen erscheint (z. B. Knowledge Cutoff). Ohne Feld bleibt
// alles normal.
const strikeSplit = computed(() => {
    const suffix = props.topic?.strikeSuffix
    const desc = props.topic?.description ?? ""
    if (suffix && desc.endsWith(suffix)) {
        return { plain: desc.slice(0, desc.length - suffix.length), struck: suffix }
    }
    return { plain: desc, struck: "" }
})
</script>

<template>
    <div class="detail-panel">
        <h2 class="detail-title">{{ props.topic.name }}</h2>

        <p class="detail-description">{{ strikeSplit.plain }}<span v-if="strikeSplit.struck" class="detail-strike">{{ strikeSplit.struck }}</span></p>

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
/* Kleines Themen-Fenster nach Design „Frame 7“ (FigCraft Node 1711,
   600×1080) — ALLE Maße in cqh (1cqh = 1 % der Fensterhöhe; kein
   Container-Vorfahre im Modal → Viewport-Fallback). Das Panel ist damit
   an jeder Fensterhöhe ein proportional skaliertes 600×1080-Design:
   bei 1080 exakt die Design-px (Headline 74, Lora-Text 30, Pills
   28/45, Button 28), auf großen Screens entsprechend GRÖSSER, auf
   kleinen entsprechend kleiner — ohne Scrollen (Nutzer 12/2026).
   Die zugehörige Panel-Breite skaliert im TopicModal mit (55,56cqh). */
.detail-panel {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    padding: 7.037cqh 6.389cqh 0; /* Titel-Top 76/1080, Seitenabstand 69/1080 */
}

/* Headline — Design „Frame 7“: 74px Cabinet Grotesk Medium, orange,
   Zeilenhöhe 110 %, Laufweite −1,1 % */
.detail-title {
    margin: 0;
    color: var(--pp-accent);
    font-family: var(--pp-heading-font);
    font-size: 6.852cqh; /* 74/10,8 */
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.1;
}

/* Beschreibung — Design: Lora Medium 30px, Zeilenhöhe 150 % */
.detail-description {
    margin: 2.222cqh 0 0; /* 24/10,8 */
    max-width: 42.315cqh; /* 457/10,8 */
    color: var(--pp-ink);
    font-family: var(--pp-body-font);
    font-size: 2.778cqh; /* 30/10,8 */
    font-weight: 500;
    line-height: 1.5;
}

/* Durchgestrichener Beschreibungs-Anteil (topics.js „strikeSuffix“,
   z. B. Knowledge Cutoff) — gleiche Typo, nur mit Linie. */
.detail-strike {
    text-decoration: line-through;
    text-decoration-thickness: 0.06em;
}

/* „Das sind die verwandten Themen:“ — gleiche Typo wie die Beschreibung */
.related-heading {
    margin: 4.444cqh 0 0; /* 48/10,8 */
    color: var(--pp-ink);
    font-family: var(--pp-body-font);
    font-size: 2.778cqh; /* 30/10,8 */
    font-weight: 500;
    line-height: 1.5;
}

.related-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 1.574cqh; /* 17/10,8 */
    margin-top: 2.222cqh; /* 24/10,8 */
}

/* Pills — Komponenten-Set „Pill“ (FigCraft Node 1474): keine Füllung,
   2px blauer Rand, 28px Bold, Höhe 45; Hover füllt blau (300ms easeOut). */
.related-pill {
    display: inline-flex;
    align-items: center;
    height: 4.167cqh; /* 45/10,8 */
    padding: 0 1.481cqh; /* 16/10,8 */
    border: 2px solid #0b27c6;
    border-radius: 100px;
    background: transparent;
    color: #0b27c6;
    font-family: var(--pp-heading-font);
    font-size: 2.593cqh; /* 28/10,8 */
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

/* „Weiter geht's“ unten zentriert, 56px über dem unteren Rand — wie der
   Game-Start-CTA: orange Pille, 28px Extra Bold, Hover dunkler. */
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
