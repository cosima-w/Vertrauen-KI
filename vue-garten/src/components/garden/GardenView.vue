<script setup>
// Startseiten-Karte („Startseite", FigCraft Node 28907): die zehn Themen
// liegen als Badge-Illustrationen auf einer 1920×1080-Karte mit weißen
// Handschrift-Routen. Nicht geschaffte Themen zeigen die graue Zeichnung,
// geschaffte die farbige Badge-Illustration (Endzustand-Mock: Node 25594).
// Klick auf eine Illustration öffnet das Thema (TopicModal), der
// „Logbuch“-Knopf unten links öffnet das Logbuch (Abzeichen + Walkcycle).
// Skalierung: die Fläche füllt immer die volle Fensterbreite. Passt sie
// auch in die Höhe (iPad, schmale Fenster), ist sie vertikal zentriert —
// überragt sie das Fenster (breites Desktop-Fenster ohne Vollbild), ist
// sie unten verankert und oben leicht beschnitten, damit die Routen bis
// an den linken/rechten Rand reichen (Nutzer-Wunsch 27.12.2026).
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import { topics } from "@/data/topics"
import { useProgressStore } from "@/stores/progress"
import { startLayout } from "@/data/startseite"
// Weiße Handschrift-Routen (10 Linien + Kreis) — exakt aus dem Mock exportiert
// (FigCraft Node 25594, Group 8; die Daten des alten Frames 28907 waren
// horizontal gespiegelt, was bei 5 von 10 Linien zu verrutschten Routen führte)
import routenSvg from "@/assets/startseite/routen.svg"

const emit = defineEmits(["open-topic", "open-logbuch"])

const progress = useProgressStore()

const overlay = ref(null)
const scale = ref(1)
// Fläche überragt das Fenster in der Höhe → unten verankern, oben beschneiden
const cropTop = ref(false)

const DESIGN_W = 1920
const DESIGN_H = 1080

function updateScale() {
    const el = overlay.value
    if (!el) return
    scale.value = el.clientWidth / DESIGN_W
    cropTop.value = DESIGN_H * scale.value > el.clientHeight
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

const canvasStyle = computed(() => ({
    transform: `scale(${scale.value})`,
    // zentriert, solange die Fläche ins Fenster passt; überragt sie es,
    // wächst sie von der Unterkante aus (unten verankert, oben beschnitten)
    transformOrigin: cropTop.value ? "center bottom" : "center center",
}))

// Badges in Mock-Reihenfolge (DOM-Reihenfolge = Klick-Priorität bei
// überlappenden Box-Ecken) + Topic-Datensatz je Badge
const badges = startLayout.badges.map((badge) => ({
    ...badge,
    topic: topics.find((topic) => topic.id === badge.game),
}))
</script>

<template>
    <div ref="overlay" class="start-overlay" :class="{ 'crop-top': cropTop }">
        <div class="start-canvas" :style="canvasStyle">
            <!-- Weiße Handschrift-Routen (unter den Illustrationen),
                 1:1 aus dem Mock (Node 25594, Group 8) -->
            <img class="routen" :src="routenSvg" alt="" aria-hidden="true" />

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

/* überragt die Fläche das Fenster (breites Desktop-Fenster ohne
   Vollbild): unten verankern, oben wird weggeschnitten — Logbuch und
   „Spielregeln“ bleiben immer sichtbar */
.start-overlay.crop-top {
    align-items: flex-end;
}

.start-canvas {
    position: relative;
    flex: 0 0 auto;
    width: 1920px;
    height: 1080px;
    transform-origin: center center;
    /* wie im Mock (FigCraft-Frame): Inhalte außerhalb der Fläche beschneiden */
    overflow: hidden;
}

.routen {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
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

/* „Spielregeln“-Textlink (Mock 25594: Cabinet Grotesk Bold, 28px/31px,
   #E56837) — der Text/das Overlay folgen; bis dahin bewusst ohne
   Klick-Verhalten. */
.spielregeln {
    position: absolute;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 28px;
    line-height: 31px;
    color: #e56837;
}

/* „Logbuch“-Pill (Mock 25594: Weiter-Schaltfläche, 191×59, Radius 999,
   3px Rand #E56837, Cabinet Grotesk Bold 28px/31px) */
.logbuch-btn {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background: transparent;
    border: 3px solid #e56837;
    border-radius: 999px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 28px;
    line-height: 31px;
    color: #e56837;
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
