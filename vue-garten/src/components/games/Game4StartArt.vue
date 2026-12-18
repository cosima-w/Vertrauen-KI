<script setup>
// Game 4 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game4/game4-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 400) enthält die Startscreen-Illustration
// als zwei Ebenen: „Textfelder" (die beiden handgezeichneten Prompt-Felder)
// und „Mauszeiger" (Cursor in seiner Ruheposition unterhalb der Felder).
// Die Datei wird per fetch lazy geladen und injiziert, damit sie nicht im
// JS-Bundle landet.
//
// Größe: Der sichtbare Bildinhalt (Felder + Cursor) wird per getBBox
// gemessen und so skaliert, dass er exakt den Container füllt, den die
// Figma-Stage (1229×265 Frame-Pixel, image 266) vorgibt. Das Artwork im
// SVG ist 1:1 die Figma-Grafik, nur auf einer größeren Leinwand platziert
// (Felder: x 9–1236, y 90–184; Cursor: x 602–683, y 279–353).
//
// Animation: Der Cursor schwebt abwechselnd über Feld A und Feld B
// (Spitze zeigt knapp unter die Feldmitte) und wipebt dabei sanft auf und
// ab – er „wählt" zwischen den beiden vorgegebenen Fragestellungen. Bei
// prefers-reduced-motion bleibt die statische Figma-Ruheposition stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game4/game4-startscreen.svg"

const artHost = ref(null)

let svg = null
let cursor = null
let fields = null
let cancelled = false
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

// Animationsziele in SVG-Benutzerkoordinaten (aus dem Vektor-Export
// gemessen): Cursor-Spitze in der Ruheposition (Ecke oben links des
// Pfeils) und die Feldmittelpunkte, jeweils knapp unterhalb der Mitte.
const TIP_REST = { x: 602.3, y: 278.8 }
const FIELD_A = { x: 292.1, y: 152.3 }
const FIELD_B = { x: 953.4, y: 152.3 }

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
    const box1 = fields.getBBox()
    const box2 = cursor.getBBox()
    const minX = Math.min(box1.x, box2.x)
    const minY = Math.min(box1.y, box2.y)
    const maxX = Math.max(box1.x + box1.width, box2.x + box2.width)
    const maxY = Math.max(box1.y + box1.height, box2.y + box2.height)

    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const viewBoxHeight = svg.viewBox?.baseVal?.height || 400
    const clusterWidth = maxX - minX
    const clusterHeight = maxY - minY
    // Die Stage-Box kommt 1:1 aus Figma (image 266: 1229×265 im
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

// Sanftes Schweben über einem Feld: genau eine Sinus-Welle (bis 4 Einheiten
// auf und ab), endet wieder auf der Ausgangshöhe – der Wechsel zur nächsten
// Fahrt beginnt ohne Sprung.
async function hover(x, y, duration) {
    const amplitude = 4
    const period = 1500
    const steps = Math.max(1, Math.round(duration / 75)) // 75-ms-Raster
    const baseX = x - TIP_REST.x
    const baseY = y - TIP_REST.y
    cursor.style.transition = "none"
    for (let i = 0; i < steps; i++) {
        if (cancelled) return
        const dy = amplitude * Math.sin((2 * Math.PI * (i * 75)) / period)
        cursor.style.transform = `translate(${baseX}px, ${baseY + dy}px)`
        await sleep(75)
    }
}

async function runLoop() {
    await sleep(800) // Ruhe: Cursor in der Figma-Startposition
    if (cancelled) return
    let target = FIELD_A
    while (!cancelled) {
        setCursor(target.x, target.y, "transform 0.9s ease-in-out")
        await sleep(950)
        if (cancelled) return
        await hover(target.x, target.y, 1500) // über dem Feld schweben
        if (cancelled) return
        target = target === FIELD_A ? FIELD_B : FIELD_A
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
        fields = svg?.querySelector("#Textfelder")
        cursor = svg?.querySelector("#Mauszeiger")
        if (!svg || !fields || !cursor) return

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
    <div ref="artHost" class="game4-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game4-art); die Größe des
   SVG-Inhalts wird per JS an den gemessenen Bildinhalt angepasst. */
.game4-start-art {
    overflow: visible;
}

.game4-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
