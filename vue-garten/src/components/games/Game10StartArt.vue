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
// Animation („wie im Game“, nach Nutzerkorrektur): Es gibt nur EINEN
// Lichtkreis — genau dort, wo der Lampenkopf hinleuchtet. Die Lampe
// fährt lichtlos auf die schwarze Fläche (bleibt während der ganzen
// Leuchtphase mit Körper und Lichtkreis komplett ÜBER der Fläche), das
// Licht geht an, die Lampe streicht in Zickzack über die Fläche — ein
// Lichtkegel in Breite der Lampen-Öffnung verbindet den Lampenkopf
// nahtlos mit dem weich randverlaufenden Lichtkreis, der ihm folgt und
// die Fläche nur dort freigibt. Danach geht das Licht aus (nichts bleibt
// stehen), die Lampe fährt zurück und der Loop beginnt von vorn. Bei
// prefers-reduced-motion bleibt der statische Figma-Ruhezustand stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game10/game10-startscreen.svg"
const SVG_NS = "http://www.w3.org/2000/svg"

const artHost = ref(null)

let svg = null
let lamp = null
let blackRect = null
let holeCircle = null
let glowCircle = null
let cone = null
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
// dem Lampenkopf).
const HOLE_R = 62
const HOLE_AHEAD = 68

// Lichtkegel: startet in voller Breite der Lampen-Öffnung und läuft so
// lang und breit in den Leuchtkreis hinein, dass beide nahtlos
// ineinander übergehen (Ende bei 30 % des Radius vor der Kreismitte,
// fast so breit wie der Kreis). Öffnungshöhe gemessen: ±48 um die
// Lampenachse am Front-Rand (x ≈ Spitze − 10).
const CONE_HALF_HEAD = 48
const CONE_BEHIND = 10 // Kegel beginnt hinter der Front (von der Lampe verdeckt)
const CONE_END_SHARE = 0.3
const CONE_HALF_END_SHARE = 0.92

// Kegel-Polygon (horizontale Richtung: Front → Kreismitte).
function conePoints(x, y, halfEnd) {
    const headX = x - CONE_BEHIND
    const endX = x + HOLE_AHEAD - HOLE_R * CONE_END_SHARE
    const pts = [
        [headX, y - CONE_HALF_HEAD],
        [endX, y - halfEnd],
        [endX, y + halfEnd],
        [headX, y + CONE_HALF_HEAD],
    ]
    return pts.map((point) => point.map((value) => value.toFixed(1)).join(",")).join(" ")
}

// Scanpfad der Lampenspitze (Anteile an der schwarzen Fläche) — so
// gewählt, dass während der ganzen Leuchtphase Lampe (B=247, H=105)
// und Lichtkreis (r=62, 68 vor der Spitze) vollständig AUF der Fläche
// bleiben. Zickzack: oben links → oben rechts → Mitte links → unten
// rechts.
const SCAN_PATH = [
    { x: 0.41, y: 0.3 },
    { x: 0.79, y: 0.4 },
    { x: 0.43, y: 0.63 },
    { x: 0.79, y: 0.81 },
]

// Zeiten des Loops (Bildschirm-Zeiten): Ruhe wie im Frame → auf die
// Fläche fahren → Licht an → über die Fläche streichen → Licht aus →
// zurückfahren, neu.
const REST_MS = 1000
const TRAVEL_MS = 700
const BLOOM_MS = 380
const SCAN_MS = 2700 // 3 Segmente à 900 ms
const HOLD_LIT_MS = 400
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

