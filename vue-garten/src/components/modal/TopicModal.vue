<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue"
import { topics } from "@/data/topics"
import { useProgressStore } from "@/stores/progress"
import { getRelatedTopics } from "@/utils/related"
import { gameRegistry } from "@/games/registry"
import TopicDetails from "./TopicDetails.vue"
import QuizView from "./QuizView.vue"
import CompletionOverlay from "./CompletionOverlay.vue"
import RelatedEndscreen from "./RelatedEndscreen.vue"
// Spiel-Endscreen („Reflexion“-Zettel aus FigCraft): erscheint nach dem
// Spiel VOR dem Belohnungs-Popup — für alle Spiele mit Eintrag in
// src/data/endscreens.js (ausgerollt: Thema 1 und 3, siehe dort)
import GameEndScreen from "./GameEndScreen.vue"
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts } from "@/data/overlays"
// Welche Themen den Reflexions-Endscreen bekommen (Schlüssel = Themen-ID)
import { endscreenContents } from "@/data/endscreens"
// Fenster-Icons aus FigCraft (Node 185/194/178): Schließen, Verkleinern, Vergrößern
import iconCloseUrl from "@/assets/icons/close.svg"
import iconMinimizeUrl from "@/assets/icons/minimize.svg"
import iconMaximizeUrl from "@/assets/icons/maximize.svg"

const props = defineProps({
    topic: {
        type: Object,
        default: null,
    },
})

const emit = defineEmits(["close", "navigate"])

const progress = useProgressStore()

const expanded = ref(false)
const scrollArea = ref(null)
const completionTopic = ref(null)
// Spiel-Endscreen: true, nachdem ein Spiel mit Endscreen-Eintrag
// (endscreens.js) „completed" gemeldet hat — „Abschließen" öffnet dann
// das Popup, „Nochmal spielen" startet das Spiel neu (Remount über
// gameRunKey; im Panorama-Modus zurück zum Panorama-Startscreen).
const showEndScreen = ref(false)
const gameRunKey = ref(0)
// Slide-Richtung beim Schließen des Endscreens: "left" = gleitet nach
// links weiter zu „Verwandte Themen“ (nach dem Belohnungs-Popup),
// "right" = gleitet nach rechts zurück zum Spiel („Nochmal spielen“).
// null = Endscreen steht (bzw. gleitet gerade von rechts herein).
const endScreenClosing = ref(null)

const related = computed(() => (props.topic ? getRelatedTopics(props.topic, topics) : []))
const activeGame = computed(() => (props.topic ? gameRegistry[props.topic.id] ?? null : null))
const panoMode = computed(() => Boolean(expanded.value && activeGame.value?.panorama))

function scrollToStartInstant() {
    const element = scrollArea.value
    if (!element) return
    element.style.scrollBehavior = "auto"
    element.scrollLeft = 0
    requestAnimationFrame(() => {
        element.scrollLeft = 0
        element.style.scrollBehavior = ""
    })
}

function toggleExpand() {
    expanded.value = !expanded.value
    if (expanded.value) {
        nextTick(() => scrollToStartInstant())
    }
}

// Sprung direkt zur Mini-Game-Sektion (03), ohne an THEMA/INFORMATION
// vorbeiscrollen zu müssen. scrollTo mit behavior-Option statt Inline-
// scroll-behavior: Ein Wechsel der CSS-Eigenschaft bricht in Chromium
// laufende Smooth-Scrolls sofort ab — der Button wirkte dadurch tot.
function scrollToGame() {
    const area = scrollArea.value
    if (!area) return
    const target = area.querySelector(".horizontal-section.game")
    if (!target) return
    const delta = target.getBoundingClientRect().left - area.getBoundingClientRect().left
    if (Math.abs(delta) < 1) return
    area.scrollTo({ left: area.scrollLeft + delta, behavior: "smooth" })
}

