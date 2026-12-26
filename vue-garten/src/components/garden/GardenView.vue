<script setup>
// Startseiten-Karte („Startseite", FigCraft Node 28907): die zehn Themen
// liegen als Badge-Illustrationen auf einer 1920×1080-Karte mit weißen
// Handschrift-Routen. Nicht geschaffte Themen zeigen die graue Zeichnung,
// geschaffte die farbige Badge-Illustration (Endzustand-Mock: Node 25594).
// Klick auf eine Illustration öffnet das Thema (TopicModal), der
// „Logbuch“-Knopf unten links öffnet das Logbuch (Abzeichen + Walkcycle).
// Das Canvas skaliert mit „contain“ ins Fenster (Muster Onboarding); die
// Creme-Fläche füllt die Restflächen, auf dem 4:3-iPad also unsichtbar
// letterboxed. Drag & Zoom entfällt (Nutzer-Entscheid 26.12.2026) — die
// Karte passt komplett auf einen Bildschirm.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import { topics } from "@/data/topics"
import { useProgressStore } from "@/stores/progress"
import { startLayout, startRoutes } from "@/data/startseite"

const emit = defineEmits(["open-topic", "open-logbuch"])

const progress = useProgressStore()

const overlay = ref(null)
const scale = ref(1)

const DESIGN_W = 1920
const DESIGN_H = 1080

function updateScale() {
    const el = overlay.value
    if (!el) return
    scale.value = Math.min(el.clientWidth / DESIGN_W, el.clientHeight / DESIGN_H)
}

let resizeObserver = null

onMounted(() => {
    updateScale()
    resizeObserver = new ResizeObserver(updateScale)
    if (overlay.value) resizeObserver.observe(overlay.value)
})

onBeforeUnmount(() => {
    if (resizeObserver) resizeObserver.disconnect()
})

const canvasStyle = computed(() => ({ transform: `scale(${scale.value})` }))

// Badges in Mock-Reihenfolge (DOM-Reihenfolge = Klick-Priorität bei
// überlappenden Box-Ecken) + Topic-Datensatz je Badge
const badges = startLayout.badges.map((badge) => ({
    ...badge,
    topic: topics.find((topic) => topic.id === badge.game),
}))
</script>

<template>
    <div ref="overlay" class="start-overlay">
        <div class="start-canvas" :style="canvasStyle">
            <!-- Weiße Handschrift-Routen (unter den Illustrationen) -->
            <svg class="routen" viewBox="0 0 1920 1080" aria-hidden="true">
                <g stroke="#FFFFFF" stroke-width="30" fill="none">
                    <ellipse
                        :cx="startRoutes.circle.cx"
                        :cy="startRoutes.circle.cy"
                        :rx="startRoutes.circle.rx"
                        :ry="startRoutes.circle.ry"
                    />
                    <line
                        v-for="(line, i) in startRoutes.lines"
                        :key="i"
                        :x1="line.x1"
                        :y1="line.y1"
                        :x2="line.x2"
                        :y2="line.y2"
                    />
                </g>
            </svg>

            <!-- Themen als Badge-Illustrationen (grau = offen, farbig =
                 abgeschlossen — dieselben Zeichnungen wie die Abzeichen) -->
            <button
                v-for="badge in badges"
                :key="badge.game"
                type="button"
                class="badge-btn"
                :style="{ left: badge.x + 'px', top: badge.y + 'px', width: startLayout.size + 'px', height: startLayout.size + 'px' }"
                :aria-label="badge.topic.name"
                @click="emit('open-topic', badge.topic)"
            >
                <img
                    :src="progress.isTopicCompleted(badge.game) ? badge.topic.badge.image : badge.grau"
                    :alt="badge.topic.name"
                />
            </button>

            <!-- Überschrift in der Kreisfläche -->
            <h1
                class="start-heading"
                :style="{ left: startLayout.heading.x + 'px', top: startLayout.heading.y + 'px', width: startLayout.heading.w + 'px' }"
            >{{ startLayout.heading.text }}</h1>

            <!-- Unten links: „Spielregeln“ (Text/Design folgen) + Logbuch -->
            <span
                class="spielregeln"
                :style="{ left: startLayout.spielregeln.x + 'px', top: startLayout.spielregeln.y + 'px' }"
            >Spielregeln</span>
            <button
                type="button"
                class="logbuch-btn"
                :style="{ left: startLayout.logbuch.x + 'px', top: startLayout.logbuch.y + 'px', width: startLayout.logbuch.w + 'px', height: startLayout.logbuch.h + 'px' }"
                @click="emit('open-logbuch')"
            >Logbuch</button>
        </div>
    </div>
</template>

<style scoped>
.start-overlay {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: #f2efe4;
    user-select: none;
}

.start-canvas {
    position: relative;
    flex: 0 0 auto;
    width: 1920px;
    height: 1080px;
    transform-origin: center center;
}

.routen {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

/* Badge-Boxen (400×400, Zeichnung mittig darin) — Klick öffnet das Thema */
.badge-btn {
    position: absolute;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    transition: transform 0.18s ease;
}

.badge-btn:hover {
    transform: scale(1.03);
}

.badge-btn:active {
    transform: scale(0.98);
}

.badge-btn:focus-visible {
    outline: 4px solid #332c29;
    outline-offset: 4px;
    border-radius: 24px;
}

.badge-btn img {
    display: block;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

/* Überschrift (Mock: Lora 400, 42px, Zeilenhöhe 90%, #332C29) */
.start-heading {
    position: absolute;
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 400;
    font-size: 42px;
    line-height: 90%;
    letter-spacing: 0;
    color: #332c29;
    white-space: pre-line;
    pointer-events: none;
}

/* „Spielregeln“-Textlink (Mock: Onest 500, 14px, orange) — der Text/das
   Overlay folgen; bis dahin bewusst ohne Klick-Verhalten. */
.spielregeln {
    position: absolute;
    font-family: var(--pp-ui-font);
    font-weight: 500;
    font-size: 14px;
    color: #e0673c;
}

/* „Logbuch“-Knopf (Mock: 126×40, Radius 12, 1px Orange, Onest 500 14px) */
.logbuch-btn {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background: transparent;
    border: 1px solid #e0673c;
    border-radius: 12px;
    font-family: var(--pp-ui-font);
    font-weight: 500;
    font-size: 14px;
    color: #e0673c;
    cursor: pointer;
    transition: background 0.18s ease, color 0.18s ease;
}

.logbuch-btn:hover {
    background: #e0673c;
    color: #fff;
}

.logbuch-btn:focus-visible {
    outline: 3px solid #332c29;
    outline-offset: 3px;
}
</style>
