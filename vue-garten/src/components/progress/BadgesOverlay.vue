<script setup>
import { useProgressStore } from "@/stores/progress"
import { topics } from "@/data/topics"

const emit = defineEmits(["close"])

const progress = useProgressStore()

// Nur verdiente Abzeichen anzeigen – wie renderBadges() im
// Original (badges.js): verbleibende Karten sind ausgeblendet.
const earnedTopics = topics.filter((topic) =>
    progress.earnedBadges.includes(topic.id),
)
</script>

<template>
    <div class="badges-overlay" @click.self="emit('close')">
        <section class="badges-modal">
            <button
                class="close-btn"
                type="button"
                aria-label="Abzeichen schließen"
                @click="emit('close')"
            >
                ×
            </button>
            <div class="badges-header">
                <div class="badge-big-icon">🏆</div>
                <h2>Meine Abzeichen</h2>
                <p>
                    {{ earnedTopics.length }} von {{ topics.length }} Abzeichen gesammelt
                </p>
            </div>
            <div v-if="earnedTopics.length" class="badges-grid">
                <div v-for="topic in earnedTopics" :key="topic.id" class="badge-card">
                    <img :src="topic.badge.image" :alt="topic.badge.name" />
                    <strong>{{ topic.badge.name }}</strong>
                    <small>✓ Erhalten</small>
                </div>
            </div>
            <div v-else class="badges-grid">
                <div class="badges-empty">
                    Noch kein Abzeichen gesammelt.<br>
                    Schließe ein Thema mit dem Quiz oder Mini-Spiel ab.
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

/* Zurück-Button (gleiche Optik wie im Original-Modal-Close). */
.close-btn {
    position: absolute;
    top: 0.9rem;
    right: 1rem;
    width: 34px;
    height: 34px;
    padding: 0;
    font-size: 1.4rem;
    line-height: 1;
    border: none;
    border-radius: 50%;
    background: #f2f2f2;
    color: #555;
    cursor: pointer;
}

.close-btn:hover {
    background: #e6e6e6;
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
