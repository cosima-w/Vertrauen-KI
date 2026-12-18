<script setup>
// Game 2 – Startscreen-Animation (E6).
//
// Das von Hand gebaute SVG (public/images/game2/game2-startscreen.svg,
// ~1,2 MB) enthält alle Zustände als Ebenen: fünf Personen-Fragen
// (Tina, Queen, Heidi, Dolly, Merkel – class "st5" = ausgeblendet), den
// „andere Frage"-Button sowie zwei Cursor-Ebenen, die zusammen eine
// Illustration bilden (Normal + gedrückt). Die Datei wird per fetch
// lazy geladen und injiziert, damit sie nicht im JS-Bundle landet.
//
// Größe: Der sichtbare Bildinhalt (Frage + Button + Cursor) wird per
// getBBox gemessen und so skaliert, dass er exakt den Container füllt,
// den die Figma-Stage (462×231 Frame-Pixel) vorgibt.
//
// Animation: Der Cursor erscheint an seiner Ruheposition neben dem
// Button, fährt auf den Button (beide Cursor-Ebenen wandern gemeinsam)
// und klickt. Danach bleibt er auf dem Button stehen – es wird nur die
// „klickt"-Ebene ein- und ausgeblendet, während die Frage zur nächsten
// Person überblendet (Reihenfolge wie im Spiel: Tina → Queen → Heidi →
// Dolly → Merkel). Startzustand: Tina. Bei prefers-reduced-motion
// bleibt der statische Startzustand stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = import.meta.env.BASE_URL + "images/game2/game2-startscreen.svg"
const PERSON_IDS = ["Tina_Turner", "Queen", "Heidi_Klum", "Dolly_Parton", "Angela_Merkel"]

const artHost = ref(null)

let svg = null
let cursor = null
let cursorClick = null
let button = null
let persons = []
// Ziel-Translation des Cursors auf dem Button (in SVG-Benutzerkoordinaten) –
// der kleine Klick-Dip wird beim Klicken auf diese Position aufgesetzt.
let cursorTravelX = 0
let cursorTravelY = 0
let cancelled = false
const timers = new Set()
let motionQuery = null
let onMotionChange = null
let resizeObserver = null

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

function setOpacity(layer, value) {
    layer.style.opacity = value
}

// Misst die gemeinsame BBox aller Zustands-Ebenen und skaliert das SVG
// so, dass der sichtbare Cluster genau in den (per CSS vorgegebenen)
// Container passt. Weiße Ränder des viewBox bleiben transparent.
function fitToHost() {
    // Host noch ohne Größe (z. B. display:none im kleinen Overlay oder
    // mitten im Modal-Übergang): überspringen — der ResizeObserver feuert,
    // sobald das Layout steht.
    if (!artHost.value || artHost.value.clientWidth === 0 || artHost.value.clientHeight === 0) return
    const layers = [cursor, cursorClick, button, ...persons]
    const previous = layers.map((layer) => layer.style.display)
    for (const layer of layers) layer.style.display = "inline"
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    for (const layer of layers) {
        const box = layer.getBBox()
        minX = Math.min(minX, box.x)
        minY = Math.min(minY, box.y)
        maxX = Math.max(maxX, box.x + box.width)
        maxY = Math.max(maxY, box.y + box.height)
    }
    layers.forEach((layer, index) => {
        layer.style.display = previous[index] || ""
    })

    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const viewBoxHeight = svg.viewBox?.baseVal?.height || 400
    const clusterWidth = maxX - minX
    const clusterHeight = maxY - minY
    // Die Stage-Box kommt 1:1 aus Figma (image 264: 462×231 im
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

// Cursor (Normal- UND Klick-Ebene gehören zu einer Illustration und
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
    for (const layer of [cursor, cursorClick]) {
        layer.style.transition = "transform 0.9s ease-in-out"
        layer.style.transform = `translate(${cursorTravelX}px, ${cursorTravelY}px)`
    }
}

