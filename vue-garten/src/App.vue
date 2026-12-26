<script setup>
import { ref } from "vue"
import { useProgressStore } from "@/stores/progress"
import ProgressPanel from "@/components/progress/ProgressPanel.vue"
import BadgesOverlay from "@/components/progress/BadgesOverlay.vue"
import GardenView from "@/components/garden/GardenView.vue"
import TopicModal from "@/components/modal/TopicModal.vue"
import OnboardingOverlay from "@/components/onboarding/OnboardingOverlay.vue"

const progress = useProgressStore()

const activeTopic = ref(null)
const badgesOpen = ref(false)

// Onboarding-Sichtbarkeit: Standard = bei jedem Aufruf (Nutzungswunsch
// 26.12.2026). Für die Bauzeit pausierbar: „?onboarding=aus“ setzt einen
// localStorage-Merker, danach erscheint das Onboarding auch bei normalen
// Aufrufen nicht mehr; „?onboarding=an“ hebt die Abschaltung wieder auf.
function resolveOnboardingActive() {
    try {
        const param = new URLSearchParams(window.location.search).get("onboarding")
        if (param === "aus") {
            localStorage.setItem("onboarding-pausiert", "1")
            return false
        }
        if (param === "an") {
            localStorage.removeItem("onboarding-pausiert")
            return true
        }
        return localStorage.getItem("onboarding-pausiert") !== "1"
    } catch {
        // localStorage nicht verfügbar (z. B. privater Modus): Onboarding zeigen
        return true
    }
}

const onboardingActive = ref(resolveOnboardingActive())

function openBadges() {
    badgesOpen.value = true
}
</script>

<template>
    <div class="app-shell">
        <GardenView @open-topic="activeTopic = $event" />

        <header class="app-header" :class="{ 'hidden-while-modal': activeTopic || onboardingActive }">
            <ProgressPanel
                :completed="progress.getCompletedCount()"
                :total="progress.totalTopics"
                :badge-count="progress.earnedBadges.length"
                @open-badges="openBadges"
            />
        </header>

        <!-- Onboarding: 10 Einstiegs-Screens vor dem Garten; nach „Los
             geht’s“/„überspringen“ gibt es die Übersichtsseite frei -->
        <OnboardingOverlay v-if="onboardingActive" @done="onboardingActive = false" />

        <TopicModal
            :topic="activeTopic"
            @close="activeTopic = null"
            @navigate="activeTopic = $event"
        />

        <BadgesOverlay v-if="badgesOpen" @close="badgesOpen = false" />

        <!-- Hochformat-Hinweis (Nutzer-Entscheid 12/2026): Die Site ist
             Querformat-Design (16:9-Bühnen) — auf Touch-Geräten im
             Hochformat zeigen wir einen sauberen Hinweis statt gequetschter
             Bühnen. Nur bei pointer: coarse (echte Touchgeräte), damit
             schmale Desktop-Fenster unberührt bleiben. -->
        <div class="portrait-hint" role="dialog" aria-label="Bitte Querformat">
            <h2>Bitte Querformat</h2>
            <p>
                Diese Lernsite ist für das Querformat gestaltet.
                Drehe dein Gerät bitte horizontal.
            </p>
        </div>
    </div>
</template>

<style scoped>
.app-shell {
    min-height: 100vh;
    min-height: 100dvh;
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

/* Hinweis: standardmäßig aus, nur Hochformat + Touch einblenden —
   über ALLEM inkl. Modal (z 9000). Design-Kanon: Cabinet Grotesk
   orange, Lora dunkelbraun, Creme-Hintergrund. */
.portrait-hint {
    display: none;
}

@media (orientation: portrait) and (pointer: coarse) {
    .portrait-hint {
        position: fixed;
        inset: 0;
        z-index: 9000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2.2vh;
        padding: 6vw;
        background: #f2efe4;
        text-align: center;
    }

    .portrait-hint h2 {
        margin: 0;
        font-family: var(--pp-heading-font);
        font-weight: 500;
        font-size: clamp(40px, 7vh, 74px);
        color: #e56837;
    }

    .portrait-hint p {
        margin: 0;
        max-width: 34ch;
        font-family: var(--pp-body-font);
        font-weight: 500;
        font-size: clamp(18px, 2.8vh, 30px);
        line-height: 1.5;
        color: #332c29;
    }
}
</style>