// Nach dem Wegklicken der Belohnungs-Animation (Nutzerwunsch 12/2026):
// nach ~1,5 s automatisch zu „Verwandte Themen“ weiterscrollen. Die Logik
// lebt bewusst hier im Modal — ersetzt der Nutzer den Abschluss-Screen,
// bleibt sie erhalten (nur dessen close-Event wird angebunden). Der Timer
// wird abgebrochen, wenn inzwischen das Modal schließt oder das Thema
// wechselt.
let relatedScrollTimer = null

function cancelRelatedScroll() {
    if (relatedScrollTimer) {
        clearTimeout(relatedScrollTimer)
        relatedScrollTimer = null
    }
}

function scrollToRelated(behavior) {
    // Standard (Große Ansicht ohne Panorama): horizontal zur Sektion
    // „04 / Verwandte Themen“ scrollen. behavior "auto" springt ohne
    // Animation (wird genutzt, wenn der Sprung unter dem Endscreen-
    // Deckel passiert und dessen Slide-out den Übergang visuell trägt).
    const area = scrollArea.value
    if (area) {
        const target = area.querySelector(".horizontal-section.related")
        if (!target) return
        const delta = target.getBoundingClientRect().left - area.getBoundingClientRect().left
        if (Math.abs(delta) < 1) return
        if (behavior === "auto") {
            area.style.scrollBehavior = "auto"
            area.scrollLeft = area.scrollLeft + delta
            requestAnimationFrame(() => {
                area.style.scrollBehavior = ""
            })
        } else {
            area.scrollTo({ left: area.scrollLeft + delta, behavior: "smooth" })
        }
        return
    }
    // Panorama-Modus (expanded mit Panorama-Bühne, z. B. Kernbereich 1):
    // die verwandten Themen sind die letzten Screens der Panorama-Bühne —
    // bis ganz nach rechts rollen. Welche Screens das genau sind, ersetzt
    // der Nutzer noch; der Sprung ans Bühnen-Ende bleibt davon unberührt.
    const pano = document.querySelector(".modal-content .pano-wrap")
    if (pano) {
        if (behavior === "auto") {
            pano.style.scrollBehavior = "auto"
            pano.scrollLeft = pano.scrollWidth
            requestAnimationFrame(() => {
                pano.style.scrollBehavior = ""
            })
        } else {
            pano.scrollTo({ left: pano.scrollWidth, behavior: "smooth" })
        }
    }
}

function handleCompletionClose() {
    completionTopic.value = null
    cancelRelatedScroll()
    // Endscreen (Reflexion): bleibt nach dem Belohnungs-Popup ~1,5 s
    // stehen. Dann gleitet er als Ganzes nach links weg — wie ein
    // weiterer Schritt des horizontalen Sektions-Scrolls. Den Übergang
    // trägt der Slide: unter dem Deckel springt der Track ohne Animation
    // zu „Verwandte Themen“ (scrollToRelated("auto")), während der
    // Deckel nach links abzieht und die neue Sektion von rechts aufdeckt.
    // Am Slide-Ende wird der Endscreen ausgehängt und das Spiel neu
    // aufgesetzt (gameRunKey), damit der Abschluss-Screen des Spiels
    // nicht stehen bleibt, wenn der Nutzer zurückscrollt.
    relatedScrollTimer = setTimeout(() => {
        relatedScrollTimer = null
        if (!showEndScreen.value || endScreenClosing.value) return
        scrollToRelated("auto") // unsichtbarer Sprung unter dem Deckel
        endScreenClosing.value = "left" // löst game-end-out-left aus
        relatedScrollTimer = setTimeout(() => {
            relatedScrollTimer = null
            showEndScreen.value = false
            endScreenClosing.value = null
            // Spiel-Komponente remounten → Startscreen statt Abschluss-Screen
            gameRunKey.value += 1
        }, 600)
    }, 1500)
}

watch(
    () => props.topic,
    () => {
        cancelRelatedScroll()
        showEndScreen.value = false
        endScreenClosing.value = null
        nextTick(() => scrollToStartInstant())
    },
)

