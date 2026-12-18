<script setup>
// Game 7 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game7/game7-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 768) enthält die Startscreen-Illustration
// als sieben Ebenen: „Scheune“ (Blaue Kontur), „Schaf“ (davor), „Button“
// (die gelbe „Hintergrund ändern“-Pill), „Mauszeiger“ (Cursor),
// „klick“ (der gedrückte Cursor-Zustand, ausgeblendet) sowie „Wiese“ und
// „Schnee“ (Hintergründe für den Klick-Wechsel, ausgeblendet). Die Datei
// wird per fetch lazy geladen und injiziert, damit sie nicht im
// JS-Bundle landet.
//
// Größe: fitToHost misst das Poster-Set (Scheune, Schaf, Button, Cursor
// in Ruheposition) und skaliert es exakt in die Figma-Stage (343×359
// Frame-Pixel) — der Cluster füllt die Stage 1:1 wie im Frame-PNG.
// WICHTIG: getBBox() liefert DOMRect-Objekte; deren width/height sind
// Prototype-Getter und gehen bei einem {…spread} verloren. Alle Boxen
// werden deshalb sofort als Plain-Objects kopiert — sonst landet NaN in
// der Skalierung, der Style wird verworfen und die Illustration rendert
// nur ~47 % groß (der „zu klein“-Bug aus dem ersten Wurf).
//
// Animation (Nutzerwunsch, wie Game 2): Der Cursor steht wie im
// Figma-Frame rechts neben dem Button, fährt auf den Button und klickt
// ihn dort — beim Klicken dippt er ein paar Pixel nach unten
// (Hoch/Runter), die „klick“-Ebene wird mitbewegt und eingeblendet.
// Pro Klick wechselt der Hintergrund hinter dem Schaf: Scheune →
// Wiese → Schnee → Scheune → … Die Scheune ist dabei wie Wiese und
// Schnee ein Hintergrund und wird mit ausge- und eingeblendet. Bei
// prefers-reduced-motion bleibt der statische Figma-Ruhezustand stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game7/game7-startscreen.svg"

const artHost = ref(null)

let svg = null
let scheune = null
let schaf = null
let button = null
let cursor = null
let clickLayer = null
let wiese = null
let schnee = null
let cancelled = false
let restShift = { x: 0, y: 0 }
let cursorTravel = { x: 0, y: 0 }
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

// Ruheposition des Cursors relativ zur Button-BBox (aus dem Frame-PNG
// gemessen: Cursor-Spitze ≈ Button-Zentrum + 0,74 × Button-Breite nach
// rechts und + 0,25 × Button-Höhe nach unten — die Spitze zeigt Richtung
// Button- Kante, der Pfeil bleibt aber daneben stehen). Skalierungs-
// unabhängig, weil beide Größen aus derselben BBox kommen.
const REST_DX_RATIO = 0.74
const REST_DY_RATIO = 0.248

// Klick-Dip in Bildschirm-Pixeln (wird über den SVG-Skalierungsfaktor in
// Benutzer-Koordinaten zurückgerechnet und wirkt daher bei jeder
// Panelbreite und jedem zoom gleich).
const DIP_PX = 4

// Hintergrund-Zyklus pro Klick: 0 = Scheune (Poster-Zustand aus dem
// Frame), 1 = Wiese, 2 = Schnee. Die Scheune ist wie Wiese und Schnee
// ein Hintergrund und wird mit ein-/ausgeblendet.
const BG_STEPS = 3

function sleep(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(() => {
            timers.delete(id)
            resolve()
        }, ms)
        timers.add(id)
    })
}

// SVG-Ebenen sind über class "st5" (display:none) ausgeblendet –
// der Inline-Style überschreibt die Klasse zuverlässig.
function show(layer, visible) {
    layer.style.display = visible ? "inline" : "none"
}

