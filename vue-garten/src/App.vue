<script setup>
import { ref } from "vue"
import { useProgressStore } from "@/stores/progress"
import ProgressPanel from "@/components/progress/ProgressPanel.vue"
import BadgesOverlay from "@/components/progress/BadgesOverlay.vue"
import GardenView from "@/components/garden/GardenView.vue"
import TopicModal from "@/components/modal/TopicModal.vue"

const progress = useProgressStore()

const activeTopic = ref(null)
const badgesOpen = ref(false)

function openBadges() {
    badgesOpen.value = true
}
</script>

<template>
    <div class="app-shell">
        <GardenView @open-topic="activeTopic = $event" />

        <header class="app-header" :class="{ 'hidden-while-modal': activeTopic }">
            <ProgressPanel
                :completed="progress.getCompletedCount()"
                :total="progress.totalTopics"
                :badge-count="progress.earnedBadges.length"
                @open-badges="openBadges"
            />
        </header>

        <TopicModal
            :topic="activeTopic"
            @close="activeTopic = null"
            @navigate="activeTopic = $event"
        />

        <BadgesOverlay v-if="badgesOpen" @close="badgesOpen = false" />
    </div>
</template>

<style scoped>
.app-shell {
    min-height: 100vh;
    font-family: system-ui, sans-serif;
}

.app-header {
    position: fixed;
    top: 1rem;
    left: 1.25rem;
    z-index: 6000;
}

.app-header.hidden-while-modal {
    display: none;
}
</style>