function onTrackWheel(event) {
    if (event.target.closest(".mini-game-box")) return
    const movement =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    if (movement !== 0) {
        event.preventDefault()
        scrollArea.value.scrollLeft += movement
    }
}

function onTrackDragEnd() {
    window.removeEventListener("mousemove", onTrackDragMove)
    window.removeEventListener("mouseup", onTrackDragEnd)
    windowMouseDrag = null
}

let windowMouseDrag = null

function onTrackDragMove(event) {
    if (!scrollArea.value || !windowMouseDrag) return
    scrollArea.value.scrollLeft =
        windowMouseDrag.startScroll - (event.pageX - windowMouseDrag.startX)
}

function onTrackMouseDown(event) {
    if (event.target.closest(".mini-game-box")) return
    if (event.target.closest("button")) return

    windowMouseDrag = {
        startX: event.pageX,
        startScroll: scrollArea.value ? scrollArea.value.scrollLeft : 0,
    }

    window.addEventListener("mousemove", onTrackDragMove)
    window.addEventListener("mouseup", onTrackDragEnd)
}

function close() {
    cancelRelatedScroll()
    completionTopic.value = null
    showEndScreen.value = false
    endScreenClosing.value = null
    emit("close")
}

function handleSolved() {
    const topic = props.topic
    if (!topic) return
    const alreadyCompleted = progress.isTopicCompleted(topic.id)
    if (!alreadyCompleted) progress.completeTopic(topic.id)
    // Reflexions-Endscreen: für alle Spiele mit Endscreen-Eintrag
    // (endscreens.js). Er erscheint bei JEDEM Spielabschluss, auch wenn
    // das Thema schon bearbeitet war (z. B. nach „Nochmal spielen“).
    // „Abschließen“ führt ins Belohnungs-Popup, „Nochmal spielen“
    // startet neu. Alle anderen Themen öffnen nur beim ERSTEN Abschluss
    // das Popup.
    if (endscreenContents[topic.id]) {
        showEndScreen.value = true
        return
    }
    if (!alreadyCompleted) completionTopic.value = topic
}

// Endscreen-Knöpfe:
function handleEndScreenComplete() {
    // Endscreen bleibt als Hintergrund stehen — das Belohnungs-Popup
    // (fixed, z 10000) spielt über ihm statt über dem Spiel-Screen.
    // Ausgeblendet wird erst beim Schließen des Popups.
    completionTopic.value = props.topic
}

function handleEndScreenReplay() {
    if (endScreenClosing.value) return
    // Spiel-Komponente remounten, WÄHREND der Endscreen noch als Deckel
    // steht → wenn er nach rechts weggleitet, kommt der Spiel-Startscreen
    // zum Vorschein statt des alten Abschluss-Screens.
    gameRunKey.value += 1
    endScreenClosing.value = "right"
    relatedScrollTimer = setTimeout(() => {
        relatedScrollTimer = null
        showEndScreen.value = false
        endScreenClosing.value = null
    }, 600)
}

function handlePanoNavigate(label) {
    const needle = String(label).toLowerCase()
    const match =
        topics.find((topic) => topic.name.toLowerCase() === needle) ||
        topics.find((topic) => topic.name.toLowerCase().includes(needle)) ||
        topics.find((topic) =>
            topic.details.some(
                (detail) =>
                    detail.title.toLowerCase().includes(needle) ||
                    detail.text.toLowerCase().includes(needle),
            ),
        ) ||
        related.value[0]
    if (match) emit("navigate", match)
}

function onKeydown(event) {
    if (event.key === "Escape" && props.topic) {
        close()
    }
}

onMounted(() => {
    document.addEventListener("keydown", onKeydown)
})

onBeforeUnmount(() => {
    document.removeEventListener("keydown", onKeydown)
    window.removeEventListener("mousemove", onTrackDragMove)
    window.removeEventListener("mouseup", onTrackDragEnd)
})
</script>