// Szene aufbauen: radialer Gradient für das Lichtloch (schwarze Mitte =
// Fläche frei → weißer Rand = Fläche bleibt, exakt wie game10-lamp-hole
// im Spiel), warmer Schein-Gradient, Maske auf der schwarzen Fläche und
// der Schein als Overlay zwischen Fläche und Lampe. Beide Kreise sind
// positionslos (r 0) und folgen im Scan dem Lampenkopf.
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

    // Kegel-Gradient: 1:1 die Stops aus dem Spiel (game10-cone-grad),
    // horizontal über die Kegel-BBox (objectBoundingBox-Default).
    const coneGrad = el("linearGradient", { id: "game10-start-cone-grad" })
    coneGrad.appendChild(el("stop", { offset: "0", "stop-color": "#fff2dc", "stop-opacity": "0.55" }))
    coneGrad.appendChild(el("stop", { offset: "0.6", "stop-color": "#fff2dc", "stop-opacity": "0.3" }))
    coneGrad.appendChild(el("stop", { offset: "1", "stop-color": "#fff2dc", "stop-opacity": "0" }))
    defs.appendChild(coneGrad)

    const mask = el("mask", {
        id: "game10-start-holes",
        maskUnits: "userSpaceOnUse",
        x: "0",
        y: "0",
        width: "1246",
        height: "400",
    })
    mask.appendChild(el("rect", { x: "0", y: "0", width: "1246", height: "400", fill: "#fff" }))
    holeCircle = el("circle", {
        cx: "0",
        cy: "0",
        r: "0",
        fill: "url(#game10-start-hole-grad)",
        "fill-opacity": "1",
    })
    mask.appendChild(holeCircle)
    defs.appendChild(mask)
    svg.appendChild(defs)

    // Maske auf die schwarze Fläche — das Lichtloch „löscht" die
    // Deckschicht dort und gibt die Fläche frei.
    blackRect.setAttribute("mask", "url(#game10-start-holes)")

    // Warmer Schein — liegt ÜBER der Fläche, aber UNTER der Lampe.
    glowCircle = el("circle", {
        cx: "0",
        cy: "0",
        r: "0",
        fill: "url(#game10-start-glow-grad)",
        opacity: "0",
    })
    // Lichtkegel: verbindet den Lampenkopf mit dem Lichtkreis — liegt
    // unter dem Schein und unter der Lampe.
    cone = el("polygon", {
        points: conePoints(0, 0, 0),
        fill: "url(#game10-start-cone-grad)",
        opacity: "0",
    })
    const overlay = el("g", {})
    overlay.appendChild(cone)
    overlay.appendChild(glowCircle)
    svg.insertBefore(overlay, lamp)
}

// Lampe per CSS-Transform in User-Koordinaten bewegen: Die Spitze soll
// auf (x, y) landen.
function moveLamp(x, y) {
    lamp.style.transform = `translate(${x - restTip.x}px, ${y - restTip.y}px)`
}

// Lichtkreis (Loch in der Deckschicht + warmer Schein) und Lichtkegel
// an die Position setzen, auf die der Lampenkopf leuchtet.
function setLightPosition(x, y) {
    const cx = String(x + HOLE_AHEAD)
    const cy = String(y)
    holeCircle.setAttribute("cx", cx)
    holeCircle.setAttribute("cy", cy)
    glowCircle.setAttribute("cx", cx)
    glowCircle.setAttribute("cy", cy)
    cone.setAttribute("points", conePoints(x, y, HOLE_R * CONE_HALF_END_SHARE))
}

// Position auf dem Zickzack-Scanpfad bei t (0..1) — pro Segment
// Smoothstep, damit die Lampe an den Ecken kurz „verweilt".
function scanPoint(t, path) {
    const segments = path.length - 1
    const s = Math.min(t, 1) * segments
    let index = Math.floor(s)
    if (index >= segments) index = segments - 1
    const f = s - index
    const ease = f * f * (3 - 2 * f)
    const from = path[index]
    const to = path[index + 1]
    return {
        x: from.x + (to.x - from.x) * ease,
        y: from.y + (to.y - from.y) * ease,
    }
}

// Licht an: Loch, Schein und Kegel blühen gemeinsam auf (ease-out, per
// RAF — Radius-Attribute sind nicht überall als CSS animierbar).
function bloom(x, y, ms) {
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
            holeCircle.setAttribute("r", r)
            glowCircle.setAttribute("r", r)
            glowCircle.setAttribute("opacity", String(ease))
            cone.setAttribute("opacity", String(ease))
            cone.setAttribute("points", conePoints(x, y, HOLE_R * CONE_HALF_END_SHARE * ease))
            if (t < 1) requestAnimationFrame(frame)
            else resolve()
        }
        requestAnimationFrame(frame)
    })
}

