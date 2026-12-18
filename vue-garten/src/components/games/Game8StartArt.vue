<script setup>
// Game 8 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game8/game8-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 400) enthält die Startscreen-Illustration
// als zwei Ebenen: „Scheibe“ (die handgezeichnete Zielscheibe) und
// „Pfeil“ (darunter, Spitze nach oben). Die Datei wird per fetch lazy
// geladen und injiziert, damit sie nicht im JS-Bundle landet.
//
// Größe: fitToHost misst die gemeinsame BBox des Poster-Sets (Scheibe +
// Pfeil in Ruheposition) und skaliert sie exakt in die Figma-Stage
// (276×448 Frame-Pixel) — der Cluster füllt die Stage 1:1 wie im
// Frame-PNG.
// WICHTIG: getBBox() liefert DOMRect-Objekte; deren width/height sind
// Prototype-Getter und gehen bei einem {…spread} verloren. Alle Boxen
// werden deshalb sofort als Plain-Objects kopiert — sonst landet NaN in
// der Skalierung, der Style wird verworfen und die Illustration rendert
// nur ~47 % groß (der „zu klein“-Bug aus Game 7).
//
// Animation (Nutzerwunsch: „wie im Game“): Der Pfeil startet unter der
// Zielscheibe (Ruhezustand wie im Figma-Frame), fliegt dann mit
// konstantem Tempo genau so lange wie im Spiel (flightMs, linear) nach
// oben, bis seine Spitze im Scheiben-Mittelpunkt sitzt, und steckt dort.
// Beim Aufprall wackelt die Scheibe kurz; danach blendet der Pfeil
// aus, springt unsichtbar zurück und der nächste „Schuss“ beginnt. Bei
// prefers-reduced-motion bleibt der statische Figma-Ruhezustand stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game8/game8-startscreen.svg"

const artHost = ref(null)

let svg = null
let scheibe = null
let pfeil = null
let cancelled = false
let flight = { x: 0, y: 0 }
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

// Flugdauer und -tempo wie im Spiel (game8Data.flightMs): linear, 850 ms.
const FLIGHT_MS = 850

// Pausen des Loops (Bildschirm-Zeiten, nicht an den SVG-Maßstab
// gekoppelt): Ruhe wie im Frame → Flug → steckend halten → Reset.
const REST_MS = 1100
const STUCK_MS = 1600
const FADE_MS = 260

function sleep(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(() => {
            timers.delete(id)
            resolve()
        }, ms)
        timers.add(id)
    })
}

// Flugweg: Die Pfeilspitze (liegt oben an der Pfeil-BBox) wird auf den
// Scheiben-Mittelpunkt gerechnet — „Treffe die Mitte“ wörtlich genommen.
// Rein in Benutzer-Koordinaten, wirkt daher bei jeder Panelbreite und
// jedem zoom identisch.
function computeFlight() {
    const targetBox = scheibe.getBBox()
    const arrowBox = pfeil.getBBox()
    const tip = {
        x: arrowBox.x + arrowBox.width / 2,
        y: arrowBox.y, // Spitze zeigt nach oben
    }
    const center = {
        x: targetBox.x + targetBox.width / 2,
        y: targetBox.y + targetBox.height / 2,
    }
    flight = {
        x: center.x - tip.x,
        y: center.y - tip.y,
    }
}