<template>
    <div v-if="props.topic" class="modal-overlay" @click.self="close">
        <div class="modal-content" :class="{ expanded: expanded }">
            <!-- Fenster-Icons (Schließen/Vergrößern/„Zum Spiel“) nur in der
                 Großen Ansicht — das kleine Overlay zeigt sie nicht (Design
                 „Frame 7“). Schließen dort: Klick daneben oder Escape. -->
            <button
                v-if="expanded"
                class="close-btn"
                type="button"
                :aria-label="overlayTexts.modal.closeLabel"
                @click="close"
            >
                <img :src="iconCloseUrl" alt="" width="35" height="35" />
            </button>

            <button
                v-if="expanded"
                class="expand-btn"
                type="button"
                :title="expanded ? overlayTexts.modal.collapseLabel : overlayTexts.modal.expandLabel"
                :aria-label="expanded ? overlayTexts.modal.collapseLabel : overlayTexts.modal.expandLabel"
                @click.stop.prevent="toggleExpand"
            >
                <img
                    :src="expanded ? iconMinimizeUrl : iconMaximizeUrl"
                    alt=""
                    width="35"
                    height="35"
                />
            </button>

            <button
                v-if="expanded && !panoMode"
                class="game-jump-btn"
                type="button"
                :title="overlayTexts.modal.jumpTitle"
                @click.stop.prevent="scrollToGame"
            >
                {{ overlayTexts.modal.jumpLabel }}
            </button>

            <div class="modal-inner">
                <TopicDetails
                    :topic="props.topic"
                    :related="related"
                    @navigate="emit('navigate', $event)"
                    @expand="toggleExpand"
                />
            </div>

            <div class="horizontal-view">
                <component
                    v-if="panoMode"
                    :is="activeGame.panorama"
                    :key="props.topic.id"
                    @completed="handleSolved"
                    @link="handlePanoNavigate"
                />
                <div
                    v-else
                    ref="scrollArea"
                    class="horizontal-scroll-area"
                    @wheel="onTrackWheel"
                    @mousedown="onTrackMouseDown"
                >
                    <div class="horizontal-track">
                        <section class="horizontal-section intro">
                            <span class="horizontal-number">01 / THEMA</span>

                            <img
                                class="horizontal-intro-image"
                                :src="props.topic.img"
                                :alt="props.topic.name"
                            />

                            <h1>{{ props.topic.name }}</h1>

                            <p>{{ props.topic.description }}</p>
                        </section>

                        <section class="horizontal-section info">
                            <span class="horizontal-number">02 / INFORMATION</span>

                            <h2>Entdecke das Thema</h2>

                            <div class="info-grid">
                                <article
                                    v-for="detail in props.topic.details"
                                    :key="detail.title"
                                    class="info-card"
                                >
                                    <h3>{{ detail.title }}</h3>
                                    <p>{{ detail.text }}</p>
                                </article>
                            </div>
                        </section>

                        <section class="horizontal-section game">
                            <component
                                v-if="activeGame"
                                :is="activeGame.component"
                                :key="props.topic.id + '-' + gameRunKey"
                                @completed="handleSolved"
                            />
                            <QuizView v-else :quiz="props.topic.quiz" @solved="handleSolved" />
                        </section>

                        <section class="horizontal-section related">
                            <RelatedEndscreen
                                :topic="props.topic"
                                @navigate="emit('navigate', $event)"
                            />
                        </section>
                    </div>
                </div>
            </div>

            <!-- Spiel-Endscreen: deckt die Große Ansicht, liegt unter den
                 Fenster-Icons (z 10000). Nur in der expansierten Ansicht
                 sichtbar wie das Spiel selbst; für welche Themen er gilt,
                 steht in endscreenContents (die Komponente blendet sich
                 selbst aus, wenn das Thema keinen Eintrag hat). -->
            <GameEndScreen
                v-if="showEndScreen && expanded && props.topic"
                :topic="props.topic"
                :closing="endScreenClosing"
                @complete="handleEndScreenComplete"
                @replay="handleEndScreenReplay"
            />

            <CompletionOverlay
                v-if="completionTopic"
                :topic="completionTopic"
                @close="handleCompletionClose"
            />
        </div>
    </div>
