<script setup>
// Game 9 – Startscreen-Animation (E6).
//
// Das SVG (public/images/game9/game9-startscreen.svg, Vektor-Export aus
// Illustrator, viewBox 0 0 1246 400) enthält die Startscreen-Illustration
// als zwei Ebenen: „Autos-Strasse" (Straße mit drei Autos) und „Maus"
// (der Cursor, unten mittig). Die Datei wird per fetch lazy geladen und
// injiziert, damit sie nicht im JS-Bundle landet.
//
// Größe: fitToHost misst die gemeinsame BBox des Poster-Sets (Straße +
// Cursor in Ruheposition) und skaliert sie exakt in die Figma-Stage
// (840×366 Frame-Pixel) — der Bildinhalt füllt die Stage 1:1 wie im
// Frame-PNG. WICHTIG: getBBox() liefert DOMRect-Objekte; deren
// width/height sind Prototype-Getter und gehen bei einem {…spread}
// verloren. Alle Boxen werden deshalb sofort als Plain-Objects kopiert —
// sonst landet NaN in der Skalierung, der Style wird verworfen und die
// Illustration rendert zu klein (der „zu klein"-Bug aus Game 7/8).
//
// Animation (Nutzerwunsch: „wie im Game" — Rahmen ziehen): Der Cursor
// fährt nacheinander vor jedes Auto, drückt die Maustaste und zieht ein
// Rechteck auf, bis das Auto komplett umrahmt ist. Die Cursor-Spitze
// steht dabei auf der linken oberen AUTO-Ecke und läuft beim Aufziehen
// über das Auto zur rechten unteren Ecke; der Rahmen wächst außen mit
// Luft herum. Beim Loslassen wird der Rahmen blau und bekommt das
// Check-circle-Badge (blauer Haken, FigCraft Node 209)
// — exakt die Annotation-Mechanik aus dem Spiel (Level 3). Sind alle
// drei Autos markiert, blenden die Rahmen aus und der Loop beginnt von
// vorn. Bei prefers-reduced-motion bleibt der statische Figma-Ruhezustand
// stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"
// Blauer Haken (Check-circle, FigCraft Node 209) für das Rahmen-Badge
import checkCircleUrl from "@/assets/icons/check-circle.svg"

const SVG_URL = import.meta.env.BASE_URL + "images/game9/game9-startscreen.svg"
const SVG_NS = "http://www.w3.org/2000/svg"

const artHost = ref(null)

let svg = null
let strasse = null
let maus = null
let overlay = null
let cancelled = false
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

// Ruheposition der Cursor-Spitze (= obere linke Ecke der Maus-Ebene,
// der Pfeil zeigt nach oben links) — wird beim Mount aus der BBox
// gemessen; Werte unten sind der dokumentierte Fallback.
let restTip = { x: 595.5, y: 324.2 }

// „Luft" zwischen Auto und Rahmen — wie beim manuellen Ziehen per Hand.
const BOX_PAD = 8

// Zeiten des Loops (Bildschirm-Zeiten, nicht an den SVG-Maßstab
// gekoppelt): Ruhe wie im Frame → pro Auto fahren/drücken/ziehen →
// alle markiert halten → ausblenden und zurücksetzen.
const REST_MS = 1000
const TRAVEL_MS = 650
const PRESS_MS = 110
const DRAW_MS = 600
const HOLD_BOX_MS = 260
const ALL_DONE_MS = 1600
const FADE_MS = 300
const RETURN_MS = 550

function sleep(ms) {
    return new Promise((resolve) => {
        const id = setTimeout(() => {
            timers.delete(id)
            resolve()
        }, ms)
        timers.add(id)
    })
}

// Die drei Auto-Gruppen liegen anonym unter „Autos-Strasse". Die Straße
// selbst ist fast so breit wie die Illustration, die Autos ~173 Einheiten
// — deshalb genügt eine Breiten-Schwelle, um sie zu trennen.
function findCars() {
    const cars = []
    for (const g of strasse.children) {
        if (g.tagName.toLowerCase() !== "g") continue
        const box = g.getBBox()
        // DOMRect → Plain-Object (siehe Header-Kommentar).
        if (box.width < 300) {
            cars.push({
                x: box.x,
                y: box.y,
                width: box.width,
                height: box.height,
            })
        }
    }
    // Reihenfolge: von oben nach unten, innerhalb einer Reihe von
    // links nach rechts.
    cars.sort(
        (a, b) =>
            (a.y + a.height / 2) - (b.y + b.height / 2) ||
            (a.x + a.width / 2) - (b.x + b.width / 2),
    )
    return cars
}

