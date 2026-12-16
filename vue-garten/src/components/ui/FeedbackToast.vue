<script setup>
// Rückmelde-Toast nach „Absenden“ (Game 10, Mocks figcraft://node/5898
// korrekt / 5909 sonst): zentrierte Pille — grün bei Erfolg, rot bei
// Fehl-/Teilversuch. Die Platzierung übernimmt das Game (in Game 10
// absolut über dem CTA); die Pille selbst ist position-frei. Benötigt
// einen Vorfahren mit container-type: size (Game-Bühne) — die Maße
// hängen an cqh und skalieren mit der Bühne.
defineProps({
    kind: { type: String, default: "ok" }, // "ok" (grün) | "miss" (rot)
    text: { type: String, required: true },
})
</script>

<template>
    <div class="feedback-toast" :class="kind" role="status">
        {{ text }}
    </div>
</template>

<style scoped>
.feedback-toast {
    display: inline-block;
    box-sizing: border-box;
    padding: 0.83cqh 3.7cqh; /* 9/40 */
    border-radius: 999px;
    text-align: center;
    font-family: var(--pp-body-font);
    font-weight: 500; /* Lora Medium */
    font-size: 2.5cqh; /* 27/10,8 */
    line-height: 1.2;
    white-space: nowrap;
    color: #2b2b2b;
    animation: feedback-toast-in 0.25s ease-out;
}

/* Mock „Rectangle 54“: korrekt #DCFCE7, sonst #FFE3E3 — Game 9 nennt
   die rote Variante „fail“, Game 10 „miss“ (beide erlaubt) */
.feedback-toast.ok {
    background: #dcfce7;
}

.feedback-toast.miss,
.feedback-toast.fail {
    background: #ffe3e3;
}

@keyframes feedback-toast-in {
    from {
        opacity: 0;
        transform: translateY(0.6cqh);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
