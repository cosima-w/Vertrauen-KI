<script setup>
// Zurück-Pille (E3 Einheitslook): EIN Baustein für alle „← …“-Rückwege
// der Mini-Games — plus der zwei optischen Zwillinge mit anderer Funktion
// („🔦 Nochmal suchen“ Game 10, „✕ Spiel beenden“ Game 7 Panorama).
// Look = die Orange-Pille aus Game 5/7/8/9/10 (--pp-pill-Rand, weiß,
// --pp-accent, Hover #ffece3). Die früheren grauen Pillen (Game 2/3/6,
// Vor-Token-Stil) führen damit bewusst zum Einheitslook.
//
// Varianten:
//  - „pill“ (Default): inline im Header-Row des Spielflusses
//  - „overlay“: viewport-fest im Vollbild-Panorama (Game 1 „← Panorama“),
//    größer und mit weichem Orange-Schatten (früher .pp-game-back)
//  - „stage“: cqh-skaliert, absolute rechts oben in der 1:1-Bühne
//    (Game 2 L2 — die Bühne ist ein size-Container, 1 cqh = 1 % ihrer
//    Höhe; Mock-Geometrie 1920×1080 → 10,8 Frame-px pro cqh)
//
// Layout außerhalb dieser Fälle bleibt beim Elternteil (margin, Reihen-
// folge etc. setzt die nutzende Komponente, nicht der Baustein).
defineProps({
    label: { type: String, required: true },
    icon: { type: String, default: "←" },
    variant: {
        type: String,
        default: "pill",
        validator: (v) => ["pill", "overlay", "stage"].includes(v),
    },
})

defineEmits(["click"])
</script>

<template>
    <button class="back-btn" :class="`is-${variant}`" type="button" @click="$emit('click')">
        <span v-if="icon" class="back-icon" aria-hidden="true">{{ icon }}</span>
        {{ label }}
    </button>
</template>

<style scoped>
.back-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid var(--pp-pill);
    background: #fff;
    color: var(--pp-accent);
    border-radius: 999px;
    padding: 5px 12px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: var(--game-chip, 12.5px);
    line-height: 1.2;
    cursor: pointer;
}

.back-btn:hover {
    background: #ffece3;
}

/* Vollbild-Panorama: viewport-fest neben der Overlay-Steuerung, immer
   erreichbar (früher .pp-game-back, Werte 1:1 übernommen). */
.is-overlay {
    position: fixed;
    left: 74px;
    top: 18px;
    z-index: 20;
    padding: 9px 16px;
    border-radius: 10px;
    font-size: 13px;
    box-shadow: 0 3px 12px rgba(224, 103, 60, 0.18);
    transition:
        background 0.15s ease,
        transform 0.15s ease;
}

.is-overlay:hover {
    background: #ffece3;
    transform: scale(1.03);
}

/* cqh-Bühne (Game 2 L2): Maße an der Stage-Container-Höhe
   (früher .game2-l2-back, Werte 1:1 übernommen). */
.is-stage {
    position: absolute;
    top: 2.778cqh; /* 30/10,8 */
    right: 3.148cqh; /* 34/10,8 */
    z-index: 50;
    padding: 0.648cqh 1.296cqh; /* 7/14 */
    border-radius: 1.852cqh; /* 20/10,8 */
    font-size: 1.389cqh; /* 15/10,8 */
}
</style>
