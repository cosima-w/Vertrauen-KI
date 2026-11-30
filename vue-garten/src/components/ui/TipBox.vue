<script setup>
// KI-Tipp-Bubble („Vertrauen in KI“): Die Lernsite-KI antwortet im
// vertrauensvollen Chat-Stil — bewusst OHNE Wissensstand/Cutoff, damit
// der Tipp sicher klingt (Nutzer-Idee). Ob der Inhalt stimmt, klärt
// allenfalls die Auflösung des Spiels, nicht die Bubble. Benötigt
// einen Vorfahren mit container-type: size (Game-Bühne) — die Maße
// hängen an cqh und skalieren mit der Bühne.
defineProps({
    text: { type: String, required: true },
})
</script>

<template>
    <div class="tip-bubble" role="status">
        <span class="tip-avatar" aria-hidden="true">🤖</span>
        <p class="tip-text">{{ text }}</p>
    </div>
</template>

<style scoped>
.tip-bubble {
    display: flex;
    align-items: flex-start;
    gap: 1.296cqh; /* 14/10,8 */
    padding: 1.667cqh 2.222cqh; /* 18/24 */
    background: #ffffff;
    border: 2px solid var(--pp-pill);
    border-radius: 2.222cqh; /* 24/10,8 */
    box-shadow: 0 0.926cqh 2.778cqh rgba(74, 56, 46, 0.16);
    text-align: left;
}

.tip-avatar {
    font-size: 3.24cqh; /* 35/10,8 */
    line-height: 1.1;
}

.tip-text {
    margin: 0;
    font-size: 2.2cqh; /* wie die L2-Anleitung (Lora) */
    line-height: 1.5;
    color: var(--pp-ink);
}
</style>