</template>

<style scoped>
.modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: flex;
    justify-content: flex-end;
    background: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(3px);
}

.modal-content {
    position: relative;
    /* Design „Frame 7" (FigCraft Node 1711): 600px bei 1080er Höhe —
       proportional zur FENSTERHÖHE skaliert (55,56 % von 1080 = 600),
       höchstens ein Drittel der Fensterbreite (Nutzerfeedback 12/2026).
       Auf großen Screens wächst das Panel mit der Schrift mit. */
    width: min(55.56cqh, 33.34vw);
    height: 100vh;
    background: #f2efe4;
    overflow: visible;
    box-shadow: -8px 0 30px rgba(0, 0, 0, 0.15);
    animation: panel-in 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.modal-content.expanded {
    width: 100vw;
    overflow: hidden;
}

@keyframes panel-in {
    from {
        transform: translateX(100%);
    }
    to {
        transform: translateX(0);
    }
}

/* Close-/Expand-Buttons zeigen die FigCraft-Fenster-Icons (weißes
   Rundrechteck mit orangem Rahmen inklusive) — der Button selbst ist nur
   noch die hitzfläche drumherum. */
.close-btn {
    position: absolute;
    top: 12px;
    right: 15px;
    width: 35px;
    height: 35px;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    z-index: 10000;
    transition: transform 0.2s ease;
}

.close-btn:hover {
    transform: scale(1.08);
}

.close-btn img,
.expand-btn img {
    display: block;
    width: 100%;
    height: 100%;
}

.expand-btn {
    position: absolute;
    left: 16px;
    top: 18px;
    width: 35px;
    height: 35px;
    padding: 0;
    border: none;
    /* abgerundet wie das Icon (rx 9 bei 40px), damit der Schatten mitfolgt */
    border-radius: 9px;
    background: none;
    cursor: pointer;
    box-shadow: 0 3px 12px rgba(224, 103, 60, 0.16);
    z-index: 10000;
    transition:
        transform 0.2s ease;
}

.expand-btn:hover {
    transform: scale(1.05);
}

/* „Zum Spiel": springt horizontal direkt zur Mini-Game-Sektion (03). */
.game-jump-btn {
    position: absolute;
    top: 14px;
    right: 58px;
    height: 32px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    background: #fff;
    color: #e0673c;
    border: 1px solid #ffd8c9;
    border-radius: 999px;
    cursor: pointer;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 13px;
    box-shadow: 0 3px 12px rgba(224, 103, 60, 0.16);
    z-index: 10000;
    transition:
        background 0.2s ease,
        transform 0.2s ease;
}

.game-jump-btn:hover {
    background: #ffece3;
    transform: scale(1.05);
}

.modal-content.expanded .expand-btn {
    position: fixed;
    left: 20px;
    top: 20px;
    width: 35px;
    height: 35px;
    z-index: 100000;
}

/* Padding übernimmt TopicDetails (Design-Maße „Frame 7": 103px oben,
   69px seitlich) — hier bleibt nur der Scroll-Container. */
.modal-inner {
    width: 100%;
    height: 100%;
    overflow-y: auto;
}

.horizontal-view {
    position: absolute;
    inset: 0;
    display: none;
    background: white;
    overflow: hidden;
}

.modal-content.expanded .horizontal-view {
    display: block;
}

.horizontal-scroll-area {
    position: absolute;
    inset: 0;
    overflow-x: auto;
    overflow-y: hidden;
    cursor: grab;
    scroll-behavior: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: thin;
    scrollbar-color: #777 transparent;
}

.horizontal-scroll-area:active {
    cursor: grabbing;
}

.mini-game-box {
    touch-action: pan-y;
}

.horizontal-scroll-area::-webkit-scrollbar {
    height: 7px;
}

.horizontal-scroll-area::-webkit-scrollbar-track {
    background: transparent;
}

.horizontal-scroll-area::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 20px;
}