// Über die Fläche streichen: Lampe UND Lichtkreis werden pro Frame
// zusammen bewegt (CSS-Transition wäre hier nicht synchron zum Loch).
function sweep(path, ms) {
    return new Promise((resolve) => {
        const start = performance.now()
        function frame(now) {
            if (cancelled || !svg) {
                resolve()
                return
            }
            const t = Math.min(1, (now - start) / ms)
            const pos = scanPoint(t, path)
            moveLamp(pos.x, pos.y)
            setLightPosition(pos.x, pos.y)
            if (t < 1) requestAnimationFrame(frame)
            else resolve()
        }
        requestAnimationFrame(frame)
    })
}

// Licht aus: Loch-Füllalpha, Schein und Kegel weich zurück auf 0 —
// nichts bleibt stehen.
function fadeLight(ms) {
    return new Promise((resolve) => {
        const start = performance.now()
        function frame(now) {
            if (cancelled || !svg) {
                resolve()
                return
            }
            const t = Math.min(1, (now - start) / ms)
            const factor = String(1 - t)
            holeCircle.setAttribute("fill-opacity", factor)
            glowCircle.setAttribute("opacity", factor)
            cone.setAttribute("opacity", factor)
            if (t < 1) requestAnimationFrame(frame)
            else resolve()
        }
        requestAnimationFrame(frame)
    })
}

// Ruhe-Zustand des Lichts: aus (wie im Frame).
function resetLight() {
    holeCircle.setAttribute("r", "0")
    holeCircle.setAttribute("fill-opacity", "1")
    glowCircle.setAttribute("r", "0")
    glowCircle.setAttribute("opacity", "0")
    cone.setAttribute("opacity", "0")
}

async function runLoop() {
    await sleep(REST_MS) // Ruhe wie im Frame: Lampe links neben der Fläche
    while (!cancelled) {
        const bounds = rectBounds()
        const path = SCAN_PATH.map((point) => ({
            x: bounds.x + bounds.width * point.x,
            y: bounds.y + bounds.height * point.y,
        }))
        const entry = path[0]
        // 1) Auf die Fläche fahren (lichtlos)
        lamp.style.transition = `transform ${TRAVEL_MS}ms ease-in-out`
        moveLamp(entry.x, entry.y)
        await sleep(TRAVEL_MS)
        if (cancelled) return
        // 2) Licht an — der Lichtkegel und der Lichtkreis blühen vor dem
        //    Lampenkopf auf
        setLightPosition(entry.x, entry.y)
        await bloom(entry.x, entry.y, BLOOM_MS)
        if (cancelled) return
        // 3) Über die Fläche streichen — das Licht folgt dem Kopf und
        //    gibt nur dort die Fläche frei, wo hingeleuchtet wird
        lamp.style.transition = "none"
        await sweep(path, SCAN_MS)
        if (cancelled) return
        await sleep(HOLD_LIT_MS)
        if (cancelled) return
        // 4) Licht aus — nichts bleibt stehen
        await fadeLight(FADE_MS)
        if (cancelled) return
        // 5) Zurück zur Ruheposition (lichtlos)
        lamp.style.transition = `transform ${RETURN_MS}ms ease-in-out`
        moveLamp(restTip.x, restTip.y)
        await sleep(RETURN_MS)
        if (cancelled) return
        // 6) Reset: nächste Runde
        resetLight()
        void svg.getBoundingClientRect() // Reflow: Reset committen
        await sleep(REST_MS)
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Poster-Zustand aus Figma — Lampe in Ruheposition, kein Licht.
function staticState() {
    lamp.style.transition = "none"
    lamp.style.transform = "none"
    resetLight()
}

// Das Spiel mounted bereits im kleinen Modal — dort ist .horizontal-view
// noch display:none, und getBBox() liefert Nullen. Die einmal gemessene
// Ruheposition der Lampe wäre dauerhaft falsch (der ResizeObserver rettet
// nur den Fit). Diese Helfer wartet, bis der Host erstmals Größe hat —
// beim Expandieren der Großen Ansicht.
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
        const ebene = svg?.querySelector("#Ebene_1")
        lamp = svg?.querySelector("#Taschenlampe")
        blackRect = ebene?.querySelector("rect") || null
        if (!svg || !lamp || !blackRect) return

        setupScene()

        await untilHostVisible()
        if (cancelled || !artHost.value) return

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
