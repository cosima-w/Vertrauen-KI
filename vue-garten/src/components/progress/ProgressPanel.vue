<script setup>
import { computed } from "vue"

const props = defineProps({
    completed: {
        type: Number,
        default: 0,
    },
    total: {
        type: Number,
        default: 20,
    },
    badgeCount: {
        type: Number,
        default: 0,
    },
})

const emit = defineEmits(["open-badges"])

const percent = computed(() => {
    if (props.total === 0) return 0
    return Math.round((props.completed / props.total) * 100)
})
</script>

<template>
    <div class="progress-panel">
        <div class="progress-top">
            <span>Mein Fortschritt</span>
            <strong>{{ completed }} / {{ total }}</strong>
        </div>
        <div class="progress-bar">
            <div class="progress-fill" :style="{ width: percent + '%' }"></div>
        </div>
        <button type="button" class="badges-button" @click="emit('open-badges')">
            🏆 Abzeichen <span>{{ badgeCount }}</span>
        </button>
    </div>
</template>

<style scoped>
.progress-panel {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 1.25rem;
    background: #ffffff;
    border-radius: 0.75rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    font-family: inherit;
}

.progress-top {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 8rem;
}

.progress-top span {
    font-size: 0.8rem;
    color: #4a5d3a;
}

.progress-top strong {
    font-size: 1rem;
}

.progress-bar {
    flex: 1;
    height: 0.6rem;
    background: #dfe7d6;
    border-radius: 999px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: #5a8a3c;
    border-radius: inherit;
    transition: width 0.4s ease;
}

.badges-button {
    border: none;
    background: #5a8a3c;
    color: #ffffff;
    font-size: 0.9rem;
    padding: 0.5rem 0.9rem;
    border-radius: 999px;
    cursor: pointer;
}

.badges-button span {
    font-weight: 700;
    margin-left: 0.25rem;
}
</style>
