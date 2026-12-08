<script setup>
import BaseButton from "@/components/ui/BaseButton.vue"
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts } from "@/data/overlays"

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
    // Optional: Icon-Override (z. B. Burger aus dem Figma-Panorama bei Kernbereich 1)
    iconSrc: {
        type: String,
        default: "",
    },
    completed: {
        type: Boolean,
        default: false,
    },
    related: {
        type: Array,
        default: () => [],
    },
})

const emit = defineEmits(["navigate"])
</script>

<template>
    <div class="detail-header">
        <img
            class="detail-main-image"
            :src="props.iconSrc || props.topic.img"
            :alt="props.topic.name"
            @error="(event) => event.target.removeAttribute('src')"
        />

        <h2>{{ props.topic.name }}</h2>

        <p class="detail-description">{{ props.topic.description }}</p>

        <div v-if="props.completed" class="completed-label">
            {{ overlayTexts.details.completedLabel }}
        </div>
    </div>

    <h3>{{ overlayTexts.details.infoTitle }}</h3>

    <p class="detail-hint">{{ overlayTexts.details.hint }}</p>

    <div class="related-wrapper">
        <BaseButton
            v-for="relatedTopic in props.related"
            :key="relatedTopic.id"
            variant="pill"
            size="sm"
            @click="emit('navigate', relatedTopic)"
        >
            {{ relatedTopic.name }}
        </BaseButton>
    </div>
</template>

<style scoped>
/* Kleines Overlay im Figma-Design („Desktop - 54"): Creme, Cabinet Grotesk + Lora */
.detail-header {
    text-align: center;
    padding-bottom: 20px;
}

.detail-main-image {
    display: block;
    width: 170px;
    height: 170px;
    margin: 0 auto 20px;
    object-fit: contain;
    border: none;
    outline: none;
    border-radius: 50%;
    background: #fff8f4;
    box-shadow: 0 6px 22px rgba(224, 103, 60, 0.16);
}

.detail-header h2 {
    margin: 0 0 10px;
    color: #e0673c;
    font-family: var(--pp-heading-font);
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.3px;
}

.detail-description {
    margin: 0 auto;
    color: #4a382e;
    font-family: var(--pp-body-font);
    font-size: 15px;
    line-height: 1.65;
}

.completed-label {
    display: inline-block;
    margin: 8px auto 12px;
    padding: 6px 11px;
    border-radius: 20px;
    background: #ffece3;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-size: 12px;
    font-weight: 600;
}

h3 {
    margin: 0 0 8px;
    color: #333;
    font-family: var(--pp-heading-font);
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.2px;
}

.detail-hint {
    margin: 0 0 6px;
    color: #6b5f58;
    font-family: var(--pp-body-font);
    font-size: 14px;
    line-height: 1.6;
}

.related-wrapper {
    margin-top: 30px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}
</style>
