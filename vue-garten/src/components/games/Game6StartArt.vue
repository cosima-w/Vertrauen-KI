<script setup>
// Game 6 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game6/game6-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 400) enthält die Startscreen-Illustration
// als vier Ebenen: „Felder“ (die beiden Ziel-Kästen), „Bilder“ (die
// 8-Kachel-Reihe), „Bild-bewegen“ (die einzelne Kachel links neben der
// Reihe) und „Mauszeiger“ (Cursor in seiner Ruheposition rechts unter
// der Kachelreihe). Die Datei wird per fetch lazy geladen und injiziert,
// damit sie nicht im JS-Bundle landet.
//
// Größe: Der sichtbare Bildinhalt (Kachelreihe + Kästen + Cursor) wird
// per getBBox gemessen und so skaliert, dass er exakt den Container
// füllt, den die Figma-Stage (1076×376 Frame-Pixel) vorgibt. Das Artwork
// im SVG ist 1:1 die Figma-Grafik, nur auf einer größeren Leinwand
// platziert (PNG-Frame-Abgleich: Union 1078,4×378,1 in SVG-Koordinaten
// vs. 1076×376 im 1920×1080-Frame — Faktor ≈ 1).
//
// Animation (Nutzerwunsch): Der Cursor fährt an die einzelne Kachel,
// „nimmt“ sie und zieht sie in den linken Kasten, legt sie dort ab und
// kehrt in seine Ruheposition zurück. Die Kachel bleibt kurz im Kasten
// liegen, blendet dann zurück an ihren Startplatz, und die Schleife
// beginnt von vorn. Bei prefers-reduced-motion bleibt die statische
// Figma-Ruheposition stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game6/game6-startscreen.svg"

const artHost = ref(null)

let svg = null
let fields = null
let images = null
let tile = null
let cursor = null
let cancelled = false
let cursorPos = { x: 0, y: 0 }
let rafId = 0
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

// Animationsziele in SVG-Benutzerkoordinaten (aus dem Vektor-Export
// gemessen): Cursor-Spitze in der Ruheposition, Mittelpunkt der Kachel
// (Ebene „Bild-bewegen“), Mittelpunkt des linken Kastens (Ebene
// „Felder“) und der Versatz, mit dem die Kachel an der Cursor-Spitze
// „klebt“, während sie gehalten wird.
const TIP_REST = { x: 1107.7, y: 167.6 }
const TILE = { x: 180.2, y: 72.9 }
const BOX = { x: 364.6, y: 319.8 }
const GRAB = { x: 20, y: 24 }
// Ablegepunkt des Cursors: GRAB vor dem Kasten-Zentrum zurück — die
// Kachel hängt GRAB an der Spitze und liegt damit exakt in der
// Kasten-Fläche statt darunter hinausragend.
const DROP = { x: BOX.x - GRAB.x, y: BOX.y - GRAB.y }

function sleep(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(() => {
            timers.delete(id)
            resolve()
        }, ms)
        timers.add(id)
    })
}