// Ruhe-Versatz für Cursor + „klick“-Ebene: Die Spitze (liegt im SVG
// links oben am Pfeil) wird auf die Figma-Position rechts neben dem
// Button gerechnet.
function computeRestShift() {
    const box = button.getBBox()
    const cursorBox = cursor.getBBox()
    const tip = {
        x: cursorBox.x + cursorBox.width * 0.1,
        y: cursorBox.y + cursorBox.height * 0.08,
    }
    const target = {
        x: box.x + box.width / 2 + box.width * REST_DX_RATIO,
        y: box.y + box.height / 2 + box.height * REST_DY_RATIO,
    }
    restShift = { x: target.x - tip.x, y: target.y - tip.y }
}

function applyRestShift(transition) {
    for (const layer of [cursor, clickLayer]) {
        layer.style.transition = transition || "none"
        layer.style.transform = `translate(${restShift.x}px, ${restShift.y}px)`
    }
}

// Misst die gemeinsame BBox des Poster-Sets (Scheune, Schaf, Button,
// Cursor + „klick“ in Ruheposition) und skaliert das SVG so, dass der
// Cluster exakt in den (per CSS vorgegebenen) Container passt. Die
// Hintergründe Wiese/Schnee zählen bewusst nicht mit — sie erscheinen
// erst beim Klicken und überstehen die Stage symmetrisch.
function fitToHost() {
    // Host noch ohne Größe (z. B. display:none im kleinen Overlay oder
    // mitten im Modal-Übergang): überspringen — der ResizeObserver feuert,
    // sobald das Layout steht.
    if (!artHost.value || artHost.value.clientWidth === 0 || artHost.value.clientHeight === 0) return
    clickLayer.style.display = "inline"
    const boxes = []
    for (const layer of [scheune, schaf, button, cursor, clickLayer]) {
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
    clickLayer.style.display = "none"
    // Cursor + „klick“ sitzen in Ruheposition rechts neben dem Button —
    // ihre BBox wird um den Ruhe-Versatz verschoben.
    for (const index of [3, 4]) {
        boxes[index] = {
            ...boxes[index],
            x: boxes[index].x + restShift.x,
            y: boxes[index].y + restShift.y,
        }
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
    const viewBoxHeight = svg.viewBox?.baseVal?.height || 768
    const clusterWidth = maxX - minX
    const clusterHeight = maxY - minY
    // Die Stage-Box kommt 1:1 aus Figma (343×359 im 1920×1080-Frame) und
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

// „Klick-Dip“ (Hoch/Runter): Der Cursor steht auf dem Button und taucht
// beim Drücken ein paar Bildschirm-Pixel nach unten ab, beim Loslassen
// wieder zurück – der Button selbst bleibt unverändert.
function dipCursor(down) {
    const svgRect = svg.getBoundingClientRect()
    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const scale = svgRect.width / viewBoxWidth
    if (!scale) return
    const dy = (down ? DIP_PX : 0) / scale
    for (const layer of [cursor, clickLayer]) {
        layer.style.transition = "transform 140ms ease-out"
        layer.style.transform = `translate(${cursorTravel.x}px, ${cursorTravel.y + dy}px)`
    }
}

// Cursor (Normal- UND „klick“-Ebene gehören zu einer Illustration und
// wandern gemeinsam) von der Ruheposition rechts neben dem Button auf
// die Button-Mitte fahren. Der Weg wird rein in Benutzer-Koordinaten
// gerechnet (Spitze → Button-Zentrum) und wirkt dadurch bei jeder
// Panelbreite und jedem zoom identisch.
function moveCursorToButton() {
    const box = button.getBBox()
    const cursorBox = cursor.getBBox()
    // Spitze des Cursors sitzt links oben am Pfeil
    const tipRest = {
        x: cursorBox.x + cursorBox.width * 0.1,
        y: cursorBox.y + cursorBox.height * 0.08,
    }
    const target = {
        x: box.x + box.width * 0.5,
        y: box.y + box.height * 0.55,
    }
    cursorTravel = {
        x: target.x - tipRest.x,
        y: target.y - tipRest.y,
    }
    for (const layer of [cursor, clickLayer]) {
        layer.style.transition = "transform 0.9s ease-in-out"
        layer.style.transform = `translate(${cursorTravel.x}px, ${cursorTravel.y}px)`
    }
}

// Hintergrundwechsel hinter dem Schaf: Die drei Hintergründe liegen
// alle übereinander und werden nur über opacity ein-/ausgeblendet
// (weicher Überblend); „Scheune“ entspricht dem Poster-Zustand.
function applyBackground(step) {
    scheune.style.opacity = step === 0 ? "1" : "0"
    wiese.style.opacity = step === 1 ? "1" : "0"
    schnee.style.opacity = step === 2 ? "1" : "0"
}

async function runLoop() {
    let step = 0 // Start: Scheune (Poster-Zustand aus dem Frame)
    await sleep(900) // Ruhe: Cursor neben dem Button wie im Frame
    if (cancelled) return
    moveCursorToButton() // Anfahrt: Cursor fährt auf den Button
    await sleep(950)
    while (!cancelled) {
        // Klick: die „klick“-Ebene wird eingeblendet und dippt mit,
        // der Hintergrund wechselt hinter dem Schaf.
        show(clickLayer, true)
        dipCursor(true)
        step = (step + 1) % BG_STEPS
        applyBackground(step)
        await sleep(550)
        if (cancelled) return
        show(clickLayer, false)
        dipCursor(false) // Cursor kommt wieder hoch
        await sleep(1750) // neuen Hintergrund halten
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Poster-Zustand aus Figma – Scheune sichtbar, Cursor rechts neben dem
// Button, „klick“-Ebene aus.
function staticState() {
    for (const layer of [scheune, wiese, schnee]) {
        layer.style.transition = "none"
    }
    applyBackground(0)
    show(clickLayer, false)
    applyRestShift("none")
}

// Das Spiel mounted bereits im kleinen Modal — dort ist .horizontal-view
// noch display:none, und getBBox() liefert Nullen. Der Ruhe-Versatz wäre
// dauerhaft {0,0} (der ResizeObserver rettet nur den Fit). Diese Helfer
// wartet, bis der Host erstmals Größe hat — beim Expandieren der Großen
// Ansicht.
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
        scheune = svg?.querySelector("#Scheune")
        schaf = svg?.querySelector("#Schaf")
        button = svg?.querySelector("#Button")
        cursor = svg?.querySelector("#Mauszeiger")
        clickLayer = svg?.querySelector("#klick")
        wiese = svg?.querySelector("#Wiese")
        schnee = svg?.querySelector("#Schnee")
        if (
            !svg || !scheune || !schaf || !button || !cursor
            || !clickLayer || !wiese || !schnee
        ) return

        // Stapelung: „klick“ liegt über dem normalen Cursor (SVG stapelt
        // nach Dokumentreihenfolge, nicht per z-Index). Wiese/Schnee
        // liegen bereits hinter allen anderen Ebenen.
        svg.appendChild(cursor)
        svg.appendChild(clickLayer)

        await untilHostVisible()
        if (cancelled || !artHost.value) return

        computeRestShift()
        applyRestShift("none")

        // Alle drei Hintergründe: eingeschaltet, aber transparent —
        // gesteuert wird nur über opacity (weicher Wechsel beim Klicken).
        for (const layer of [scheune, wiese, schnee]) {
            layer.style.display = "inline"
            layer.style.transition = "opacity 0.35s ease"
        }
        applyBackground(0)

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
    <div ref="artHost" class="game7-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game7-art); die Größe des
   SVG-Inhalts wird per JS an den gemessenen Bildinhalt angepasst. */
.game7-start-art {
    overflow: visible;
}

.game7-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