.horizontal-track {
    display: flex;
    width: max-content;
    min-width: max-content;
    height: 100%;
}

.horizontal-section {
    position: relative;
    flex: 0 0 85vw;
    width: 85vw;
    height: 100vh;
    padding: 14px 7vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-right: 1px solid #ddd;
    overflow: hidden;
}

.horizontal-section.intro {
    background: #fff;
}

.horizontal-section.info {
    background: #f5f5f5;
}

/* Spiel-Kachel (früher „03 / Mini Game"): voll flächig — sie füllt die
   ganze expansierte Modal-Breite (beim Nutzer 1920×1080, Figma-Frame-
   Format), sodass beim Hinscrollen keine Nachbar-Kachel hineinragt und
   das Spiel mittig in der Fläche liegt. Elementgrößen bleiben nicht
   angetastet: Die Startscreen-Bühnen skalieren höhenbasiert (cqh), der
   In-Game-Inhalt hängt an px + max-width und rückt nur mit. Das 14-px-
   Padding hält die vertikale 28-px-Rechnung der Game-Roots
   (max-height (100vh − 28)/zoom) unverändert (Nutzer-Hinweis 11/2026). */
.horizontal-section.game {
    background: #ffffff;
    flex: 0 0 100vw;
    width: 100vw;
    padding: 14px;
    justify-content: center;
}

.horizontal-section.related {
    /* Endscreen füllt am Ende den KOMPLETTEN Screen (Design 1920×1080,
       „End-Screen2" aus FigCraft, Node 860) — daher volle Viewport-Breite
       statt 85vw; Hintergrund + Welle kommen aus der Komponente */
    flex: 0 0 100vw;
    width: 100vw;
    padding: 0;
    background: #f2efe4;
}

.horizontal-number {
    position: absolute;
    top: 30px;
    left: 8vw;
    color: #999;
    font-size: 12px;
    letter-spacing: 0.12em;
}

.horizontal-section h1 {
    margin: 0 0 20px;
    color: #171717;
    font-size: clamp(40px, 6vw, 90px);
    font-weight: 500;
    line-height: 0.95;
}

.horizontal-section h2 {
    margin: 0 0 20px;
    color: #222;
    font-size: clamp(28px, 4vw, 55px);
    font-weight: 500;
}

.horizontal-section p {
    max-width: 700px;
    color: #555;
    font-size: clamp(15px, 1.4vw, 20px);
    line-height: 1.65;
}

.horizontal-intro-image {
    width: clamp(140px, 18vw, 260px);
    height: clamp(140px, 18vw, 260px);
    object-fit: cover;
    border-radius: 50%;
    margin-bottom: 30px;
    border: none;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.info-grid {
    display: flex;
    gap: 25px;
}

.info-card {
    flex: 0 0 320px;
    min-height: 270px;
    padding: 25px;
    background: white;
    border-radius: 14px;
    box-shadow: 0 5px 18px rgba(0, 0, 0, 0.08);
}

.info-card h3 {
    margin-top: 0;
    color: #222;
    font-size: 20px;
}

.info-card p {
    color: #666;
    font-size: 14px;
    line-height: 1.65;
}

.horizontal-section.game .game-box {
    margin-top: 40px;
}

@media (max-width: 700px) {
    .modal-content {
        width: 88vw;
    }

    .modal-content.expanded {
        width: 100vw;
    }

    .horizontal-section {
        flex-basis: 100vw;
        width: 100vw;
        padding: 70px 30px;
    }
}

/* Panorama-Modus (großes scrollbares Overlay, Design: Figma Desktop - 54)
   Das Spiel läuft jetzt within der Panorama-Komponente — kein separater Layer mehr. */
</style>
