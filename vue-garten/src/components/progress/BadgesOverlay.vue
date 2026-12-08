<script setup>
import { computed } from "vue"
import { useProgressStore } from "@/stores/progress"
import { topics } from "@/data/topics"
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts, fillOverlayText } from "@/data/overlays"
// Schließen-Icon aus FigCraft (Node 185)
import iconCloseUrl from "@/assets/icons/close.svg"

const emit = defineEmits(["close"])

const progress = useProgressStore()

// Nur verdiente Abzeichen anzeigen – wie renderBadges() im
// Original (badges.js): verbleibende Karten sind ausgeblendet.
const earnedTopics = topics.filter((topic) =>
    progress.earnedBadges.includes(topic.id),
)

const counterText = computed(() =>
    fillOverlayText(overlayTexts.badges.counter, {
        earned: earnedTopics.length,
        total: topics.length,
    }),
)
</script>

<template>
    <div class="badges-overlay" @click.self="emit('close')">
        <section class="badges-modal">
            <button
                class="close-btn"
                type="button"
                :aria-label="overlayTexts.badges.closeLabel"
                @click="emit('close')"
            >
                <img :src="iconCloseUrl" alt="" width="34" height="34" />
            </button>
            <div class="badges-header">
                <div class="badge-big-icon">{{ overlayTexts.badges.icon }}</div>
                <h2>{{ overlayTexts.badges.title }}</h2>
                <p>{{ counterText }}</p>
            </div>
            <div v-if="earnedTopics.length" class="badges-grid">
                <div v-for="topic in earnedTopics" :key="topic.id" class="badge-card">
                    <img :src="topic.badge.image" :alt="topic.badge.name" />
                    <strong>{{ topic.badge.name }}</strong>
                    <small>{{ overlayTexts.badges.earnedLabel }}</small>
                </div>
            </div>
            <div v-else class="badges-grid">
                <div class="badges-empty">
                    {{ overlayTexts.badges.emptyLine1 }}<br />
                    {{ overlayTexts.badges.emptyLine2 }}
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
/* Basis: style.css:862-891, Grosses-Overlay-Override: 946-980. */
.badges-overlay {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(4px);
}

.badges-modal {
    position: relative;
    width: min(1050px, 94vw);
    max-height: 90vh;
    overflow-y: auto;
    padding: 42px;
    background: white;
    border-radius: 20px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

.badges-header {
    text-align: center;
    margin-bottom: 25px;
}

.badge-big-icon {
    font-size: 45px;
}

.badges-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 18px;
}

.badge-card {
    min-height: 170px;
    padding: 18px 12px;
    text-align: center;
    border: 1px solid #ddd;
    border-radius: 14px;
    background: #fafafa;
}

.badge-card img {
    width: 105px;
    height: 105px;
    display: block;
    margin: 0 auto 9px;
    object-fit: cover;
    border-radius: 50%;
}

.badge-card strong,
.badge-card small {
    display: block;
}

.badge-card small {
    margin-top: 5px;
    color: #777;
}

.badges-empty {
    grid-column: 1 / -1;
    padding: 40px 20px;
    text-align: center;
    color: #777;
}

/* Close-Button: FigCraft-Icon (weißes Rundrechteck mit orangem Rahmen),
   der Button ist nur die Klickfläche. Basis: style.css:862-891. */
.close-btn {
    position: absolute;
    top: 0.9rem;
    right: 1rem;
    width: 34px;
    height: 34px;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    transition: transform 0.2s ease;
}

.close-btn:hover {
    transform: scale(1.08);
}

.close-btn img {
    display: block;
    width: 100%;
    height: 100%;
}

@media (max-width: 900px) {
    .badges-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

@media (max-width: 700px) {
    .badges-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .badges-modal {
        padding: 28px 18px;
    }
}
</style>
