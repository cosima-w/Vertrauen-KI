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
// Größe: Anders als bei Game 1–6 liegt der Cursor im SVG-Export unter
// dem Button, im Figma-Frame aber rechts daneben — die übrigen Ebenen
// (Scheune/Schaf/Button) sind relativ zueinander identisch (PNG-Abgleich:
// Frame-Illustration 343×359 bei top 224, Mittelpunkt 49,5 Frame-px
// rechts der Mitte). Der Cursor und die „klick“-Ebene werden deshalb
// per Ruhe-Versatz auf die Figma-Position gebracht; fitToHost misst nur
// das Poster-Set — die Hintergründe erscheinen erst beim Klick und
// überstehen die Stage symmetrisch (overflow bleibt sichtbar).
//
// Animation (Nutzerwunsch, wie Game 2): Der Cursor erscheint rechts
// neben dem Button, fährt auf den Button und klickt ihn — beim Klicken
// taucht er ein paar Pixel nach unten (Hoch/Runter), die „klick“-Ebene
// wird mitbewegt und eingeblendet. Pro Klick wechselt der Hintergrund
// hinter der Scheune: nichts → Wiese → Schnee → nichts → … Bei
// prefers-reduced-motion bleibt der statische Figma-Ruhezustand stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = "/images/game7/game7-startscreen.svg"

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
let cursorTravelX = 0
let cursorTravelY = 0
let rafId = 0
const timers = new Set()
let motionQuery = null
let onMotionChange = null

// Ruheposition des Cursors relativ zur Button-BBox (aus dem Figma-Frame
// gemessen: Cursor-Spitze ≈ Button-Zentrum + 0,76 × Button-Breite nach
// rechts und + 0,19 × Button-Höhe nach unten). Skalierungsunabhängig,
// weil beide Größen aus derselben BBox kommen.
const REST_DX_RATIO = 0.7586
const REST_DY_RATIO = 0.1935

// Hintergrund-Zyklus pro Klick: 0 = Wiese, 1 = Schnee, 2 = nichts
// (Startzustand des Posters). Danach wieder von vorn.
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
// Hintergründe (Wiese/Schnee) zählen bewusst nicht mit — sie erscheinen
// erst beim Klicken. Freie Ränder der 1246×768-Leinwand bleiben
// transparent.
function fitToHost() {
    clickLayer.style.display = "inline"
    const boxes = []
    for (const layer of [scheune, schaf, button, cursor, clickLayer]) {
        const box = layer.getBBox()
        boxes.push(box)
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

// Cursor (Normal- UND „klick“-Ebene gehören zu einer Illustration und
// wandern gemeinsam) von der Ruheposition auf die Button-Mitte fahren.
// Der Weg wird am Bildschirm gemessen und über den Skalierungsfaktor des
// SVG in Benutzer-Koordinaten zurückgerechnet – funktioniert dadurch
// unabhängig von Panelbreite und zoom.
function moveCursorToButton() {
    const svgRect = svg.getBoundingClientRect()
    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const scale = svgRect.width / viewBoxWidth
    if (!scale) return
    const cursorRect = cursor.getBoundingClientRect()
    const buttonRect = button.getBoundingClientRect()
    // Spitze des Cursors sitzt links oben am Pfeil
    const tipX = cursorRect.left + cursorRect.width * 0.1
    const tipY = cursorRect.top + cursorRect.height * 0.08
    const targetX = buttonRect.left + buttonRect.width * 0.5
    const targetY = buttonRect.top + buttonRect.height * 0.55
    cursorTravelX = (targetX - tipX) / scale
    cursorTravelY = (targetY - tipY) / scale
    for (const layer of [cursor, clickLayer]) {
        layer.style.transition = "transform 0.9s ease-in-out"
        layer.style.transform = `translate(${cursorTravelX}px, ${cursorTravelY}px)`
    }
}

// Minimaler „Klick-Dip“ (Hoch/Runter): Beim Drücken taucht der Cursor
// (mit der „klick“-Ebene gemeinsam) ein paar Bildschirm-Pixel nach
// unten, beim Loslassen wieder zurück – der Button selbst bleibt
// unverändert.
function dipCursor(down) {
    const svgRect = svg.getBoundingClientRect()
    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const scale = svgRect.width / viewBoxWidth
    if (!scale) return
    const dy = (down ? 4 : 0) / scale
    for (const layer of [cursor, clickLayer]) {
        layer.style.transition = "transform 140ms ease-out"
        layer.style.transform = `translate(${cursorTravelX}px, ${cursorTravelY + dy}px)`
    }
}

function applyBackground(step) {
    // Weicher Überblendung des Hintergrunds hinter der Scheune;
    // „nichts“ entspricht dem Poster-Zustand.
    wiese.style.opacity = step === 0 ? "1" : "0"
    schnee.style.opacity = step === 1 ? "1" : "0"
}

async function runLoop() {
    let step = 0 // Start: kein Hintergrund (Poster)
    await sleep(650) // Ruhe: Cursor neben dem Button
    if (cancelled) return
    moveCursorToButton()
    await sleep(950)
    while (!cancelled) {
        // Klick: die „klick“-Ebene wird eingeblendet und dippt mit,
        // der Hintergrund wechselt hinter der Scheune.
        show(clickLayer, true)
        dipCursor(true)
        applyBackground(step)
        step = (step + 1) % BG_STEPS
        await sleep(500)
        if (cancelled) return
        show(clickLayer, false)
        dipCursor(false) // Cursor kommt wieder hoch
        await sleep(1700) // neuen Hintergrund halten
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Poster-Zustand aus Figma – Cursor rechts neben dem Button, kein
// Hintergrund, „klick“-Ebene aus.
function staticState() {
    for (const layer of [wiese, schnee]) {
        layer.style.transition = "none"
        layer.style.opacity = "0"
    }
    show(clickLayer, false)
    applyRestShift("none")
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

        computeRestShift()
        applyRestShift("none")

        // Hintergründe: eingeschaltet, aber transparent — gesteuert wird
        // nur über opacity (weicher Wechsel beim Klicken).
        for (const layer of [wiese, schnee]) {
            layer.style.display = "inline"
            layer.style.transition = "opacity 0.35s ease"
            layer.style.opacity = "0"
        }

        fitToHost()
        window.addEventListener("resize", fitToHost)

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
    window.removeEventListener("resize", fitToHost)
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