// Minimaler „Klick-Dip“: Beim Drücken taucht der Cursor (mit der
// Klick-Ebene gemeinsam) ein paar Bildschirm-Pixel nach unten, beim
// Loslassen wieder zurück – die Button-Position selbst bleibt unverändert.
function dipCursor(down) {
    const svgRect = svg.getBoundingClientRect()
    const viewBoxWidth = svg.viewBox?.baseVal?.width || 1246
    const scale = svgRect.width / viewBoxWidth
    if (!scale) return
    const dy = (down ? 4 : 0) / scale
    for (const layer of [cursor, cursorClick]) {
        layer.style.transition = "transform 140ms ease-out"
        layer.style.transform = `translate(${cursorTravelX}px, ${cursorTravelY + dy}px)`
    }
}

async function runLoop() {
    let activeIndex = 0
    await sleep(650) // Ruhe: Frage sichtbar, Cursor ruht neben dem Button
    if (cancelled) return
    moveCursorToButton()
    await sleep(950)
    while (!cancelled) {
        // Klick: nur die „klickt“-Ebene wird ein- und ausgeblendet – sie
        // liegt über dem normalen Cursor, der auf dem Button stehen bleibt.
        show(cursorClick, true)
        dipCursor(true) // Cursor taucht minimal nach unten
        activeIndex = (activeIndex + 1) % persons.length
        setOpacity(persons[(activeIndex + persons.length - 1) % persons.length], "0")
        setOpacity(persons[activeIndex], "1")
        await sleep(500)
        if (cancelled) return
        show(cursorClick, false)
        dipCursor(false) // Cursor kommt wieder hoch
        await sleep(1700) // neue Frage halten
    }
}

// Statischer Zustand (reduced motion / Umschalten während der Laufzeit):
// Tina sichtbar, Cursor unaufgeregt neben dem Button – wie im Poster.
function staticState() {
    persons.forEach((person, index) => {
        person.style.transition = "none"
        setOpacity(person, index === 0 ? "1" : "0")
    })
    for (const layer of [cursor, cursorClick]) {
        if (!layer) continue
        layer.style.transition = "none"
        layer.style.transform = ""
        layer.style.opacity = ""
    }
    show(cursor, true)
    show(cursorClick, false)
}

// Das Spiel mounted bereits im kleinen Modal — dort ist .horizontal-view
// noch display:none, und getBoundingClientRect() liefert Nullen. Der
// einmalige Cursor-Anfahrtsweg wäre dauerhaft {0,0} (der ResizeObserver
// rettet nur den Fit). Diese Helfer wartet, bis der Host erstmals Größe
// hat — beim Expandieren der Großen Ansicht.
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
        if (!svg) return
        cursor = svg.querySelector("#Mauszeiger")
        cursorClick = svg.querySelector("#Mauszeiger_klickt")
        button = svg.querySelector("#Button")
        persons = PERSON_IDS.map((id) => svg.querySelector(`#${id}`))
        if (!cursor || !cursorClick || !button || persons.some((person) => !person)) return

        // Stapelung deterministisch machen: Der Cursor liegt über dem
        // Button, die „klickt“-Ebene ganz oben (SVG stapelt nach
        // Dokumentreihenfolge, nicht per z-Index).
        svg.appendChild(cursor)
        svg.appendChild(cursorClick)

        await untilHostVisible()
        if (cancelled || !artHost.value) return

        fitToHost()
        // ResizeObserver statt window-resize: Der Host ist in cqh-Einheiten
        // skaliert und ändert seine Größe noch während der Modal-Übergangs-
        // animation („zu klein/verschoben“ beim frischen Reload) — der
        // Observer justiert nach, bis das Layout steht.
        resizeObserver = new ResizeObserver(() => fitToHost())
        resizeObserver.observe(artHost.value)

        motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
        if (motionQuery.matches) return // statischer Startzustand bleibt stehen

        // Überblenden vorbereiten: alle Personen-Ebenen eingeschaltet,
        // gesteuert wird nur über opacity.
        for (const person of persons) {
            person.style.display = "inline"
            person.style.transition = "opacity 0.35s ease"
            setOpacity(person, "0")
        }
        setOpacity(persons[0], "1") // Startzustand: Tina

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
    <div ref="artHost" class="game2-start-art" aria-hidden="true"></div>
</template>

<style scoped>
/* Größe/Position kommen aus der Figma-Stage (.game2-art); die Höhe wird
   per JS an den gemessenen Bildinhalt angepasst. */
.game2-start-art {
    overflow: visible;
}

.game2-start-art :deep(svg) {
    display: block;
    overflow: visible;
}
</style>
