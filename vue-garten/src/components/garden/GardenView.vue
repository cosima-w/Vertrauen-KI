<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import { topics, topicConnections } from "@/data/topics"
import { useProgressStore } from "@/stores/progress"
import { useCamera } from "@/composables/useCamera"
import TopicNode from "./TopicNode.vue"
import ConnectionsSvg from "./ConnectionsSvg.vue"

const emit = defineEmits(["open-topic"])

const progress = useProgressStore()

const container = ref(null)
const hintVisible = ref(true)
let hintTimer = null
let resizeTimer = null

function getBounds() {
    if (topics.length === 0) return null
    return {
        minX: Math.min(...topics.map((topic) => topic.x)),
        minY: Math.min(...topics.map((topic) => topic.y)),
        maxX: Math.max(...topics.map((topic) => topic.x + 110)),
        maxY: Math.max(...topics.map((topic) => topic.y + 115)),
    }
}

const camera = useCamera(container, getBounds)

const canvasStyle = computed(() => ({
    transform: `translate3d(${camera.camera.x}px, ${camera.camera.y}px, 0) scale(${camera.camera.scale})`,
}))

function handleResize() {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(camera.fit, 150)
}

onMounted(() => {
    camera.fit()
    window.addEventListener("resize", handleResize)
    hintTimer = setTimeout(() => {
        hintVisible.value = false
    }, 5000)
})

onBeforeUnmount(() => {
    window.removeEventListener("resize", handleResize)
    clearTimeout(hintTimer)
    clearTimeout(resizeTimer)
})
</script>

<template>
    <div
        ref="container"
        class="garden-container"
        :class="{ dragging: camera.isDragging.value }"
        @wheel="camera.onWheel"
        @pointerdown="camera.onPointerDown"
        @pointermove="camera.onPointerMove"
        @pointerup="camera.onPointerUp"
        @pointercancel="camera.onPointerCancel"
    >
        <div class="garden-canvas" :style="canvasStyle">
            <ConnectionsSvg :topics="topics" :connections="topicConnections" />
            <TopicNode
                v-for="topic in topics"
                :key="topic.id"
                :topic="topic"
                :completed="progress.isTopicCompleted(topic.id)"
                @open="emit('open-topic', $event)"
            />
        </div>
        <div class="ui-hint" :style="{ opacity: hintVisible ? 1 : 0 }">
            🖱️ Scrollen = Zoom &nbsp;|&nbsp; Ziehen = Bewegen &nbsp;|&nbsp; Klick = Details
        </div>
    </div>
</template>

<style scoped>
.garden-container {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    background: #e7e7e7;
    cursor: grab;
    user-select: none;
    touch-action: none;
}

.garden-container.dragging {
    cursor: grabbing;
}

.garden-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 1800px;
    height: 1000px;
    background: #e7e7e7;
    transform-origin: 0 0;
    will-change: transform;
}

.ui-hint {
    position: fixed;
    left: 15px;
    bottom: 15px;
    z-index: 5000;
    padding: 8px 12px;
    background: rgba(255, 255, 255, 0.92);
    color: #333;
    border-radius: 7px;
    font-size: 11px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    pointer-events: none;
    transition: opacity 0.5s ease;
}
</style>
