<script setup>
// Wiederverwendbare Button-Komponente (Figma-Design „Desktop - 54").
// variant "primary": Game-Button-Stil — orange gefüllt, sanfter Schatten-Hover.
// variant "pill": Outline, füllt sich erst beim Hover; kein Schatten, hebt sich stärker an.
defineProps({
    variant: { type: String, default: "primary" }, // "primary" | "pill"
    size: { type: String, default: "md" }, // "sm" | "md" | "lg" | "xl"
    disabled: { type: Boolean, default: false },
})
defineEmits(["click"])
</script>

<template>
    <button
        class="base-btn"
        :class="[`variant-${variant}`, `size-${size}`]"
        :disabled="disabled"
        type="button"
        @click="$emit('click')"
    >
        <slot />
    </button>
</template>

<style scoped>
.base-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    cursor: pointer;
    transition:
        background 0.15s ease,
        color 0.15s ease,
        transform 0.15s ease,
        box-shadow 0.15s ease;
}

.base-btn:disabled {
    cursor: not-allowed;
    opacity: 0.5;
    transform: none;
}

.base-btn:focus-visible {
    outline: 2px solid #0b27c6;
    outline-offset: 2px;
}

/* ── variant: primary (Game-Button) ── */
.variant-primary {
    border-radius: 30px;
    /* Orange Buttons überall mit Extra-Bold-Text — gleicher Schnitt wie
       Start-CTA und Overlay-Knopf (Nutzer 12/2026) */
    font-weight: 800;
    background: var(--pp-accent);
    color: #fff;
    box-shadow: 0 3px 10px rgba(224, 103, 60, 0.25);
}

.variant-primary:hover:not(:disabled) {
    background: #c9552e;
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(224, 103, 60, 0.35);
}

.variant-primary.size-md {
    padding: 12px 30px;
    font-size: 15.5px;
    letter-spacing: 0.1px;
}

.variant-primary.size-xl {
    border: 3.25px solid var(--pp-accent);
    border-radius: 162.5px;
    padding: 16px 26px;
    font-size: 39px;
    line-height: 32.5px;
    letter-spacing: 0.1625px;
    box-shadow: 0 6px 16px rgba(224, 103, 60, 0.35);
}

.variant-primary.size-xl:hover:not(:disabled) {
    box-shadow: 0 8px 20px rgba(224, 103, 60, 0.45);
}

/* ── variant: pill (unfähllbar → Füllung beim Hover, kein Schatten) ── */
.variant-pill {
    border: 2px solid #0b27c6;
    border-radius: 100px;
    background: transparent;
    color: #0b27c6;
}

.variant-pill:hover:not(:disabled) {
    background: #0b27c6;
    color: #f2efe4;
    transform: translateY(-4px);
}

.variant-pill.size-lg {
    padding: 10px 16px;
    font-size: 24px;
    line-height: 20px;
}

/* ── Größen ohne eigene Varianten-Extras ── */
.size-sm {
    padding: 8px 16px;
    font-size: 13px;
}
</style>
