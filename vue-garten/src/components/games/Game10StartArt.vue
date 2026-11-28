<script setup>
// Game 10 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game10/game10-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 400) enthält die Startscreen-Illustration
// als zwei Ebenen: „Ebene_1" (die schwarze verdeckte Fläche) und
// „Taschenlampe" (die Lampe links, Kopf nach rechts). Die Datei wird per
// fetch lazy geladen und injiziert, damit sie nicht im JS-Bundle landet.
//
// Größe: Das Artboard steht 1:1 im Figma-Frame (1246×400 bei top 197,
// exakt mittig — Frame-PNG-Vermessung: schwarze Fläche x 614..1301,
// Taschenlampe x 348..595 exakt auf den SVG-BBoxen). Der Host-Container
// hat exakt diesen Aspect (115.37×37.04 cqh), das SVG füllt ihn über CSS
// (width/height 100 %) — die Animation rechnet in User-Koordinaten und
// skaliert automatisch mit.
//
// Animation (Nutzerwunsch „wie im Game"): Die Taschenlampe fährt
// nacheinander zu drei Stellen auf der schwarzen Fläche. An jeder Stelle
// blüht ein weich randverlaufender Lichtkreis auf, der die Fläche dort
// freigibt — exakt die Lichtkreis-Mechanik aus dem Spiel (SVG-Maske mit
// radialem Gradient wie game10-lamp-hole, plus dezenter warmer Schein).
// Sind alle drei Stellen freigegeben, blenden die Lichtkreise aus, die
// Lampe fährt zurück und der Loop beginnt von vorn. Bei
// prefers-reduced-motion bleibt der statische Figma-Ruhezustand stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = "/images/game10/game10-startscreen.svg"
const SVG_NS = "http://www.w3.org/2000/svg"

const artHost = ref(null)

let svg = null
let lamp = null
let blackRect = null
let overlay = null
let holeCircles = []
let glowCircles = []
let spots = []
let cancelled = false
const timers = new Set()
let motionQuery = null
let onMotionChange = null

// Ruheposition der Lampenspitze (rechtestes Ende der Lampe auf der
// Lichtachse = vertikale Mitte der Lampe) — wird beim Mount aus der
// BBox gemessen; Werte unten sind der dokumentierte Fallback.
let restTip = { x: 260.7, y: 186.9 }

// Lichtkreis: Radius und Abstand der Kreismitte VOR der Lampenspitze —
// wie im Spiel (dort liegt die Kreismitte etwa einen Lampenradius vor
// dem Lampenkopf). Der Kreis bleibt komplett auf der schwarzen Fläche
// (x 279.5..966.6, y 0..396).
const HOLE_R = 62
const HOLE_AHEAD = 68

// Zeiten des Loops (Bildschirm-Zeiten): Ruhe wie im Frame → pro Stelle
// fahren/Licht aufblühen lassen → alle freigegeben halten → ausblenden,
// zurückfahren, neu.
const REST_MS = 1000
const TRAVEL_MS = 700
const BLOOM_MS = 380
const HOLD_MS = 240
const ALL_DONE_MS = 1600
const FADE_MS = 400
const RETURN_MS = 600

function sleep(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(() => {
            timers.delete(id)
            resolve()
        }, ms)
        timers.add(id)
    })
}

function el(name, attrs) {
    const node = document.createElementNS(SVG_NS, name)
    for (const key of Object.keys(attrs)) node.setAttribute(key, attrs[key])
    return node
}

// Maße der schwarzen Fläche aus dem SVG lesen (DOM-Attribute, keine
// getBBox-Spreads nötig — hier sind es einfache rect-Attribute).
function rectBounds() {
    const num = (name, fallback) => {
        const value = parseFloat(blackRect.getAttribute(name))
        return Number.isFinite(value) ? value : fallback
    }
    return {
        x: num("x", 279.5),
        y: num("y", 0),
        width: num("width", 687.1),
        height: num("height", 396),
    }
}

