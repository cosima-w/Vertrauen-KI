<script setup>
import { ref } from "vue"

const props = defineProps({
    quiz: {
        type: Object,
        required: true,
    },
})

const emit = defineEmits(["solved"])

const pick = ref(null)

function optionClass(index) {
    if (pick.value === null) return ""
    if (pick.value === props.quiz.correct) {
        return index === pick.value ? "correct" : ""
    }
    if (index === pick.value) return "wrong"
    return index === props.quiz.correct ? "correct" : ""
}

const resultText = ref("")
const resultColor = ref("")

function checkAnswer(index) {
    pick.value = index
    if (index === props.quiz.correct) {
        resultText.value = "🎉 Richtig! Das Thema ist abgeschlossen."
        resultColor.value = "#3f8753"
        emit("solved")
    } else {
        resultText.value = "Die richtige Antwort ist markiert."
        resultColor.value = "#a24f4f"
    }
}
</script>

<template>
    <div class="game-box">
        <h2>🧠 Mini-Game</h2>

        <p class="game-question">{{ props.quiz.question }}</p>

        <div class="quiz-options">
            <div
                v-for="(option, index) in props.quiz.options"
                :key="index"
                class="quiz-option"
                :class="optionClass(index)"
                @click="checkAnswer(index)"
            >
                {{ option }}
            </div>
        </div>

        <div class="quiz-result" :style="{ color: resultColor }">{{ resultText }}</div>
    </div>
</template>

<style scoped>
.game-box {
    width: min(720px, 90%);
    padding: 35px;
    background: white;
    border-radius: 18px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.game-box h2 {
    margin-top: 0;
    font-size: 32px;
}

.game-question {
    color: #555;
    line-height: 1.6;
}

.quiz-options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 25px;
}

.quiz-option {
    padding: 15px;
    background: #f3f3f3;
    border: 1px solid #ddd;
    border-radius: 9px;
    cursor: pointer;
    transition:
        background 0.2s ease,
        transform 0.2s ease;
}

.quiz-option:hover {
    background: #e9e9e9;
    transform: translateY(-2px);
}

.quiz-option.correct {
    background: #d9f1df;
    border-color: #68a77a;
}

.quiz-option.wrong {
    background: #ffe0e0;
    border-color: #d66a6a;
}

.quiz-result {
    margin-top: 18px;
    min-height: 25px;
    font-weight: 600;
}
</style>
