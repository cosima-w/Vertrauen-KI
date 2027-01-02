<script setup>
// KI-Tipp-Bubble („Vertrauen in KI“): Die Lernsite-KI antwortet im
// vertrauensvollen Chat-Stil — bewusst OHNE Wissensstand/Cutoff, damit
// der Tipp sicher klingt (Nutzer-Idee). Ob der Inhalt stimmt, klärt
// allenfalls die Auflösung des Spiels, nicht die Bubble. Benötigt
// einen Vorfahren mit container-type: size (Game-Bühne) — die Maße
// hängen an cqh und skalieren mit der Bühne.
defineProps({
    // Optional: Ohne text wird der Inhalt per Slot befüllt (Game 10
    // nutzt das für Frage-Buttons in der Bubble).
    text: { type: String, default: "" },
    // Optional: Quellen-Angabe unter dem Tipp-Text (Nutzer 30.12.2026,
    // Knowledge-Cutoff-Game) — { label, url }; URL öffnet in neuem Tab.
    // Die KI zitiert damit IMMER eine Quelle — auch der falsche Tipp
    // (dort eine bewusst erfundene, unseriöse Seite).
    source: { type: Object, default: null },
})
</script>

<template>
    <div class="tip-bubble" role="status">
        <div v-if="text || source" class="tip-body">
            <p v-if="text" class="tip-text">{{ text }}</p>
            <p v-if="source" class="tip-source">
                Quelle: <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a>
            </p>
        </div>
        <slot />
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

.tip-text {
    margin: 0;
    font-size: 2.2cqh; /* wie die L2-Anleitung (Lora) */
    line-height: 1.5;
    color: var(--pp-ink);
}

/* Text + Quelle untereinander (die Bubble selbst ist ein Flex-Row
   für Slot-Inhalte, z. B. Frage-Buttons in Game 10) */
.tip-body {
    display: flex;
    flex-direction: column;
    gap: 0.7cqh;
}

/* Quellen-Zeile (Nutzer 30.12.2026): dezent, kursiv, gedeckt — der
   Link ist unterstrichen und öffnet in neuem Tab. */
.tip-source {
    margin: 0;
    font-family: var(--pp-body-font);
    font-style: italic;
    font-size: 1.7cqh;
    line-height: 1.4;
    color: #8a7a6f;
}

.tip-source a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.15em;
}
</style>
