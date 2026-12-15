<script setup>
// „KI-Hilfe“-Pill (Game 10, Mock figcraft://node/5882): weiße Pill mit
// orangefarbenem Rand, unten rechts in der Bühne; sie klappt die
// Tipp-Bubble (ui/TipBox) auf. Der offene Zustand wird von außen
// gesteuert — das Game blendet z. B. konkurrierende Elemente aus,
// solange die Bubble offen ist. Benötigt einen Vorfahren mit
// container-type: size (Game-Bühne) — die Maße hängen an cqh.
defineProps({
    open: { type: Boolean, default: false },
    label: { type: String, default: "KI-Hilfe" },
})
</script>

<template>
    <button type="button" class="tip-toggle" :class="{ open }" :aria-expanded="open">
        {{ label }}
    </button>
</template>

<style scoped>
.tip-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16.02cqh; /* 173/10,8 */
    height: 7.685cqh; /* 83/10,8 */
    padding: 0;
    border: 0.19cqh solid var(--pp-accent);
    border-radius: 999px;
    background: #fff;
    font-family: var(--pp-heading-font);
    font-weight: 800;
    font-size: 2.593cqh; /* 28/10,8 */
    letter-spacing: -0.01em;
    color: var(--pp-accent);
    cursor: pointer;
}

.tip-toggle:hover,
.tip-toggle.open {
    background: #fff3ec;
}
</style>
