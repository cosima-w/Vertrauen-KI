<script setup>
// Onboarding-Overlay: 10 Einstiegs-Screens (FigCraft „Onboarding-1“ bis
// „Onboarding-10“, je 1920×1080, Creme #F2EFE4) — erscheint bei jedem
// Aufruf der Site vor dem Garten. Navigation: „Weiter“ (ab Screen 2 mit
// „zurück“ links daneben), oben rechts „überspringen“; nach Screen 10
// („Los geht’s“) schließt das Overlay und gibt die Übersichtsseite frei.
// Die Punkte oben mittig sind reiner Status (Nutzungswunsch 26.12.2026):
// auf Screen N leuchten die ersten N orange (#E56837), der Rest grau.
// Das Overlay skaliert das 16:9-Design mit „contain“ ins Fenster
// (transform scale um die Mitte) — der Creme-Hintergrund füllt die
// Restflächen, auf dem 4:3-iPad also unsichtbar letterboxed.
// Pausieren während der Bauzeit: URL „?onboarding=aus“ setzt einen
// localStorage-Merker („?onboarding=an“ hebt ihn auf) — siehe
// resolveOnboardingActive() in App.vue.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 1920
const DESIGN_H = 1080

const imgMascot = new URL("@/assets/onboarding/ob-maskottchen.png", import.meta.url).href
const imgMock = new URL("@/assets/onboarding/ob-mock.png", import.meta.url).href
const imgPfeilS5 = new URL("@/assets/onboarding/ob-pfeil-s5.png", import.meta.url).href
const imgPfeilS7 = new URL("@/assets/onboarding/ob-pfeil-s7.png", import.meta.url).href
const imgPfeilS8 = new URL("@/assets/onboarding/ob-pfeil-s8.png", import.meta.url).href
const imgPfeilS9 = new URL("@/assets/onboarding/ob-pfeil-s9.png", import.meta.url).href
const imgPfeilHoch = new URL("@/assets/onboarding/ob-pfeil-hoch.png", import.meta.url).href
const imgPfeilRunter = new URL("@/assets/onboarding/ob-pfeil-runter.png", import.meta.url).href

const pfeilBilder = {
    pfeilS5: imgPfeilS5,
    pfeilS7: imgPfeilS7,
    pfeilS8: imgPfeilS8,
    pfeilS9: imgPfeilS9,
    pfeilHoch: imgPfeilHoch,
    pfeilRunter: imgPfeilRunter,
}

const emit = defineEmits(["done"])

// Pro Screen: Sprechblase (Position/Größe) + Text, Maskottchen-Position,
// Homescreen-Mock, blaue Pfeil-Doodles. Die Pfeil-Positionen sind die
// relаtiven AABBs der gedrehten FigCraft-Rechtecke („absoluteBounds"
// minus Frame-Position) — die Rotation ist in den @2x-PNG-Exporten
// eingebacken, Breite/Höhe der AABB passen zum PNG. Texte 1:1 aus dem
// Mock; Tabs daraus als halbe Geviertstrich-Leerzeichen (\u2002),
// weiche Trennung als \u00AD — gleiche Technik wie in den
// Panorama-Komponenten.
const screens = [
    {
        // 1 — Intro-Textblock (kein Maskottchen, kein „zurück“)
        intro: { x: 653, y: 321, w: 614 },
        text: "KI begegnet uns immer häufiger im Alltag.\n\nWir nutzen sie in der Schule, an der Uni, auf der Arbeit und auch privat.\n\nDie meisten wissen aber nicht genau, wie KI funktioniert und worauf man bei der Nutzung achten sollte.\n\nWeißt du es?",
    },
    {
        // 2 — Neuri stellt sich vor
        bubble: { x: 848, y: 356, w: 352, h: 240 },
        text: "Hey, ich bin Neuri. Lass uns dein Wissen auf’s nächste Level bringen!",
        mascot: { x: 511, y: 491 },
    },
    {
        // 3 — KI verstehen, Grenzen kennen
        bubble: { x: 848, y: 356, w: 352, h: 240 },
        text: "Ich helfe dir zu verstehen, wie KI funktioniert und wo ihre\u2002Grenzen liegen.",
        mascot: { x: 511, y: 491 },
    },
    {
        // 4 — Bereitschaft
        bubble: { x: 848, y: 356, w: 273, h: 156 },
        text: "Bist du bereit? Los geht’s!",
        mascot: { x: 511, y: 491 },
    },
    {
        // 5 — Kacheln anklickbar (Mock + Pfeil von oben)
        bubble: { x: 271, y: 282, w: 362, h: 282 },
        text: "Jeder dieser Kacheln ist anklickbar. Hinter jeder versteckt sich ein eigener Themen\u00ADbereich.",
        mascot: { x: 152, y: 609 },
        mock: true,
        arrows: [{ img: "pfeilS5", x: 674.04, y: 212.16, w: 211.85, h: 156.66 }],
    },
    {
        // 6 — Spiel + Belohnung je Thema
        bubble: { x: 281, y: 294, w: 477, h: 282 },
        text: "Im Anschluss auf jedes Thema wartet ein kleines Spiel auf dich. Pro abgeschlossenem Thema bekommst du eine\u2002Belohnung.",
        mascot: { x: 152, y: 609 },
        mock: true,
    },
    {
        // 7 — freie Themenwahl (drei Pfeile auf den Mock)
        bubble: { x: 279, y: 324, w: 352, h: 240 },
        text: "Du kannst selbst entscheiden, mit welchem Thema du\u2002starten möchtest!",
        mascot: { x: 152, y: 609 },
        mock: true,
        arrows: [
            { img: "pfeilS7", x: 675.21, y: 257.08, w: 204.6, h: 109.15 },
            { img: "pfeilRunter", x: 1251.66, y: 180.88, w: 190.78, h: 201.47 },
            { img: "pfeilHoch", x: 1378.16, y: 710.9, w: 205.78, h: 183.43 },
        ],
    },
    {
        // 8 — Logbuch (Pfeil auf die Logbuch-Kachel unten links)
        bubble: { x: 274, y: 287, w: 382, h: 282 },
        text: "Im Logbuch findest du deine gesammelten\u2002Belohnungen und die Quellen zu den Inhalten der Website.",
        mascot: { x: 152, y: 609 },
        mock: true,
        arrows: [{ img: "pfeilS8", x: 645.82, y: 596.98, w: 191.36, h: 201.05 }],
    },
    {
        // 9 — Spielregeln (Pfeil auf das Spielregeln-Label)
        bubble: { x: 278, y: 237, w: 419, h: 324 },
        text: "Du möchtest noch einmal nachlesen, worum es\u2002auf dieser Website geht? Mit einem Klick auf die Spielregeln findest\u2002du alle wichtigen Infos.",
        mascot: { x: 152, y: 609 },
        mock: true,
        arrows: [{ img: "pfeilS9", x: 661.16, y: 616.8, w: 204.68, h: 109.41 }],
    },
    {
        // 10 — Abschluss („Los geht’s“)
        bubble: { x: 893, y: 275, w: 262, h: 198 },
        text: "Alles klar?\nDann kann es losgehen!",
        mascot: { x: 762, y: 493 },
    },
]