// Misst die gemeinsame BBox des Poster-Sets (Scheibe + Pfeil in
// Ruheposition) und skaliert das SVG so, dass der Cluster exakt in den
// (per CSS vorgegebenen) Container passt. Setzt vorher alle Animations-
// Transformen zurück, damit vom Ruhezustand aus gemessen wird.
function fitToHost() {
    // Host noch ohne Größe (z. B. display:none im kleinen Overlay oder
    // mitten im Modal-Übergang): überspringen — der ResizeObserver feuert,
    // sobald das Layout steht.
    if (!artHost.value || artHost.value.clientWidth === 0 || artHost.value.clientHeight === 0) return
    scheibe.style.transform = "none"
    pfeil.style.transition = "none"
    pfeil.style.transform = "none"
    pfeil.style.opacity = "1"

    const boxes = []
    for (const layer of [scheibe, pfeil]) {
        const box = layer.getBBox()
        // DOMRect → Plain-Object: Der Spread auf einem DOMRect würde
        // width/height (Prototype-Getter) verlieren und NaN produzieren.
        boxes.push({
            x: box.x,
            y: box.y,
            width: box.width,
            height: box.height,
        })
    }
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    for (const box of boxes) {
        minX = Math.min(minX, box.x)
        minY = Math.min(minY, box.y)
        maxX = Math.max(maxX, box.x + box.width)
        maxY = Math.max(maxY, box.y + box.height)
    }

    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const viewBoxHeight = svg.viewBox?.baseVal?.height || 400
    const clusterWidth = maxX - minX
    const clusterHeight = maxY - minY
    // Die Stage-Box kommt 1:1 aus Figma (276×448 im 1920×1080-Frame) und
    // wird vom Eltern-Layout vorgegeben – hier wird der Bildinhalt nur
    // passgenau und mittig hineingeskaliert.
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

// Flug wie im Spiel: konstantes Tempo (linear) über flightMs.
function flyArrow() {
    pfeil.style.transition = `transform ${FLIGHT_MS}ms linear`
    pfeil.style.transform = `translate(${flight.x}px, ${flight.y}px)`
}

// Aufprall: Die Scheibe pulst kurz um ihren eigenen Mittelpunkt
// (transform-box: fill-box, damit scale nicht am viewBox-Ursprung
// hängt). Web-Animations-API, ohne fill — der Puls läuft einmal und
// räumt sich selbst weg.
function wobbleTarget() {
    scheibe.style.transformBox = "fill-box"
    scheibe.style.transformOrigin = "center"
    if (typeof scheibe.animate !== "function") return
    scheibe.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.045)" },
            { transform: "scale(1)" },
        ],
        { duration: 260, easing: "ease-out" },
    )
}

async function runLoop() {
    await sleep(REST_MS) // Ruhe wie im Frame: Pfeil unter der Scheibe
    while (!cancelled) {
        flyArrow() // Schuss: Pfeil fliegt in die Mitte
        await sleep(FLIGHT_MS)
        if (cancelled) return
        wobbleTarget() // Treffer: Scheibe wackelt kurz
        await sleep(STUCK_MS) // Pfeil steckt in der Mitte
        if (cancelled) return
        // Reset für den nächsten „Schuss“: ausblenden am Ziel, unsichtbar
        // zur Ruheposition zurückspringen, dort wieder einblenden.
        pfeil.style.transition = `opacity ${FADE_MS}ms ease`
        pfeil.style.opacity = "0"
        await sleep(FADE_MS)
        if (cancelled) return
        pfeil.style.transition = "none"
        pfeil.style.transform = "translate(0px, 0px)"
        void pfeil.getBoundingClientRect() // Reflow: Sprung committen
        pfeil.style.transition = `opacity ${FADE_MS}ms ease`
        pfeil.style.opacity = "1"
        await sleep(REST_MS)
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Poster-Zustand aus Figma – Pfeil in Ruheposition unter der Scheibe.
function staticState() {
    pfeil.style.transition = "none"
    pfeil.style.transform = "translate(0px, 0px)"
    pfeil.style.opacity = "1"
    scheibe.style.transform = "none"
}

// Das Spiel mounted bereits im kleinen Modal — dort ist .horizontal-view
// noch display:none, und getBBox()/getBoundingClientRect() liefern
// Nullen. Einmal gemessene Flugwege/Ruhepositionen wären dauerhaft falsch
// (der ResizeObserver rettet nur den Fit). Diese Helfer wartet, bis der
// Host erstmals Größe hat — beim Expandieren der Großen Ansicht.
function untilHostVisible() {
    return new Promise((resolve) => {
        const el = artHost.value
        if (el && el.clientWidth > 0 && el.clientHeight > 0) {
            resolve()
            return
        }
        const observer = new ResizeObserver(() => {
            if (el.clientWidth > 0 && el.clientHeight > 0) {
                observer.disconnect()
                resolve()
            }
        })
        observer.observe(el)
    })
}

onMounted(async () => {
    try {
        const response = await fetch(SVG_URL)
        if (!response.ok) return
        const markup = await response.text()
        if (cancelled || !artHost.value) return
        artHost.value.innerHTML = markup
        svg = artHost.value.querySelector("svg")
        scheibe = svg?.querySelector("#Scheibe")
        pfeil = svg?.querySelector("#Pfeil")
        if (!svg || !scheibe || !pfeil) return

        await untilHostVisible()
        if (cancelled || !artHost.value) return

        computeFlight()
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
    <div ref="artHost" class="game8-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game8-art); die Größe des
   SVG-Inhalts wird per JS an den gemessenen Bildinhalt angepasst. */
.game8-start-art {
    overflow: visible;
}

.game8-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