// Misst die gemeinsame BBox aller Ebenen (Kachel- und Cursor-Transfor-
// mation dafür temporär zurückgesetzt, damit die Ruheposition zählt)
// und skaliert das SVG so, dass der Cluster exakt in den (per CSS
// vorgegebenen) Container passt. Freie Ränder der 1246×400-Leinwand
// bleiben transparent.
function fitToHost() {
    // Host noch ohne Größe (z. B. display:none im kleinen Overlay oder
    // mitten im Modal-Übergang): überspringen — der ResizeObserver feuert,
    // sobald das Layout steht.
    if (!artHost.value || artHost.value.clientWidth === 0 || artHost.value.clientHeight === 0) return
    cursor.style.transform = ""
    tile.style.transform = ""
    tile.style.opacity = ""
    cursorPos = { ...TIP_REST }
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    for (const el of [fields, images, tile, cursor]) {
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
    // Die Stage-Box kommt 1:1 aus Figma (1076×376 im 1920×1080-Frame)
    // und wird vom Eltern-Layout vorgegeben – hier wird der Bildinhalt
    // nur passgenau und mittig hineingeskaliert.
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
    cursorPos = { x, y }
    cursor.style.transition = transition
    cursor.style.transform = `translate(${x - TIP_REST.x}px, ${y - TIP_REST.y}px)`
}

// Die gehaltene Kachel klebt an der Cursor-Spitze: Ihr Mittelpunkt liegt
// GRAB von der Spitze entfernt. Am Greifpunkt (TILE − GRAB) und am
// Kasten-Zentrum (BOX − GRAB) ergibt das Übernahmen bzw. Ablegen ohne
// sichtbaren Sprung.
function tileFollow() {
    tile.style.transition = "none"
    tile.style.transform = `translate(${cursorPos.x + GRAB.x - TILE.x}px, ${cursorPos.y + GRAB.y - TILE.y}px)`
}

function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Zieht Kachel + Cursor per requestAnimationFrame auf die Zielposition
// (weiches Ein-/Ausfahren).
function dragTo(target, duration) {
    return new Promise((resolve) => {
        const from = { ...cursorPos }
        const start = performance.now()
        function frame(now) {
            if (cancelled) {
                resolve()
                return
            }
            const t = Math.min(1, (now - start) / duration)
            const e = easeInOut(t)
            cursorPos = {
                x: from.x + (target.x - from.x) * e,
                y: from.y + (target.y - from.y) * e,
            }
            cursor.style.transition = "none"
            cursor.style.transform = `translate(${cursorPos.x - TIP_REST.x}px, ${cursorPos.y - TIP_REST.y}px)`
            tileFollow()
            if (t < 1) {
                rafId = requestAnimationFrame(frame)
            } else {
                resolve()
            }
        }
        rafId = requestAnimationFrame(frame)
    })
}

// Kachel nach dem Ablegen zurück zum Start: ausblenden, unsichtbar an
// die Originalposition springen, wieder einblenden (kein sichtbarer
// Sprung, kein Rückwärts-Ziehen).
async function resetTile() {
    tile.style.transition = "opacity 0.35s ease"
    tile.style.opacity = "0"
    await sleep(400)
    if (cancelled) return
    tile.style.transition = "none"
    tile.style.transform = ""
    tile.getBoundingClientRect() // Reflow, damit das Einblenden greift
    tile.style.transition = "opacity 0.35s ease"
    tile.style.opacity = "1"
    await sleep(400)
    if (cancelled) return
    tile.style.transition = ""
}

async function runLoop() {
    await sleep(800) // Ruhe: Cursor in der Figma-Startposition
    while (!cancelled) {
        setCursor(TILE.x - GRAB.x, TILE.y - GRAB.y, "transform 0.9s ease-in-out") // an die Kachel fahren
        await sleep(950)
        if (cancelled) return
        await sleep(300) // greifen
        if (cancelled) return
        tileFollow() // Kachel heben: sie klebt ab jetzt an der Spitze
        if (cancelled) return
        await dragTo(DROP, 1300) // in den linken Kasten ziehen
        if (cancelled) return
        await sleep(600) // ablegen: Kachel bleibt im Kasten liegen
        if (cancelled) return
        setCursor(TIP_REST.x, TIP_REST.y, "transform 0.9s ease-in-out") // loslassen, zurücklehnen
        await sleep(950)
        if (cancelled) return
        await resetTile() // Kachel sanft zurück an den Startplatz
        if (cancelled) return
        await sleep(600)
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// alles in der Original-Ruheposition aus Figma.
function staticState() {
    cursorPos = { ...TIP_REST }
    if (!cursor || !tile) return
    tile.style.transition = "none"
    tile.style.transform = ""
    tile.style.opacity = ""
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
        fields = svg?.querySelector("#Felder")
        images = svg?.querySelector("#Bilder")
        tile = svg?.querySelector("#Bild-bewegen")
        cursor = svg?.querySelector("#Mauszeiger")
        if (!svg || !fields || !images || !tile || !cursor) return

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
    <div ref="artHost" class="game6-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game6-art); die Größe des
   SVG-Inhalts wird per JS an den gemessenen Bildinhalt angepasst. */
.game6-start-art {
    overflow: visible;
}

.game6-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
