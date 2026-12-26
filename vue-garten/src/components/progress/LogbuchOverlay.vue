<script setup>
// Logbuch-Overlay (öffnet über den „Logbuch“-Knopf unten links auf der
// Startseite): Übersicht aller zehn Abzeichen — geschaffte Themen farbig,
// offene grau (dieselben Illustrationen wie auf der Karte) — plus der
// versteckte Walkcycle-Zugang (Thema 12, Tempo-Test; Nutzer-Wunsch
// 26.12.2026: nicht als Kachel auf der Startseite). Eine Quellen-Sektion
// folgt, sobald Texte/Design vom Nutzer stehen.
import { computed } from "vue"
import { useProgressStore } from "@/stores/progress"
import { topics } from "@/data/topics"
import { overlayTexts, fillOverlayText } from "@/data/overlays"
import { startLayout } from "@/data/startseite"
// Schließen-Icon aus FigCraft (Node 185)
import iconCloseUrl from "@/assets/icons/close.svg"

const emit = defineEmits(["close", "open-topic"])

const progress = useProgressStore()

// Zehn Abzeichen-Slots (Themen 1–10) — Reihenfolge nach Themennummer
const grauNachGame = new Map(startLayout.badges.map((badge) => [badge.game, badge.grau]))
const slots = topics
    .filter((topic) => topic.id >= 1 && topic.id <= 10)
    .map((topic) => ({
        topic,
        earned: progress.earnedBadges.includes(topic.id),
        grau: grauNachGame.get(topic.id),
    }))

// Walkcycle (Thema 12) — versteckter Zugang statt Kachel auf der Karte
const walkTopic = topics.find((topic) => topic.id === 12)

const counterText = computed(() =>
    fillOverlayText(overlayTexts.logbuch.counter, {
        earned: progress.earnedBadges.length,
        total: slots.length,
    }),
)

function openWalkcycle() {
    emit("open-topic", walkTopic)
    emit("close")
}
</script>

<template>
    <div class="logbuch-overlay" @click.self="emit('close')">
        <section class="logbuch-modal">
            <button
                class="close-btn"
                type="button"
                :aria-label="overlayTexts.logbuch.closeLabel"
                @click="emit('close')"
            >
                <img :src="iconCloseUrl" alt="" width="34" height="34" />
            </button>
            <div class="logbuch-header">
                <h2>{{ overlayTexts.logbuch.title }}</h2>
                <p>{{ counterText }}</p>
            </div>
            <div class="logbuch-grid">
                <div
                    v-for="slot in slots"
                    :key="slot.topic.id"
                    class="badge-card"
                    :class="{ locked: !slot.earned }"
                >
                    <img
                        :src="slot.earned ? slot.topic.badge.image : slot.grau"
                        :alt="slot.topic.badge.name"
                    />
                    <strong>{{ slot.topic.badge.name }}</strong>
                    <small>{{ slot.earned ? overlayTexts.logbuch.earnedLabel : overlayTexts.logbuch.lockedLabel }}</small>
                </div>
            </div>
            <!-- Versteckter Werkzeugbereich: Walkcycle-Tempo-Test (Thema 12) -->
            <div class="logbuch-tools">
                <button type="button" class="walk-btn" @click="openWalkcycle">
                    {{ overlayTexts.logbuch.walkLabel }}
                </button>
            </div>
        </section>
    </div>
</template>

<style scoped>
/* Basis: ehemaliges BadgesOverlay (weiße Karte, Close-Icon aus FigCraft) */
.logbuch-overlay {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(4px);
}

.logbuch-modal {
    position: relative;
    width: min(1050px, 94vw);
    max-height: 90vh;
    overflow-y: auto;
    padding: 42px;
    background: white;
    border-radius: 20px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

.logbuch-header {
    text-align: center;
    margin-bottom: 25px;
}

.logbuch-header h2 {
    margin: 0 0 6px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 34px;
    color: #e0673c;
}

.logbuch-header p {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 17px;
    color: #332c29;
}

.logbuch-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 18px;
}

.badge-card {
    min-height: 170px;
    padding: 18px 12px;
    text-align: center;
    border: 1px solid #ddd;
    border-radius: 14px;
    background: #fafafa;
}

/* Offene Themen: Karte ausgegraut, graue Illustration */
.badge-card.locked {
    background: #f1f0ec;
    border-color: #e2e0da;
}

.badge-card.locked strong {
    color: #8a8578;
}

.badge-card img {
    width: 105px;
    height: 105px;
    display: block;
    margin: 0 auto 9px;
    object-fit: contain;
}

.badge-card strong,
.badge-card small {
    display: block;
    font-family: var(--pp-body-font);
}

.badge-card small {
    margin-top: 5px;
    color: #777;
}

.badge-card.locked small {
    color: #a09a8c;
}

/* Werkzeugbereich (Walkcycle-Zugang) — bewusst unauffällig */
.logbuch-tools {
    margin-top: 26px;
    padding-top: 20px;
    border-top: 1px solid #eee;
    display: flex;
    justify-content: center;
}

.walk-btn {
    padding: 10px 26px;
    background: transparent;
    border: 1.5px solid #e0673c;
    border-radius: 999px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 16px;
    color: #e0673c;
    cursor: pointer;
    transition: background 0.18s ease, color 0.18s ease;
}

.walk-btn:hover {
    background: #e0673c;
    color: #fff;
}

.walk-btn:focus-visible {
    outline: 3px solid #332c29;
    outline-offset: 3px;
}

/* Close-Button: FigCraft-Icon (weißes Rundrechteck mit orangem Rahmen),
   der Button ist nur die Klickfläche. */
.close-btn {
    position: absolute;
    top: 0.9rem;
    right: 1rem;
    width: 34px;
    height: 34px;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    transition: transform 0.2s ease;
}

.close-btn:hover {
    transform: scale(1.08);
}

.close-btn img {
    display: block;
    width: 100%;
    height: 100%;
}

@media (max-width: 900px) {
    .logbuch-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

@media (max-width: 700px) {
    .logbuch-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .logbuch-modal {
        padding: 28px 18px;
    }
}
</style>
