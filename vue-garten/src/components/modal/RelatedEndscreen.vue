<script setup>
import { ref, watch } from "vue"
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts } from "@/data/overlays"
import { useProgressStore } from "@/stores/progress"
import { topics } from "@/data/topics"
// Maskottchen + orange Welle aus dem End-Screen (FigCraft
// „Masterarbeit - Desktop - 73": Node 673 als PNG 3x, Node 1473 als SVG)
import mascotUrl from "@/assets/maskottchen.png"
import welleUrl from "@/assets/endscreen-welle.svg"

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
})

const emit = defineEmits(["navigate"])

const progress = useProgressStore()

// Pills zeigen jeweils ANDERE Themen, die noch NICHT bearbeitet wurden —
// zufällig gemischt, drei Stück, NUR aus Game 1–10 (Nutzerwunsch 12/2026).
const suggestions = ref([])
function pickSuggestions() {
    const pool = topics.filter(
        (candidate) =>
            candidate.id >= 1 &&
            candidate.id <= 10 &&
            candidate.id !== props.topic.id &&
            !progress.completedTopics.includes(candidate.id),
    )
    for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    suggestions.value = pool.slice(0, 3)
}
pickSuggestions()

// Themenwechsel in der geöffneten Großen Ansicht: neu mischen
watch(
    () => props.topic.id,
    () => pickSuggestions(),
)
</script>

<template>
    <div class="endscreen">
        <img class="endscreen-wave" :src="welleUrl" alt="" />

        <div class="endscreen-content">
            <h2 class="endscreen-title">{{ overlayTexts.endscreen.title }}</h2>

            <template v-if="suggestions.length">
                <p class="endscreen-subtitle">{{ overlayTexts.endscreen.subtitle }}</p>
                <div class="endscreen-pills">
                    <button
                        v-for="suggestion in suggestions"
                        :key="suggestion.id"
                        class="endscreen-pill"
                        type="button"
                        @click="emit('navigate', suggestion)"
                    >
                        {{ suggestion.name }}
                    </button>
                </div>
            </template>
        </div>

        <img class="endscreen-mascot" :src="mascotUrl" alt="" />
    </div>
</template>

<style scoped>
/* Endscreen als Ersatz der Sektion „04 / Verwandte Themen“ — Vorlage:
   „End-Screen2" aus FigCraft (Node 860, 1920×1080). Die Komponente füllt
   ihre Sektion (position:absolute in .horizontal-section.related);
   Größen in vw ≈ Designwert/1920, damit alles mit der Bühne skaliert. */
.endscreen {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: #f2efe4;
}

.endscreen-wave {
    position: absolute;
    left: -0.05%;
    bottom: -0.1%;
    width: 100.1%;
    height: auto;
}

.endscreen-content {
    position: absolute;
    left: 17.45%;
    top: 16.85%;
    max-width: 48%;
}

.endscreen-title {
    margin: 0;
    color: #e56837;
    font-family: var(--pp-heading-font);
    font-size: clamp(30px, 3.27vw, 62px);
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.1;
    white-space: pre-line;
}

.endscreen-subtitle {
    margin: clamp(16px, 2.17vw, 42px) 0 0;
    max-width: clamp(280px, 31.5vw, 606px);
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: clamp(15px, 1.33vw, 26px);
    font-weight: 500;
    line-height: 1.5;
    white-space: pre-line;
}

.endscreen-pills {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(9px, 0.62vw, 12px);
    margin-top: clamp(12px, 1.36vw, 26px);
}

.endscreen-pill {
    padding: clamp(5px, 0.31vw, 6px) clamp(11px, 0.83vw, 16px);
    border: 2px solid #0b27c6;
    border-radius: 100px;
    background: #ffffff;
    color: #0b27c6;
    font-family: var(--pp-heading-font);
    font-size: clamp(16px, 1.33vw, 26px);
    font-weight: 700;
    letter-spacing: 0.002em;
    line-height: 1.05;
    cursor: pointer;
    transition: background 0.15s ease;
}

.endscreen-pill:hover {
    background: #eef1fd;
}

.endscreen-pill:focus-visible {
    outline: 3px solid #0b27c6;
    outline-offset: 2px;
}

.endscreen-mascot {
    position: absolute;
    left: 52.1%;
    top: 25.3%;
    width: clamp(150px, 17.1vw, 328px);
    height: auto;
}

/* Kleine Bildschirme: Inhalt linksbündig mit Rand, Maskottchen
   unten rechts statt in der Mitte */
@media (max-width: 760px) {
    .endscreen-content {
        left: 8%;
        top: 10%;
        max-width: 84%;
    }

    .endscreen-mascot {
        left: auto;
        top: auto;
        right: 5%;
        bottom: 16%;
        width: clamp(130px, 32vw, 200px);
    }
}
</style>