const current = ref(0) // 0-basiert
const total = screens.length
const overlay = ref(null)
const scale = ref(1)

const screen = computed(() => screens[current.value])
const isLast = computed(() => current.value === total - 1)
const weiterLabel = computed(() => (isLast.value ? "Los geht’s" : "Weiter"))

// Weiter-Position aus dem Mock: Screen 1 mittig (878.5), danach rechts
// neben „zurück“ (970); Screen 10 breiter („Los geht’s“, 203px).
const weiterStyle = computed(() => {
    const x = current.value === 0 ? 878.5 : isLast.value ? 972 : 970
    const w = isLast.value ? 203 : 164
    return { left: x + "px", width: w + "px" }
})

function next() {
    if (isLast.value) {
        emit("done")
    } else {
        current.value += 1
    }
}

function back() {
    if (current.value > 0) current.value -= 1
}

const canvasStyle = computed(() => ({ transform: `scale(${scale.value})` }))

// Contain-Fit: Das 16:9-Design passt komplett ins Fenster, Restflächen
// bleiben Creme. ResizeObserver statt window-resize (Muster der
// Panorama-Komponenten).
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
</script>

<template>
    <div ref="overlay" class="ob-overlay" role="dialog" aria-label="Onboarding">
        <div class="ob-canvas" :style="canvasStyle">
            <!-- Status-Punkte: auf Screen N leuchten die ersten N orange -->
            <div class="ob-dots" aria-hidden="true">
                <span v-for="n in total" :key="n" class="ob-dot" :class="{ aktiv: n <= current + 1 }"></span>
            </div>

            <Transition name="ob-fade">
                <div :key="current" class="ob-screen">
                    <!-- Screen 1: Intro-Textblock statt Sprechblase -->
                    <p
                        v-if="screen.intro"
                        class="ob-intro abs"
                        :style="{ left: screen.intro.x + 'px', top: screen.intro.y + 'px', width: screen.intro.w + 'px' }"
                    >{{ screen.text }}</p>

                    <!-- Homescreen-Mock („image 318“, gleiche Position auf
                         allen Mock-Screens 5–9) -->
                    <img
                        v-if="screen.mock"
                        class="abs"
                        style="left: 806px; top: 312px; width: 797px; height: 449px"
                        :src="imgMock"
                        alt=""
                    />

                    <!-- Blaue Pfeil-Doodles (Rotation im PNG eingebacken) -->
                    <img
                        v-for="(p, i) in screen.arrows || []"
                        :key="i"
                        class="abs"
                        :src="pfeilBilder[p.img]"
                        :style="{ left: p.x + 'px', top: p.y + 'px', width: p.w + 'px', height: p.h + 'px' }"
                        alt=""
                    />

                    <!-- Maskottchen „Neuri“ -->
                    <img
                        v-if="screen.mascot"
                        class="abs"
                        :src="imgMascot"
                        :style="{ left: screen.mascot.x + 'px', top: screen.mascot.y + 'px', width: '303.45px', height: '303.45px' }"
                        alt="Maskottchen Neuri"
                    />

                    <!-- Sprechblase (weiß, oranger Rand, eckige Ecke unten
                         links — zeigt aufs Maskottchen) + Text -->
                    <template v-if="screen.bubble">
                        <div
                            class="abs ob-bubble"
                            :style="{ left: screen.bubble.x + 'px', top: screen.bubble.y + 'px', width: screen.bubble.w + 'px', height: screen.bubble.h + 'px' }"
                        ></div>
                        <p
                            class="abs ob-text"
                            :style="{ left: screen.bubble.x + 41 + 'px', top: screen.bubble.y + 36 + 'px', width: screen.bubble.w - 82 + 'px' }"
                        >{{ screen.text }}</p>
                    </template>
                </div>
            </Transition>

            <!-- Navigation (außerhalb der Transition, immer vorhanden) -->
            <button type="button" class="ob-btn ob-ueberspringen" @click="emit('done')">überspringen</button>
            <button v-if="current > 0" type="button" class="ob-btn ob-zurueck" @click="back">zurück</button>
            <button type="button" class="ob-btn ob-weiter" :style="weiterStyle" @click="next">{{ weiterLabel }}</button>
        </div>
    </div>
