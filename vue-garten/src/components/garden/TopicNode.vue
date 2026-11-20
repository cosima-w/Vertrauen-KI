<script setup>
const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
    completed: {
        type: Boolean,
        default: false,
    },
})

const emit = defineEmits(["open"])
</script>

<template>
    <article
        class="topic-node"
        :class="{ completed: props.completed }"
        :style="{ left: props.topic.x + 'px', top: props.topic.y + 'px' }"
        @click.stop="emit('open', props.topic)"
    >
        <img
            class="topic-image"
            :src="props.topic.img"
            :alt="props.topic.name"
            draggable="false"
            @error="(event) => event.target.removeAttribute('src')"
        />
        <div class="topic-label">{{ props.topic.name }}</div>
    </article>
</template>

<style scoped>
.topic-node {
    position: absolute;
    width: 110px;
    height: 115px;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    z-index: 5;
    transition: transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1);
    will-change: transform;
}

.topic-node:hover {
    transform: scale(1.08);
    z-index: 20;
}

.topic-image {
    display: block;
    width: 72px;
    height: 72px;
    object-fit: cover;
    border: none;
    outline: none;
    border-radius: 50%;
    background: #ccc;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
    user-select: none;
    -webkit-user-drag: none;
    pointer-events: none;
}

.topic-label {
    width: 125px;
    margin-top: 8px;
    color: #222;
    font-size: 11px;
    line-height: 1.2;
    text-align: center;
    pointer-events: none;
}

.topic-node.completed .topic-image {
    box-shadow: 0 0 0 4px #6ca477, 0 4px 12px rgba(0, 0, 0, 0.14);
}

.topic-node.completed::after {
    content: "V";
    position: absolute;
    top: -3px;
    right: 5px;
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #6ca477;
    color: white;
    font-size: 13px;
    font-weight: 700;
}
</style>
