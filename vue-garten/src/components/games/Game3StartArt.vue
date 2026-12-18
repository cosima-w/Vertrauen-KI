<script setup>
// Game 3 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game3/game3-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 400) enthält die Startscreen-Illustration
// als vier Ebenen: „Slider-Fuellung“ (gelbe Balkenfüllung), „Slider-outline“
// (blaue Kontur samt Schriftzug „Berufserfahrung“), „slider-kreis“ (der
// Regler-Knopf) und „Mauszeiger“ (Cursor in seiner Ruheposition unten
// rechts). Die Datei wird per fetch lazy geladen und injiziert, damit sie
// nicht im JS-Bundle landet.
//
// Größe: Der sichtbare Bildinhalt (Schriftzug + Balken + Cursor) wird per
// getBBox gemessen und so skaliert, dass er exakt den Container füllt, den
// die Figma-Stage (498×269 Frame-Pixel, image 268) vorgibt. Das Artwork im
// SVG ist 1:1 die Figma-Grafik, nur auf einer größeren Leinwand platziert
// (Balken: x 374–871, y 167–218; Cursor: x 763–844, y 275–350).
//
// Animation: Der Cursor fährt an den Regler-Knopf, „greift“ ihn und zieht
// ihn nach rechts – die Balkenfüllung wächst von ihrem linken Ende aus
// mit (mehr Berufserfahrung) –, hält kurz und schiebt ihn wieder zurück.
// Danach kehrt der Cursor in seine Ruheposition zurück und die Schleife
// beginnt von vorn. Bei prefers-reduced-motion bleibt die statische
// Figma-Ruheposition stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game3/game3-startscreen.svg"

const artHost = ref(null)

let svg = null
let fill = null
let outline = null
let knob = null
let cursor = null
let cancelled = false
let currentDx = 0
let rafId = 0
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

// Animationsziele in SVG-Benutzerkoordinaten (aus dem Vektor-Export
// gemessen): Cursor-Spitze in der Ruheposition (Ecke oben links des
// Pfeils), Mittelpunkt des Regler-Kreises sowie linke Kante und Breite
// der Balkenfüllung (Skalierungs-Anker).
const TIP_REST = { x: 763.3, y: 274.9 }
const KNOB = { x: 596.9, y: 195.0 }
const FILL_ANCHOR = 381.4
const FILL_WIDTH = 197.3
const DRAG_DX = 175 // Zugstrecke nach rechts (Benutzerkoordinaten)

function sleep(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(() => {
            timers.delete(id)
            resolve()
        }, ms)
        timers.add(id)
    })
}

// Misst die gemeinsame BBox aller Ebenen (Cursor-Transformation dafür
// temporär zurückgesetzt, damit die Ruheposition zählt) und skaliert das
// SVG so, dass der Cluster exakt in den (per CSS vorgegebenen) Container
// passt. Freie Ränder der 1246×400-Leinwand bleiben transparent.
function fitToHost() {
    // Host noch ohne Größe (z. B. display:none im kleinen Overlay oder
    // mitten im Modal-Übergang): überspringen — der ResizeObserver feuert,
    // sobald das Layout steht.
    if (!artHost.value || artHost.value.clientWidth === 0 || artHost.value.clientHeight === 0) return
    cursor.style.transform = ""
    knob.removeAttribute("transform")
    fill.removeAttribute("transform")
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    for (const el of [fill, outline, knob, cursor]) {
        const box = el.getBBox()
        minX = Math.min(minX, box.x)
        minY = Math.min(minY, box.y)
        maxX = Math.max(maxX, box.x + box.width)
        maxY = Math.max(maxY, box.y + box.height)
    }

    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const viewBoxHeight = svg.viewBox?.baseVal?.height || 400
    const clusterWidth = maxX - minX
    const clusterHeight = maxY - minY
    // Die Stage-Box kommt 1:1 aus Figma (image 268: 498×269 im
    // 1920×1080-Frame) und wird vom Eltern-Layout vorgegeben – hier wird
    // der Bildinhalt nur passgenau und mittig hineingeskaliert.
    const hostWidth = artHost.value?.clientWidth || 1
    const hostHeight = artHost.value?.clientHeight || 1
    const scale = Math.min(hostWidth / clusterWidth, hostHeight / clusterHeight)
    const offsetX = (hostWidth - clusterWidth * scale) / 2
    const offsetY = (hostHeight - clusterHeight * scale) / 2

    svg.style.position = "absolute"
    svg.style.width = viewBoxWidth * scale + "px"
    svg.style.height = viewBoxHeight * scale + "px"
    svg.style.left = offsetX - minX * scale + "px"
    svg.style.top = offsetY - minY * scale + "px"
}

