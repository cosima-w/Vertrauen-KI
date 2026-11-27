<script setup>
// Game 2 – Startscreen-Animation (E6).
//
// Das von Hand gebaute SVG (public/images/game2/game2-startscreen.svg,
// ~1,2 MB) enthält alle Zustände als Ebenen: fünf Personen-Fragen
// (Tina, Queen, Heidi, Dolly, Merkel – class "st5" = ausgeblendet), den
// „andere Frage"-Button sowie zwei Cursor-Ebenen (Normal + Klick).
// Die Datei wird per fetch lazy geladen und injiziert, damit sie nicht
// im JS-Bundle landet.
//
// Animation als Dauerschleife (Reihenfolge wie im Spiel selbst):
// Cursor erscheint an seiner Ruheposition neben dem Button → fährt auf
// den Button → Klick (Mauszeiger_klickt) → Frage blendet zur nächsten
// Person über → halten → nächster Durchlauf. Startzustand: Tina.
// Bei prefers-reduced-motion bleibt der statische Startzustand
// (Tina + Cursor neben dem Button) stehen.
import { onBeforeUnmount, onMounted, ref } from "vue"

const SVG_URL = "/images/game2/game2-startscreen.svg"
const PERSON_IDS = ["Tina_Turner", "Queen", "Heidi_Klum", "Dolly_Parton", "Angela_Merkel"]

const artHost = ref(null)

let svg = null
let cursor = null
let cursorClick = null
let button = null
let persons = []
let cancelled = false
const timers = new Set()
let motionQuery = null
let onMotionChange = null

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

// Cursor von seiner Ruheposition auf die Button-Mitte fahren. Der Weg
// wird am Bildschirm gemessen und über den Skalierungsfaktor des SVG
// (viewBox → gerenderte Breite, zoom-inclusive) in Benutzer-Koordinaten
// zurückgerechnet – funktioniert dadurch unabhängig von Panelbreite.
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
    cursor.style.transition = "transform 0.9s ease-in-out"
    cursor.style.transform = `translate(${(targetX - tipX) / scale}px, ${(targetY - tipY) / scale}px)`
}

function fadeOutCursor() {
    cursor.style.transition = "transform 0.9s ease-in-out, opacity 0.25s ease"
    setOpacity(cursor, "0")
}

// Unsichtbar zur Ruheposition zurückspringen (Transition aus).
function resetCursor() {
    cursor.style.transition = "none"
    cursor.style.transform = ""
    setOpacity(cursor, "0")
}

function fadeInCursor() {
    cursor.style.transition = "opacity 0.25s ease"
    setOpacity(cursor, "1")
}

async function runLoop() {
    let activeIndex = 0
    while (!cancelled) {
        await sleep(650) // Ruhe: Frage sichtbar, Cursor ruht neben dem Button
        if (cancelled) return
        moveCursorToButton()
        await sleep(950)
        if (cancelled) return
        // Klick: gedrückten Cursor zeigen, Frage zur nächsten Person überblenden
        show(cursor, false)
        show(cursorClick, true)
        activeIndex = (activeIndex + 1) % persons.length
        const previous = persons[(activeIndex + persons.length - 1) % persons.length]
        setOpacity(previous, "0")
        setOpacity(persons[activeIndex], "1")
        await sleep(500)
        if (cancelled) return
        show(cursorClick, false)
        show(cursor, true)
        fadeOutCursor()
        await sleep(1650) // neue Frage halten
        if (cancelled) return
        resetCursor()
        await sleep(120)
        if (cancelled) return
        fadeInCursor()
    }
}

// Statischer Erschnzustand (reduced motion / Umschalten während der Laufzeit):
// Tina sichtbar, Cursor unaufgeregt neben dem Button – wie im Poster.
function staticState() {
    persons.forEach((person, index) => {
        person.style.transition = "none"
        setOpacity(person, index === 0 ? "1" : "0")
    })
    if (cursor) {
        cursor.style.transition = "none"
        cursor.style.transform = ""
        cursor.style.opacity = ""
        show(cursor, true)
    }
    if (cursorClick) show(cursorClick, false)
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
    if (motionQuery && onMotionChange) {
        motionQuery.removeEventListener("change", onMotionChange)
    }
})
</script>

<template>
    <div ref="artHost" class="game2-start-art" aria-hidden="true"></div>
</template>

<style scoped>
.game2-start-art {
    width: 100%;
    max-width: 560px;
    margin: 0 auto;
    line-height: 0;
}

.game2-start-art :deep(svg) {
    width: 100%;
    height: auto;
    display: block;
}
</style>
