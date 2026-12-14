<script setup>
import { ref } from "vue"
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts } from "@/data/overlays"
import { useProgressStore } from "@/stores/progress"
import { topics } from "@/data/topics"
// Maskottchen aus dem End-Screen (FigCraft „Masterarbeit - Desktop - 73",
// Node 673 „Maskottchen-standard 2")
import mascotUrl from "@/assets/maskottchen.png"

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
})

const emit = defineEmits(["close", "navigate"])

const progress = useProgressStore()

// Pills zeigen jeweils ANDERE Themen, die noch NICHT bearbeitet wurden —
// zufällig gemischt, drei Stück. Das Overlay wird per v-if neu gemountet,
// darum läuft die Auswahl bei jeder Anzeige erneut.
const suggestions = ref([])
function pickSuggestions() {
    const pool = topics.filter(
        (candidate) =>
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
</script>

<template>
    <div
        class="endscreen"
        role="dialog"
        aria-modal="true"
        :aria-label="overlayTexts.completion.closeLabel"
        @click.self="emit('close')"
    >
        <div class="endscreen-content">
            <h2 class="endscreen-title">{{ overlayTexts.completion.title }}</h2>

            <template v-if="suggestions.length">
                <p class="endscreen-subtitle">{{ overlayTexts.completion.subtitle }}</p>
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
/* Endscreen nach jedem Spiel — Vorlage: „End-Screen" aus FigCraft
   (Node 655, 1920×1080). Prozente = design/1920 bzw. design/1080. */
.endscreen {
    position: fixed;
    inset: 0;
    z-index: 10000;
    overflow: hidden;
    background: #f2efe4;
    animation: endscreen-in 0.3s ease-out;
}

@keyframes endscreen-in {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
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
    font-size: clamp(34px, 3.85vw, 74px);
    font-weight: 500;
    letter-spacing: -0.011em;
    line-height: 1.1;
    white-space: pre-line;
}

.endscreen-subtitle {
    margin: clamp(18px, 2.55vw, 49px) 0 0;
    max-width: clamp(300px, 37.1vw, 713px);
    color: #332c29;
    font-family: var(--pp-body-font);
    font-size: clamp(17px, 1.56vw, 30px);
    font-weight: 500;
    line-height: 1.5;
    white-space: pre-line;
}

.endscreen-pills {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(10px, 0.73vw, 14px);
    margin-top: clamp(14px, 1.6vw, 31px);
}

.endscreen-pill {
    padding: clamp(5px, 0.31vw, 6px) clamp(12px, 0.83vw, 16px);
    border: 2px solid #0b27c6;
    border-radius: 100px;
    background: #ffffff;
    color: #0b27c6;
    font-family: var(--pp-heading-font);
    font-size: clamp(19px, 1.56vw, 30px);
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
    width: clamp(180px, 20.1vw, 386px);
    height: auto;
}

/* Kleine Bildschirme: Inhalt linksbündig mit Rand, Maskottchen
   unten rechts statt in der Mitte */
@media (max-width: 760px) {
    .endscreen-content {
        left: 8%;
        top: 12%;
        max-width: 84%;
    }

    .endscreen-mascot {
        left: auto;
        top: auto;
        right: 5%;
        bottom: 4%;
        width: clamp(150px, 38vw, 240px);
    }
}
</style>