// Szene aufbauen: radialer Gradient für die Löcher (schwarze Mitte =
// Fläche frei → weißer Rand = Fläche bleibt, exakt wie game10-lamp-hole
// im Spiel), warmer Schein-Gradient, Maske auf der schwarzen Fläche und
// das Schein-Overlay zwischen Fläche und Lampe.
function setupScene() {
    const defs = el("defs", {})

    const holeGrad = el("radialGradient", { id: "game10-start-hole-grad" })
    holeGrad.appendChild(el("stop", { offset: "0", "stop-color": "#000" }))
    holeGrad.appendChild(el("stop", { offset: "0.5", "stop-color": "#000" }))
    holeGrad.appendChild(el("stop", { offset: "1", "stop-color": "#fff" }))
    defs.appendChild(holeGrad)

    const glowGrad = el("radialGradient", { id: "game10-start-glow-grad" })
    glowGrad.appendChild(el("stop", { offset: "0", "stop-color": "#fff2dc", "stop-opacity": "0.55" }))
    glowGrad.appendChild(el("stop", { offset: "1", "stop-color": "#fff2dc", "stop-opacity": "0" }))
    defs.appendChild(glowGrad)

    const mask = el("mask", {
        id: "game10-start-holes",
        maskUnits: "userSpaceOnUse",
        x: "0",
        y: "0",
        width: "1246",
        height: "400",
    })
    mask.appendChild(el("rect", { x: "0", y: "0", width: "1246", height: "400", fill: "#fff" }))
    holeCircles = spots.map((spot) => {
        const circle = el("circle", {
            cx: String(spot.x + HOLE_AHEAD),
            cy: String(spot.y),
            r: "0",
            fill: "url(#game10-start-hole-grad)",
        })
        mask.appendChild(circle)
        return circle
    })
    defs.appendChild(mask)
    svg.appendChild(defs)

    // Maske auf die schwarze Fläche — die Lichtkreis-Löcher „löschen"
    // die Deckschicht dort und geben die Fläche frei.
    blackRect.setAttribute("mask", "url(#game10-start-holes)")

    // Warmer Schein je Lichtkreis — liegt ÜBER der Fläche, aber UNTER
    // der Lampe, damit die Lampe immer oben liegt.
    overlay = el("g", {})
    glowCircles = spots.map((spot) => {
        const circle = el("circle", {
            cx: String(spot.x + HOLE_AHEAD),
            cy: String(spot.y),
            r: "0",
            fill: "url(#game10-start-glow-grad)",
            opacity: "0",
        })
        overlay.appendChild(circle)
        return circle
    })
    svg.insertBefore(overlay, lamp)
}

// Lampe per CSS-Transform in User-Koordinaten bewegen: Die Spitze soll
// auf (x, y) landen.
function moveLamp(x, y) {
    lamp.style.transform = `translate(${x - restTip.x}px, ${y - restTip.y}px)`
}

// Licht an: Loch und Schein blühen gemeinsam auf (ease-out, per RAF —
// Radius-Attribute sind nicht überall als CSS animierbar).
function bloom(index, ms) {
    const hole = holeCircles[index]
    const glow = glowCircles[index]
    return new Promise((resolve) => {
        const start = performance.now()
        function frame(now) {
            if (cancelled || !svg) {
                resolve()
                return
            }
            const t = Math.min(1, (now - start) / ms)
            const ease = 1 - (1 - t) * (1 - t)
            const r = String(HOLE_R * ease)
            hole.setAttribute("r", r)
            glow.setAttribute("r", r)
            glow.setAttribute("opacity", String(ease))
            if (t < 1) requestAnimationFrame(frame)
            else resolve()
        }
        requestAnimationFrame(frame)
    })
}

// Alle Lichtkreise weich ausblenden (Loch-Füllalpha + Schein-Opacity).
function fadeAll(ms) {
    return new Promise((resolve) => {
        const start = performance.now()
        function frame(now) {
            if (cancelled || !svg) {
                resolve()
                return
            }
            const t = Math.min(1, (now - start) / ms)
            const factor = String(1 - t)
            for (const hole of holeCircles) hole.setAttribute("fill-opacity", factor)
            for (const glow of glowCircles) glow.setAttribute("opacity", factor)
            if (t < 1) requestAnimationFrame(frame)
            else resolve()
        }
        requestAnimationFrame(frame)
    })
}