</template>

<style scoped>
.ob-overlay {
    position: fixed;
    inset: 0;
    z-index: 8000; /* über dem Garten/Header (6000), unter dem
                      Hochformat-Hinweis (9000) */
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: #f2efe4;
}

.ob-canvas {
    position: relative;
    flex: 0 0 auto;
    width: 1920px;
    height: 1080px;
    transform-origin: center center;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.ob-screen {
    position: absolute;
    inset: 0;
}

.abs {
    position: absolute;
}

/* Status-Punkte (Node 61–70): 23,76px, erster bei x 653, Abstand
   65,583px (Mitte zu Mitte), Reihe bei y 56,49. */
.ob-dots {
    position: absolute;
    left: 653px;
    top: 56.49px;
    display: flex;
    gap: 41.823px;
}

.ob-dot {
    width: 23.76px;
    height: 23.76px;
    border-radius: 50%;
    background: #d9d9d9;
}

.ob-dot.aktiv {
    background: #e56837;
}

/* Fließtext: Lora 600, 27px, Zeilenhöhe 42px (Node-Maße). pre-wrap,
   damit die Absatz-Leerzeilen des Intro-Texts (\n\n) und der
   Abschluss-Zeilenumbruch (\n) wie im Mock fallen. */
.ob-intro,
.ob-text {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 27px;
    line-height: 42px;
    letter-spacing: 0;
    color: #2b2b2b;
    white-space: pre-wrap;
}

/* Sprechblase („Frame 9“): weiß, 1px #FF9873, eckige Ecke unten links
   (Radien 50/50/50/0) — zeigt aufs Maskottchen. */
.ob-bubble {
    background: #fff;
    border: 1px solid #ff9873;
    border-radius: 50px 50px 50px 0;
    box-sizing: border-box;
}

/* Pill-Buttons („Weiter-Schaltfläche“-Instanzen): gefüllt orange
   (Weiter/Los geht’s) bzw. weiß mit orangem Rand (zurück 3px,
   überspringen 1,5px); Beschriftung Cabinet Grotesk 700. */
.ob-btn {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border-radius: 999px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    cursor: pointer;
}

.ob-weiter {
    top: 942px;
    height: 79px;
    background: #e56837;
    color: #fff;
    border: none;
    font-size: 28px;
    line-height: 31px;
}

.ob-zurueck {
    left: 778px;
    top: 945px;
    width: 172px;
    height: 79px;
    background: #fff;
    color: #e56837;
    border: 3px solid #e56837;
    font-size: 28px;
    line-height: 31px;
}

.ob-ueberspringen {
    left: 1771px;
    top: 18px;
    width: 129.19px;
    height: 40.6px;
    background: #fff;
    color: #e56837;
    border: 1.5px solid #e56837;
    font-size: 14.39px;
    line-height: 15.93px;
}

.ob-btn:focus-visible {
    outline: 3px solid #332c29;
    outline-offset: 3px;
}

/* Weicher Screen-Wechsel (Crossfade, 180ms) */
.ob-fade-enter-active,
.ob-fade-leave-active {
    transition: opacity 0.18s ease;
}

.ob-fade-enter-from,
.ob-fade-leave-to {
    opacity: 0;
}
</style>
