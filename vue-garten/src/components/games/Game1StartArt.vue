<script setup>
// Game 1 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game1/game1-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 400) enthält die Startscreen-Illustration
// als zwei Ebenen: „Antworten“ (die vier handgezeichneten Kacheln mit den
// Wahrscheinlichkeiten 60/22/12/6 %) und „Mauszeiger“ (Cursor in seiner
// Ruheposition unten rechts). Die Datei wird per fetch lazy geladen und
// injiziert, damit sie nicht im JS-Bundle landet.
//
// Größe: Der sichtbare Bildinhalt (Kacheln + Cursor) wird per getBBox
// gemessen und so skaliert, dass er exakt den Container füllt, den die
// Figma-Stage (725×301 Frame-Pixel, image 267) vorgibt. Das Artwork im
// SVG ist 1:1 die Figma-Grafik, nur auf einer größeren Leinwand platziert
// (Kacheln: x 316–889, y 34–335; Cursor: x 960–1040, y 260–334).
//
// Animation: Der Cursor wandert der Reihe nach über die vier Kacheln
// (60 % → 22 % → 12 % → 6 %), als wäge er ab, welches Token er einsetzt –
// er schwebt ruhig von Kachel zu Kachel, ganz ohne Auf/Ab (soll nicht
// nach Klicken aussehen). Bei prefers-reduced-motion bleibt die
// statische Figma-Ruheposition stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game1/game1-startscreen.svg"

const artHost = ref(null)

let svg = null
let tiles = null
let cursor = null
let cancelled = false
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

// Animationsziele in SVG-Benutzerkoordinaten (aus dem Vektor-Export
// gemessen): Cursor-Spitze in der Ruheposition (Ecke oben links des
// Pfeils) und die Kachelzentren, jeweils 12 Einheiten unter der Mitte,
// damit die Prozentzahl frei bleibt.
const TIP_REST = { x: 960.0, y: 259.6 }
const TILES = [
    { x: 455.8, y: 119.3 }, // oben links (60 %)
    { x: 744.8, y: 124.0 }, // oben rechts (22 %)
    { x: 453.9, y: 275.8 }, // unten links (12 %)
    { x: 747.6, y: 271.8 }, // unten rechts (6 %)
]

function sleep(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(() => {
            timers.delete(id)
            resolve()
        }, ms)
        timers.add(id)
    })
}

// Misst die gemeinsame BBox beider Ebenen (Cursor-Transformation dafür
// temporär zurückgesetzt, damit die Ruheposition zählt) und skaliert das
// SVG so, dass der Cluster exakt in den (per CSS vorgegebenen) Container
// passt. Freie Ränder der 1246×400-Leinwand bleiben transparent.
function fitToHost() {
    // Host noch ohne Größe (z. B. display:none im kleinen Overlay oder
    // mitten im Modal-Übergang): überspringen — der ResizeObserver feuert,
    // sobald das Layout steht.
    if (!artHost.value || artHost.value.clientWidth === 0 || artHost.value.clientHeight === 0) return
    cursor.style.transform = ""
    const box1 = tiles.getBBox()
    const box2 = cursor.getBBox()
    const minX = Math.min(box1.x, box2.x)
    const minY = Math.min(box1.y, box2.y)
    const maxX = Math.max(box1.x + box1.width, box2.x + box2.width)
    const maxY = Math.max(box1.y + box1.height, box2.y + box2.height)

    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const viewBoxHeight = svg.viewBox?.baseVal?.height || 400
    const clusterWidth = maxX - minX
    const clusterHeight = maxY - minY
    // Die Stage-Box kommt 1:1 aus Figma (image 267: 725×301 im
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

async function runLoop() {
    await sleep(800) // Ruhe: Cursor in der Figma-Startposition
    if (cancelled) return
    let index = 0
    while (!cancelled) {
        const tile = TILES[index]
        setCursor(tile.x, tile.y, "transform 0.9s ease-in-out")
        await sleep(950) // Fahrt + kurzer Halt über der Kachel
        if (cancelled) return
        await sleep(600) // über der Kachel verweilen – ohne Auf/Ab
        if (cancelled) return
        index = (index + 1) % TILES.length
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Cursor in der Original-Ruheposition aus Figma.
function staticState() {
    if (!cursor) return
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
        tiles = svg?.querySelector("#Antworten")
        cursor = svg?.querySelector("#Mauszeiger")
        if (!svg || !tiles || !cursor) return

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
    if (resizeObserver) resizeObserver.disconnect()
    if (motionQuery && onMotionChange) {
        motionQuery.removeEventListener("change", onMotionChange)
    }
})
</script>

<template>
    <div ref="artHost" class="game1-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game1-art); die Größe des
   SVG-Inhalts wird per JS an den gemessenen Bildinhalt angepasst. */
.game1-start-art {
    overflow: visible;
}

.game1-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