// Ruhe-Zustand: Löcher zu, Schein aus (wie im Frame).
function resetHoles() {
    for (const hole of holeCircles) {
        hole.setAttribute("r", "0")
        hole.setAttribute("fill-opacity", "1")
    }
    for (const glow of glowCircles) {
        glow.setAttribute("r", "0")
        glow.setAttribute("opacity", "0")
    }
}

async function runLoop() {
    await sleep(REST_MS) // Ruhe wie im Frame: Lampe links neben der Fläche
    while (!cancelled) {
        for (let index = 0; index < spots.length; index++) {
            const spot = spots[index]
            // 1) Zur Stelle fahren (Licht aus)
            lamp.style.transition = `transform ${TRAVEL_MS}ms ease-in-out`
            moveLamp(spot.x, spot.y)
            await sleep(TRAVEL_MS)
            if (cancelled) return
            // 2) Licht an — der Lichtkreis blüht auf und gibt die
            //    Fläche an dieser Stelle frei (bleibt offen)
            await bloom(index, BLOOM_MS)
            if (cancelled) return
            await sleep(HOLD_MS)
            if (cancelled) return
        }
        // 3) Alle drei Stellen freigegeben — Ergebnis halten
        await sleep(ALL_DONE_MS)
        if (cancelled) return
        // 4) Lichtkreise ausblenden, Lampe fährt zurück (parallel)
        const fadeDone = fadeAll(FADE_MS)
        lamp.style.transition = `transform ${RETURN_MS}ms ease-in-out`
        moveLamp(restTip.x, restTip.y)
        await Promise.all([fadeDone, sleep(RETURN_MS)])
        if (cancelled) return
        // 5) Reset: Löcher schließen, nächste Runde
        resetHoles()
        void svg.getBoundingClientRect() // Reflow: Reset committen
        await sleep(REST_MS)
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Poster-Zustand aus Figma — Lampe in Ruheposition, keine Lichtkreise.
function staticState() {
    lamp.style.transition = "none"
    lamp.style.transform = "none"
    resetHoles()
}

onMounted(async () => {
    try {
        const response = await fetch(SVG_URL)
        if (!response.ok) return
        const markup = await response.text()
        if (cancelled || !artHost.value) return
        artHost.value.innerHTML = markup
        svg = artHost.value.querySelector("svg")
        const ebene = svg?.querySelector("#Ebene_1")
        lamp = svg?.querySelector("#Taschenlampe")
        blackRect = ebene?.querySelector("rect") || null
        if (!svg || !lamp || !blackRect) return

        // Drei Zielpunkte der Lampenspitze, proportional auf der
        // schwarzen Fläche verteilt (wie die drei Geheimbereiche im
        // Spiel: oben, mitte-rechts, unten).
        const bounds = rectBounds()
        spots = [
            { x: bounds.x + bounds.width * 0.18, y: bounds.y + bounds.height * 0.28 },
            { x: bounds.x + bounds.width * 0.72, y: bounds.y + bounds.height * 0.55 },
            { x: bounds.x + bounds.width * 0.34, y: bounds.y + bounds.height * 0.8 },
        ]

        setupScene()

        // Ruheposition der Lampenspitze messen — DOMRect → Plain-Object
        // (Prototype-Getter gehen bei einem Spread verloren, siehe
        // „zu klein"-Bug aus Game 7/8).
        const lampBox = lamp.getBBox()
        restTip = { x: lampBox.x + lampBox.width, y: lampBox.y + lampBox.height / 2 }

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
    if (motionQuery && onMotionChange) {
        motionQuery.removeEventListener("change", onMotionChange)
    }
})
</script>

<template>
    <div ref="artHost" class="game10-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game10-art); das SVG füllt
   den Host exakt (Artboard 1246×400 im Frame 1:1). */
.game10-start-art {
    overflow: visible;
}

.game10-start-art :deep(svg) {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
}
</style>
