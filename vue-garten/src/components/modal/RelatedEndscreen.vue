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
/* Endscreen als Ersatz der Sektion „04 / Verwandte Themen" — Vorlage:
   „End-Screen2" aus FigCraft (Node 860, 1920×1080). Die Sektion ist im
   TopicModal volle Viewport-Breite, der Endscreen füllt sie komplett:
   die Sektion ist also am Ende exakt 1920×1080 px. Größen in vw =
   Designwert/19,2 (px→vw 1:1 aus dem Mock). */
.endscreen {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: #f2efe4;
}

.endscreen-wave {
    position: absolute;
    left: -0.05%;
    /* Koppelung an dieselbe Höhen-Skala wie das Maskottchen (top 25,28%):
       die Wellen-Oberkante liegt konstant 266px (Designmaß 1920 = 13,85vw)
       unter der Maskottchen-Oberkante — höher als anfangs gewünscht, aber
       deutlich über dem ersten zu-tief-Stand. Welle und Maskottchen rücken
       bei jeder Fensterhöhe GEMEINSAM — im Vollbild verrutscht nichts.
       Bei 1920×1080 liegt die Oberkante damit bei y≈539. */
    top: calc(25.28% + 13.85vw);
    width: 100.1%;
    height: auto;
    z-index: 1;
}

/* Sicherheit für ungewöhnlich hohe Fenster: Ab dem tiefsten Punkt der
   Wellenkurve (~14vw unter der Wellen-Oberkante) ist die Fläche durchgehend
   orange — dieser Block verlängert sie bis zum unteren Rand, falls der
   Wellen-SVG dort nicht mehr reicht. Bei 16:9 unsichtbar (gleiche Farbe
   innerhalb der Welle). */
.endscreen::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: calc(25.28% + 27.85vw);
    bottom: 0;
    background: #ff9873;
    z-index: 0;
}

.endscreen-content {
    position: absolute;
    left: 17.45%;
    top: 16.85%;
    max-width: 48%;
    z-index: 1;
}

.endscreen-title {
    margin: 0;
    color: #e56837;
    font-family: var(--pp-heading-font);
    font-size: clamp(34px, 3.854vw, 74px);
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.1;
    white-space: pre-line;
}

.endscreen-subtitle {
    margin: clamp(18px, 2.552vw, 49px) 0 0;
    max-width: clamp(300px, 37.14vw, 713px);
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: clamp(17px, 1.5625vw, 30px);
    font-weight: 500;
    line-height: 1.5;
    white-space: pre-line;
}

.endscreen-pills {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(10px, 0.885vw, 17px);
    margin-top: clamp(14px, 1.615vw, 31px);
}

/* Pill exakt nach Komponenten-Set „Pill" (FigCraft Node 1474):
   Default = KEINE Füllung, nur 2px blauer Rand + blauer Text;
   Hover = volle Füllung #0b27c6, Text weiß (Variante „Property 1=Hover",
   Übergang 300ms easeOut aus der onHover-Interaktion). */
.endscreen-pill {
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

.endscreen-pill:hover {
    background: #0b27c6;
    color: #ffffff;
}

.endscreen-pill:focus-visible {
    outline: 3px solid #0b27c6;
    outline-offset: 2px;
}

.endscreen-mascot {
    position: absolute;
    left: 52.14%;
    top: 25.28%;
    width: clamp(180px, 20.1vw, 386px);
    height: auto;
    z-index: 1;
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
