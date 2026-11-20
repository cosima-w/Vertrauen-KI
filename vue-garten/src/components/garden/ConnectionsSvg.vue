<script setup>
import { computed } from "vue"

const props = defineProps({
    topics: {
        type: Array,
        required: true,
    },
    connections: {
        type: Array,
        required: true,
    },
})

const lines = computed(() =>
    props.connections
        .map(([id1, id2]) => {
            const a = props.topics.find((topic) => topic.id === id1)
            const b = props.topics.find((topic) => topic.id === id2)
            if (!a || !b) return null
            return {
                x1: a.x + 55,
                y1: a.y + 36,
                x2: b.x + 55,
                y2: b.y + 36,
            }
        })
        .filter(Boolean),
)
</script>

<template>
    <svg class="connections-svg" viewBox="0 0 1800 1000" preserveAspectRatio="none">
        <line
            v-for="(line, index) in lines"
            :key="index"
            :x1="line.x1"
            :y1="line.y1"
            :x2="line.x2"
            :y2="line.y2"
            class="connection-line"
        />
    </svg>
</template>

<style scoped>
.connections-svg {
    position: absolute;
    left: 0;
    top: 0;
    width: 1800px;
    height: 1000px;
    pointer-events: none;
    z-index: 1;
}

.connection-line {
    stroke: #222;
    stroke-width: 0.8;
    fill: none;
}
</style>
