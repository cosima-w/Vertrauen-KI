<script setup>
import { computed } from "vue"
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts, fillOverlayText } from "@/data/overlays"

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
})

const emit = defineEmits(["close"])

const completionText = computed(() =>
    fillOverlayText(overlayTexts.completion.text, { name: props.topic.name }),
)
</script>

<template>
    <div class="completion-overlay" @click.self="emit('close')">
        <div class="completion-card">
            <div class="completion-stars">{{ overlayTexts.completion.stars }}</div>
            <div class="completion-icon">{{ overlayTexts.completion.icon }}</div>
            <h2>{{ overlayTexts.completion.title }}</h2>
            <p>{{ completionText }}</p>

            <div class="earned-badge">
                <img :src="props.topic.badge.image" :alt="props.topic.badge.name" />
                <div>
                    <small>{{ overlayTexts.completion.badgeLabel }}</small>
                    <strong>{{ props.topic.badge.name }}</strong>
                </div>
            </div>

            <button class="completion-close" type="button" @click="emit('close')">
                {{ overlayTexts.completion.button }}
            </button>
        </div>
    </div>
</template>

<style scoped>
.completion-overlay {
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

.completion-card {
    width: min(430px, 92vw);
    padding: 35px;
    text-align: center;
    background: white;
    border-radius: 22px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.22);
    animation: completion-in 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes completion-in {
    from {
        opacity: 0;
        transform: scale(0.85);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

.earned-badge {
    display: flex;
    align-items: center;
    gap: 14px;
    margin: 22px 0;
    padding: 12px;
    background: #f5f5f5;
    border-radius: 14px;
    text-align: left;
}

.earned-badge img {
    width: 70px;
    height: 70px;
    object-fit: cover;
    border-radius: 50%;
}

.earned-badge small,
.earned-badge strong {
    display: block;
}

.earned-badge small {
    color: #888;
    font-size: 10px;
    letter-spacing: 0.08em;
}

.completion-close {
    padding: 10px 24px;
    border: none;
    border-radius: 10px;
    background: #222;
    color: white;
    cursor: pointer;
}
</style>