// Cursor-Transform in Benutzer-Koordinaten. transform-box: fill-box mit
// Origin 0 0 setzt die Skalierung an die Spitze der Maus-Ebene (minX/minY
// liegt genau dort), der Druck-"Dip" verrückt die Spitze also nicht.
function setCursor(x, y, pressed) {
    maus.style.transform =
        `translate(${x - restTip.x}px, ${y - restTip.y}px)` +
        (pressed ? " scale(0.9)" : "")
}

// Misst die gemeinsame BBox des Poster-Sets (Straße + Cursor in
// Ruheposition) und skaliert das SVG so, dass der Bildinhalt exakt und
// mittig in den (per CSS vorgegebenen) Container passt. Setzt vorher
// alle Animations-Transformen zurück, damit vom Ruhezustand aus
// gemessen wird.
function fitToHost() {
    // Host noch ohne Größe (z. B. display:none im kleinen Overlay oder
    // mitten im Modal-Übergang): überspringen — der ResizeObserver feuert,
    // sobald das Layout steht.
    if (!artHost.value || artHost.value.clientWidth === 0 || artHost.value.clientHeight === 0) return
    maus.style.transition = "none"
    maus.style.transform = "none"
    if (overlay) {
        overlay.style.transition = "none"
        overlay.style.opacity = "1"
    }

    const boxes = []
    for (const layer of [strasse, maus]) {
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
    // Die Stage-Box kommt 1:1 aus Figma (840×366 im 1920×1080-Frame) und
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

// Gestrichelter Aufzieh-Rahmen (Phase „gerade gezogen").
function makeDrawRect(box) {
    const rect = document.createElementNS(SVG_NS, "rect")
    rect.setAttribute("x", String(box.x))
    rect.setAttribute("y", String(box.y))
    rect.setAttribute("width", "0")
    rect.setAttribute("height", "0")
    rect.setAttribute("rx", "3")
    rect.setAttribute("fill", "none")
    rect.setAttribute("stroke", "#e0673c")
    rect.setAttribute("stroke-width", "3")
    rect.setAttribute("stroke-dasharray", "7 6")
    return rect
}

// Fertige Markierung wie im Spiel: blauer Kasten + Check-circle-Icon
// (blauer Haken, FigCraft Node 209) in der Mitte.
function makeDoneBox(box) {
    const g = document.createElementNS(SVG_NS, "g")

    const rect = document.createElementNS(SVG_NS, "rect")
    rect.setAttribute("x", String(box.x))
    rect.setAttribute("y", String(box.y))
    rect.setAttribute("width", String(box.width))
    rect.setAttribute("height", String(box.height))
    rect.setAttribute("rx", "3")
    rect.setAttribute("fill", "rgba(11, 39, 198, 0.12)")
    rect.setAttribute("stroke", "#0b27c6")
    rect.setAttribute("stroke-width", "3")
    g.appendChild(rect)

    // Haken als Check-circle-Icon (26×26, zentriert wie vorher der r-13-Kreis)
    const img = document.createElementNS(SVG_NS, "image")
    img.setAttribute("href", checkCircleUrl)
    img.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", checkCircleUrl)
    img.setAttribute("x", String(box.x + box.width / 2 - 13))
    img.setAttribute("y", String(box.y + box.height / 2 - 13))
    img.setAttribute("width", "26")
    img.setAttribute("height", "26")
    g.appendChild(img)

    return g
}

// Der Rahmen wächst von der oberen linken Ecke diagonal auf; die Cursor-
// Spitze läuft dabei ÜBER das Auto (Diagonale von der linken oberen zur
// rechten unteren Auto-Ecke), der Rahmen wächst außen mit Luft herum
// (per RAF — SVG-Geometrie-Attribute sind nicht überall als CSS
// animierbar).
function drawGrow(rect, car, box, ms) {
    return new Promise((resolve) => {
        const start = performance.now()
        function frame(now) {
            if (cancelled || !svg) {
                resolve()
                return
            }
            const t = Math.min(1, (now - start) / ms)
            const w = box.width * t
            const h = box.height * t
            maus.style.transform =
                `translate(${car.x + car.width * t - restTip.x}px, ${car.y + car.height * t - restTip.y}px) scale(0.9)`
            rect.setAttribute("width", String(w))
            rect.setAttribute("height", String(h))
            if (t < 1) requestAnimationFrame(frame)
            else resolve()
        }
        requestAnimationFrame(frame)
    })
}

async function runLoop() {
    await sleep(REST_MS) // Ruhe wie im Frame: Cursor unten mittig
    while (!cancelled) {
        const cars = findCars()
        if (!cars.length) return
        for (const car of cars) {
            // Rahmen mit Luft um das Auto
            const box = {
                x: car.x - BOX_PAD,
                y: car.y - BOX_PAD,
                width: car.width + BOX_PAD * 2,
                height: car.height + BOX_PAD * 2,
            }
            // 1) Cursor auf die obere linke AUTO-Ecke fahren — die Spitze
            //    steht beim Aufziehen über dem Auto, der Rahmen wächst
            //    außen mit Luft herum
            maus.style.transition = `transform ${TRAVEL_MS}ms ease-in-out`
            setCursor(car.x, car.y, false)
            await sleep(TRAVEL_MS)
            if (cancelled) return
            // 2) Maustaste drücken (Spitze bleibt, nur „Dip")
            maus.style.transition = `transform ${PRESS_MS}ms ease-in-out`
            setCursor(car.x, car.y, true)
            await sleep(PRESS_MS)
            if (cancelled) return
            // 3) Rahmen aufziehen — die Spitze läuft über das Auto
            maus.style.transition = "none"
            const drawRect = makeDrawRect(box)
            overlay.appendChild(drawRect)
            await drawGrow(drawRect, car, box, DRAW_MS)
            if (cancelled) return
            // 4) Loslassen: Rahmen wird blau + Check-circle-Badge (wie im Spiel)
            maus.style.transition = `transform ${PRESS_MS}ms ease-out`
            setCursor(car.x + car.width, car.y + car.height, false)
            drawRect.remove()
            overlay.appendChild(makeDoneBox(box))
            await sleep(HOLD_BOX_MS)
            if (cancelled) return
        }
        // 5) Alle drei Autos markiert — Ergebnis kurz halten
        await sleep(ALL_DONE_MS)
        if (cancelled) return
        // 6) Reset: Rahmen ausblenden, Cursor fährt zur Ruheposition
        overlay.style.transition = `opacity ${FADE_MS}ms ease`
        overlay.style.opacity = "0"
        maus.style.transition = `transform ${RETURN_MS}ms ease-in-out`
        setCursor(restTip.x, restTip.y, false)
        await sleep(RETURN_MS)
        if (cancelled) return
        overlay.style.transition = "none"
        overlay.style.opacity = "1"
        overlay.replaceChildren()
        void svg.getBoundingClientRect() // Reflow: Reset committen
        await sleep(REST_MS)
        if (cancelled) return
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Poster-Zustand aus Figma – Cursor in Ruheposition, keine Rahmen.
function staticState() {
    maus.style.transition = "none"
    maus.style.transform = "none"
    if (overlay) {
        overlay.style.transition = "none"
        overlay.style.opacity = "1"
        overlay.replaceChildren()
    }
}

// Das Spiel mounted bereits im kleinen Modal — dort ist .horizontal-view
// noch display:none, und getBBox()/getBoundingClientRect() liefern
// Nullen. Einmal gemessene Ruhepositionen wären dauerhaft falsch (der
// ResizeObserver rettet nur den Fit). Diese Helfer wartet, bis der Host
// erstmals Größe hat — beim Expandieren der Großen Ansicht.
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
        strasse = svg?.querySelector("#Autos-Strasse")
        maus = svg?.querySelector("#Maus")
        if (!svg || !strasse || !maus) return

        // Overlay-Gruppe für die Rahmen: über der Straße, aber unter dem
        // Cursor, damit die Maus immer oben liegt.
        overlay = document.createElementNS(SVG_NS, "g")
        svg.insertBefore(overlay, maus)

        await untilHostVisible()
        if (cancelled || !artHost.value) return

        // Ruheposition der Cursor-Spitze = obere linke Ecke der Maus-Ebene
        const mausBox = maus.getBBox()
        restTip = { x: mausBox.x, y: mausBox.y }

        maus.style.transformBox = "fill-box"
        maus.style.transformOrigin = "0 0"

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
    <div ref="artHost" class="game9-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game9-art); die Größe des
   SVG-Inhalts wird per JS an den gemessenen Bildinhalt angepasst. */
.game9-start-art {
    overflow: visible;
}

.game9-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