function setCursor(x, y, transition) {
    cursor.style.transition = transition
    cursor.style.transform = `translate(${x - TIP_REST.x}px, ${y - TIP_REST.y}px)`
}

// Ein Zustand des Zugs: Knopf verschiebt sich, die Füllung wächst von
// ihrem linken Ankerpunkt mit, der Cursor bleibt am Knopf „kleben“.
function applyDrag(dx) {
    knob.setAttribute("transform", `translate(${dx}, 0)`)
    const s = 1 + dx / FILL_WIDTH
    fill.setAttribute("transform", `matrix(${s}, 0, 0, 1, ${FILL_ANCHOR * (1 - s)}, 0)`)
    cursor.style.transition = "none"
    cursor.style.transform = `translate(${KNOB.x - TIP_REST.x + dx}px, ${KNOB.y - TIP_REST.y}px)`
}

function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Zieht den Knopf per requestAnimationFrame auf die Zielposition (weiches
// Ein-/Ausfahren), aktuell ausgedrückt als Verschiebung dx.
function drag(toDx, duration) {
    return new Promise((resolve) => {
        const fromDx = currentDx
        const start = performance.now()
        function frame(now) {
            if (cancelled) {
                resolve()
                return
            }
            const t = Math.min(1, (now - start) / duration)
            currentDx = fromDx + (toDx - fromDx) * easeInOut(t)
            applyDrag(currentDx)
            if (t < 1) {
                rafId = requestAnimationFrame(frame)
            } else {
                resolve()
            }
        }
        rafId = requestAnimationFrame(frame)
    })
}

async function runLoop() {
    await sleep(800) // Ruhe: Cursor in der Figma-Startposition
    while (!cancelled) {
        setCursor(KNOB.x, KNOB.y, "transform 0.9s ease-in-out") // an den Knopf fahren
        await sleep(950)
        if (cancelled) return
        await sleep(350) // greifen
        if (cancelled) return
        await drag(DRAG_DX, 1800) // nach rechts ziehen, Füllung wächst mit
        if (cancelled) return
        await sleep(700) // halten
        if (cancelled) return
        await drag(0, 1400) // zurück schieben
        if (cancelled) return
        await sleep(300) // loslassen
        if (cancelled) return
        setCursor(TIP_REST.x, TIP_REST.y, "transform 0.9s ease-in-out") // zurücklehnen
        await sleep(950)
        if (cancelled) return
        await sleep(600)
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// alles in der Original-Ruheposition aus Figma.
function staticState() {
    currentDx = 0
    if (!cursor || !knob || !fill) return
    knob.removeAttribute("transform")
    fill.removeAttribute("transform")
    cursor.style.transition = "none"
    cursor.style.transform = ""
}

onMounted(async () => {
    try {
        const response = await fetch(SVG_URL)
        if (!response.ok) return
        const markup = await response.text()
        if (cancelled || !artHost.value) return
        artHost.value.innerHTML = markup
        svg = artHost.value.querySelector("svg")
        fill = svg?.querySelector("#Slider-Fuellung")
        outline = svg?.querySelector("#Slider-outline")
        knob = svg?.querySelector("#slider-kreis")
        cursor = svg?.querySelector("#Mauszeiger")
        if (!svg || !fill || !outline || !knob || !cursor) return

        fitToHost()
        // ResizeObserver statt window-resize: Der Host ist in cqh-Einheiten
        // skaliert und ändert seine Größe noch während der Modal-Übergangs-
        // animation („zu klein/verschoben“ beim frischen Reload) — der
        // Observer justiert nach, bis das Layout steht.
        resizeObserver = new ResizeObserver(() => fitToHost())
        resizeObserver.observe(artHost.value)

        motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
        if (motionQuery.matches) return // statische Figma-Position bleibt stehen

        onMotionChange = () => {
            cancelled = true
            for (const id of timers) clearTimeout(id)
            timers.clear()
            cancelAnimationFrame(rafId)
            staticState()
        }
        motionQuery.addEventListener("change", onMotionChange)

        runLoop()
    } catch {
        // SVG nicht ladbar: Startscreen bleibt ohne Animation funktionsfähig.
    }
})

onBeforeUnmount(() => {
    cancelled = true
    for (const id of timers) clearTimeout(id)
    timers.clear()
    cancelAnimationFrame(rafId)
    if (resizeObserver) resizeObserver.disconnect()
    if (motionQuery && onMotionChange) {
        motionQuery.removeEventListener("change", onMotionChange)
    }
})
</script>

<template>
    <div ref="artHost" class="game3-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game3-art); die Größe des
   SVG-Inhalts wird per JS an den gemessenen Bildinhalt angepasst. */
.game3-start-art {
    overflow: visible;
}

.game3-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
