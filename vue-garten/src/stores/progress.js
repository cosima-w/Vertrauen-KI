import { ref } from "vue"
import { defineStore } from "pinia"
import { topics } from "../data/topics"

export const useProgressStore = defineStore("progress", () => {
    const totalTopics = topics.length
    const completedTopics = ref([])
    const earnedBadges = ref([])

    function isTopicCompleted(topicId) {
        return completedTopics.value.includes(topicId)
    }

    function completeTopic(topicId) {
        if (!completedTopics.value.includes(topicId)) {
            completedTopics.value.push(topicId)
        }
        if (!earnedBadges.value.includes(topicId)) {
            earnedBadges.value.push(topicId)
        }
    }

    function reset() {
        completedTopics.value = []
        earnedBadges.value = []
    }

    function getCompletedCount() {
        return completedTopics.value.length
    }

    function getProgressPercent() {
        return Math.round((getCompletedCount() / totalTopics) * 100)
    }

    return {
        totalTopics,
        completedTopics,
        earnedBadges,
        isTopicCompleted,
        completeTopic,
        reset,
        getCompletedCount,
        getProgressPercent,
    }
})
