<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BaseButton from "@/components/ui/BaseButton.vue"
import Game9StartArt from "./Game9StartArt.vue"
import { game9Data } from "@/data/games/game9"

const emit = defineEmits(["completed"])

const view = ref("intro")
const levelIndex = ref(0)
// Freigeschaltetes Level — bewusst NICHT persistiert: Jeder Besuch startet
// bei Level 1, Freischaltungen gelten nur innerhalb der Sitzung.
const unlocked = ref(1)
const levelDone = ref(false)

const attempts = ref(0)

// Bild-Probe: existiert die Datei, wird sie benutzt — sonst Emoji-Fallback
const imgOk = ref({})

function probeImage(file) {
    if (imgOk.value[file] !== undefined) return
    const probe = new Image()
    probe.onload = () => {
        imgOk.value = { ...imgOk.value, [file]: true }
    }
    probe.onerror = () => {
        imgOk.value = { ...imgOk.value, [file]: false }
    }
    probe.src = file
}

onMounted(() => {
    game9Data.captcha.tiles.forEach((tile) => probeImage(tile.file))
    game9Data.pairs.forEach((pair) => probeImage(pair.file))
    probeImage(game9Data.scene.file)
})

const currentLevel = computed(() => game9Data.levels[levelIndex.value])
const isLastLevel = computed(() => levelIndex.value === game9Data.levels.length - 1)

function completeLevel() {
    levelDone.value = true
    const next = Math.min(game9Data.levels.length, levelIndex.value + 2)
    if (next > unlocked.value) {
        unlocked.value = next
    }
}

// ── Level 1: CAPTCHA ───────────────────────────────────────────────────────
// Die Kacheln werden bei jedem Levelstart neu gemischt
// tiles ist garantiert ein Array (siehe Initialisierung unten)
const tiles = ref((game9Data.captcha && game9Data.captcha.tiles) ? [...game9Data.captcha.tiles] : [])
const selectedTiles = ref([])
const captchaFeedback = ref(null) // { kind: "ok" | "fail", text }
const flashingWrong = ref([])
const correctCount = computed(() =>
    game9Data.captcha.tiles.filter((tile) => tile.hasNumber).length,
)

function toggleTile(id) {
    if (levelDone.value) return
    if (!selectedTiles.value) selectedTiles.value = []
    selectedTiles.value = selectedTiles.value.includes(id)
        ? selectedTiles.value.filter((item) => item !== id)
        : [...selectedTiles.value, id]
    captchaFeedback.value = null
}

function clearCaptcha() {
    if (levelDone.value) return
    if (selectedTiles.value) selectedTiles.value = []
    captchaFeedback.value = null
    flashingWrong.value = []
}

let wrongFlashTimer = null

function submitCaptcha() {
    if (levelDone.value || !selectedTiles.value || selectedTiles.value.length === 0) return
    attempts.value += 1
    const correctIds = game9Data.captcha.tiles
        .filter((tile) => tile.hasNumber)
        .map((tile) => tile.id)
    const missed = correctIds.filter((id) => !selectedTiles.value.includes(id)).length
    const wrong = selectedTiles.value.filter((id) => !correctIds.includes(id)).length

    if (missed === 0 && wrong === 0) {
        captchaFeedback.value = { kind: "ok", text: game9Data.captcha.okText }
        completeLevel()
        return
    }
    captchaFeedback.value = {
        kind: "fail",
        text: game9Data.captcha.failText(missed, wrong),
    }
    flashingWrong.value = selectedTiles.value.filter((id) => !correctIds.includes(id))
    if (wrongFlashTimer) clearTimeout(wrongFlashTimer)
    wrongFlashTimer = setTimeout(() => {
        flashingWrong.value = []
    }, 600)
}

// ── Level 2: Bild ↔ Beschreibung ───────────────────────────────────────────
const cards = ref([])
const firstPick = ref(null)
const matchedIds = ref([])
const shakeIdx = ref([])
const pairFeedback = ref(null) // { kind: "fail", text }

function shuffled(array) {
    const copy = [...array]
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
}

function buildCards() {
    const deck = []
    game9Data.pairs.forEach((pair) => {
        deck.push({ pairId: pair.id, type: "img" })
        deck.push({ pairId: pair.id, type: "text" })
    })
    return shuffled(deck)
}

const pairOf = (card) => game9Data.pairs.find((pair) => pair.id === card.pairId)
const isMatched = (card) => matchedIds.value.includes(card.pairId)
const matchedCount = computed(() => matchedIds.value.length)

let shakeTimer = null

function onCardClick(index) {
    if (levelDone.value || isMatched(cards.value[index])) return
    if (firstPick.value === null) {
        firstPick.value = index
        pairFeedback.value = null
        return
    }
    if (firstPick.value === index) {
        firstPick.value = null
        return
    }
    attempts.value += 1
    const cardA = cards.value[firstPick.value]
    const cardB = cards.value[index]
    firstPick.value = null
    if (cardA.pairId === cardB.pairId && cardA.type !== cardB.type) {
        matchedIds.value = [...matchedIds.value, cardA.pairId]
        pairFeedback.value = null // kein Feedback bei richtigen Paaren — nur Karten bleiben offen
        if (matchedCount.value === game9Data.pairs.length) completeLevel()
        return
    }
    pairFeedback.value = {
        kind: "fail",
        text: "❌ Nicht zusammengehörig — probier es nochmal!",
    }
    shakeIdx.value = [index]
    if (shakeTimer) clearTimeout(shakeTimer)
    shakeTimer = setTimeout(() => {
        shakeIdx.value = []
    }, 500)
}

// ── Level 3: Objekte umranden (Annotation) ───────────────────────────────────
const scene = game9Data.scene
const foundIds = ref([]) // IDs der umrandeten Töpfe
const userBoxes = ref([]) // { id, x, y, w, h } — aufgezogene Rechtecke (px)
const revealedIds = ref([])
const wrongRect = ref(null) // { x, y, w, h } — Fehlversuch (blinkt rot)
const wrongClicks = ref(0)
const drawStart = ref(null)
const drawRect = ref(null) // gerade gezogenes Rechteck

const pots = scene.pots.map((pot) => ({
    ...pot,
    px: pot.x * scene.viewW,
    py: pot.y * scene.viewH,
    pw: pot.w * scene.viewW,
    ph: pot.h * scene.viewH,
}))

let wrongTimer = null

const svgRef = ref(null)

function toSvgCoords(event) {
    const rect = svgRef.value.getBoundingClientRect()
    return {
        x: ((event.clientX - rect.left) / rect.width) * scene.viewW,
        y: ((event.clientY - rect.top) / rect.height) * scene.viewH,
    }
}

// Maus drücken → Rechteck aufziehen → loslassen → Auswertung
function onScenePointerDown(event) {
    if (levelDone.value || drawStart.value) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    event.preventDefault()
    drawStart.value = toSvgCoords(event)
    drawRect.value = { ...drawStart.value, w: 0, h: 0 }
    window.addEventListener("pointermove", onScenePointerMove)
    window.addEventListener("pointerup", onScenePointerUp)
    window.addEventListener("pointercancel", onScenePointerUp)
}

function onScenePointerMove(event) {
    if (!drawStart.value) return
    const point = toSvgCoords(event)
    drawRect.value = {
        x: Math.min(drawStart.value.x, point.x),
        y: Math.min(drawStart.value.y, point.y),
        w: Math.abs(point.x - drawStart.value.x),
        h: Math.abs(point.y - drawStart.value.y),
    }
}

function onScenePointerUp() {
    window.removeEventListener("pointermove", onScenePointerMove)
    window.removeEventListener("pointerup", onScenePointerUp)
    window.removeEventListener("pointercancel", onScenePointerUp)
    const rect = drawRect.value
    drawStart.value = null
    drawRect.value = null
    // Mini-Rechtecke (Klicks/Frickel) ignorieren
    if (!rect || rect.w < scene.minRectSize || rect.h < scene.minRectSize) return
    if (levelDone.value) return
    attempts.value += 1
    const rectArea = rect.w * rect.h
    let matched = null
    for (const pot of pots) {
        if (foundIds.value.includes(pot.id)) continue
        // Überlappung: Anteil der Topffläche, den das Rechteck abdeckt
        const ix = Math.max(
            0,
            Math.min(rect.x + rect.w, pot.px + pot.pw) - Math.max(rect.x, pot.px),
        )
        const iy = Math.max(
            0,
            Math.min(rect.y + rect.h, pot.py + pot.ph) - Math.max(rect.y, pot.py),
        )
        const overlap = (ix * iy) / (pot.pw * pot.ph)
        // Schutz vor Schummeln: Das Rechteck darf nicht beliebig groß sein
        const sizeOk = rectArea <= pot.pw * pot.ph * scene.sizeShare
        if (overlap >= scene.hitShare && sizeOk) {
            matched = pot
            break
        }
    }
    if (matched) {
        foundIds.value = [...foundIds.value, matched.id]
        userBoxes.value = [...userBoxes.value, { id: matched.id, ...rect }]
        if (foundIds.value.length === pots.length) completeLevel()
        return
    }
    wrongClicks.value += 1
    wrongRect.value = rect
    if (wrongTimer) clearTimeout(wrongTimer)
    wrongTimer = setTimeout(() => {
        wrongRect.value = null
    }, 600)
}

function revealSolution() {
    if (levelDone.value) return
    revealedIds.value = pots.map((pot) => pot.id)
    completeLevel()
}

// ── Navigation ─────────────────────────────────────────────────────────────
function enterLevel(index) {
    if (index < 0 || index >= game9Data.levels.length) return
    if (index + 1 > unlocked.value) return
    levelIndex.value = index
    levelDone.value = false
    attempts.value = 0
    // Level-State RETURN: tiles ALLES neu mischen, aber sicher initialisieren
    tiles.value = (game9Data.captcha && game9Data.captcha.tiles) ? shuffled(game9Data.captcha.tiles) : []
    selectedTiles.value = []
    captchaFeedback.value = null
    flashingWrong.value = []
    cards.value = buildCards()
    firstPick.value = null
    matchedIds.value = []
    shakeIdx.value = []
    pairFeedback.value = null
    foundIds.value = []
    userBoxes.value = []
    revealedIds.value = []
    wrongRect.value = null
    drawStart.value = null
    drawRect.value = null
    wrongClicks.value = 0
    view.value = "play"
}

function startGame() {
    // Immer mit Level 1 beginnen — weitere Level sind über die
    // Level-Chips oben erreichbar
    enterLevel(0)
}

function nextStep() {
    if (isLastLevel.value) {
        view.value = "debrief"
        return
    }
    enterLevel(levelIndex.value + 1)
}

function restart() {
    enterLevel(0)
}

function finish() {
    emit("completed")
}

function backToIntro() {
    view.value = "intro"
}

onBeforeUnmount(() => {
    if (wrongFlashTimer) clearTimeout(wrongFlashTimer)
    if (shakeTimer) clearTimeout(shakeTimer)
    if (wrongTimer) clearTimeout(wrongTimer)
})
</script>

<template>
    <div class="game9-root mini-game-box">
        <!-- ══ Startscreen („Unsichtbare Arbeit“) ══ -->
        <div v-if="view === 'intro'" class="game9-overview">
            <h2 class="game9-title">{{ game9Data.title }}</h2>

            <Game9StartArt class="game9-art" />

            <div class="game9-task-box">
                <div class="game9-task-inner">
                    <span class="game9-task-label">{{ game9Data.task.label }}</span>
                    <p class="game9-task-text">{{ game9Data.task.text }}</p>
                </div>
            </div>

            <BaseButton class="game9-start-cta" variant="primary" size="md" @click="startGame">
                Los geht’s
            </BaseButton>
        </div>

        <!-- ══ Spiel ══ -->
        <div v-else-if="view === 'play'" class="game-screen game9-play">
            <div class="game9-header-row">
                <div class="game9-level-chips">
                    <button
                        v-for="(level, index) in game9Data.levels"
                        :key="level.id"
                        type="button"
                        class="game9-chip"
                        :class="{ current: index === levelIndex, locked: index + 1 > unlocked }"
                        :disabled="index + 1 > unlocked"
                        @click="enterLevel(index)"
                    >
                        {{ index + 1 > unlocked ? "🔒" : "" }} Level {{ level.id }}
                    </button>
                </div>
                <span class="game9-attempts">Versuche: {{ attempts }}</span>
                <button class="game9-back-button" type="button" @click="backToIntro">
                    ← Intro
                </button>
            </div>

            <!-- ── Level 1: CAPTCHA ── -->
            <template v-if="levelIndex === 0">
                <h2>Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist.</h2>
                <p class="game9-task">{{ game9Data.captcha.task }}</p>

                <div class="game9-captcha-grid">
                    <!-- Kacheln nur anzeigen, wenn da welche sind -->
                    <template v-if="tiles.length > 0">
                        <button
                            v-for="tile in tiles"
                            :key="tile.id"
                            type="button"
                            class="game9-tile"
                            :class="{
                                selected: selectedTiles.includes(tile.id),
                                wrong: flashingWrong.includes(tile.id),
                            }"
                            :disabled="levelDone"
                            :aria-label="tile.alt"
                            @click="toggleTile(tile.id)"
                        >
                            <img
                                v-if="imgOk[tile.file]"
                                :src="tile.file"
                                :alt="tile.alt"
                            />
                            <span v-else class="game9-tile-fallback" aria-hidden="true">
                                {{ tile.fallback }}
                            </span>
                            <span v-if="selectedTiles.includes(tile.id)" class="game9-tile-check">
                                ✓
                            </span>
                        </button>
                    </template>
                    <template v-else>
                        <p class="game9-task">Keine Kacheln zum Spielen vorhanden.</p>
                    </template>
                </div>

                <!-- Absenden-Button für Level 1 -->
                <div v-if="tiles.length > 0" class="game9-submit-row">
                    <BaseButton
                        class="game9-cta"
                        variant="primary"
                        size="md"
                        @click="submitCaptcha"
                        :disabled="selectedTiles.length === 0"
                    >
                        Absenden
                    </BaseButton>
                </div>

                <!-- Level geschafft: Auflösung + Weiter -->
                <div v-if="levelDone" class="game9-level-done game9-level-done--flow">
                    <strong>
                        ✅ Level {{ currentLevel.id }} geschafft — alle
                        {{ correctCount }} Zahlen-Kacheln gefunden!
                    </strong>
                    <p>{{ currentLevel.rule }}</p>
                    <BaseButton class="game9-cta" variant="primary" size="md" @click="nextStep">
                        Weiter zu Level {{ currentLevel.id + 1 }}
                    </BaseButton>
                </div>
            </template>

            <!-- ── Level 2: Bild ↔ Beschreibung ── -->
            <template v-else-if="levelIndex === 1">
                <h2>Verbind jedes Bild mit der passenden Beschreibung.</h2>
                <p class="game9-task">
                    Klicke auf die Bilder, um sie auszuwählen.
                </p>

                <div class="game9-cards">
                    <button
                        v-for="(card, index) in cards"
                        :key="index"
                        type="button"
                        class="game9-card"
                        :class="[
                            card.type === 'img' ? 'is-img' : 'is-text',
                            {
                                selected: firstPick === index,
                                matched: isMatched(card),
                                shake: shakeIdx.includes(index),
                            },
                        ]"
                        :disabled="isMatched(card) || levelDone"
                        @click="onCardClick(index)"
                    >
                        <template v-if="card.type === 'img'">
                            <img
                                v-if="imgOk[pairOf(card).file]"
                                :src="pairOf(card).file"
                                :alt="pairOf(card).label"
                            />
                            <span v-else class="game9-card-fallback" aria-hidden="true">
                                {{ pairOf(card).fallback }}
                            </span>
                        </template>
                        <template v-else>
                            <span class="game9-card-text">{{ pairOf(card).text }}</span>
                        </template>
                        <span v-if="isMatched(card)" class="game9-card-check" aria-hidden="true">✓</span>
                    </button>
                </div>

                <div class="game9-status">
                    Richtig zugeordnet: {{ matchedCount }} von {{ game9Data.pairs.length }} ·
                    Versuche: {{ attempts }}
                </div>

                <div
                    v-if="pairFeedback"
                    class="game9-feedback"
                    :class="pairFeedback.kind === 'ok' ? 'is-ok' : 'is-fail'"
                >
                    {{ pairFeedback.text }}
                </div>

                <!-- Level geschafft: Auflösung + Weiter -->
                <div v-if="levelDone" class="game9-level-done game9-level-done--flow">
                    <strong>
                        ✅ Level {{ currentLevel.id }} geschafft — alle
                        {{ game9Data.pairs.length }} Paare nach
                        {{ attempts }} {{ attempts === 1 ? "Versuch" : "Versuchen" }}!
                    </strong>
                    <p>{{ currentLevel.rule }}</p>
                    <BaseButton class="game9-cta" variant="primary" size="md" @click="nextStep">
                        {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${currentLevel.id + 1}` }}
                    </BaseButton>
                </div>
            </template>

            <!-- ── Level 3: Objekte umranden (Annotation) ── -->
            <template v-else>
                <h2>Umrande das Objekt!</h2>
                <p class="game9-task">{{ scene.task }}</p>

                <div class="game9-stage">
                    <svg
                        ref="svgRef"
                        class="game9-svg game9-annotate"
                        :viewBox="`0 0 ${scene.viewW} ${scene.viewH}`"
                        role="img"
                        aria-label="Regal mit vielen Blumentöpfen"
                        @pointerdown="onScenePointerDown"
                    >
                        <!-- Eigener Blumentopf-Foto-Slot -->
                        <image
                            v-if="imgOk[scene.file]"
                            :href="scene.file"
                            :xlink:href="scene.file"
                            :width="scene.viewW"
                            :height="scene.viewH"
                            preserveAspectRatio="none"
                        />
                        <g v-if="!imgOk[scene.file]">
                            <rect width="600" height="900" fill="#f2efe4" />
                            <text
                                x="300"
                                y="450"
                                text-anchor="middle"
                                font-size="28"
                                fill="#b45a33"
                            >Bild fehlt</text>
                        </g>

                        <!-- Aufgedeckte Töpfe (Lösung zeigen): gestrichelt orange -->
                        <g pointer-events="none">
                            <template v-for="pot in pots" :key="'reveal-' + pot.id">
                                <rect
                                    v-if="revealedIds.includes(pot.id) && !foundIds.includes(pot.id)"
                                    :x="pot.px"
                                    :y="pot.py"
                                    :width="pot.pw"
                                    :height="pot.ph"
                                    rx="3"
                                    fill="none"
                                    stroke="#e0673c"
                                    stroke-width="3"
                                    stroke-dasharray="7 6"
                                />
                            </template>
                        </g>

                        <!-- Umrandete Töpfe: blauer Kasten + ✓ -->
                        <g v-for="box in userBoxes" :key="'box-' + box.id" pointer-events="none">
                            <rect
                                :x="box.x"
                                :y="box.y"
                                :width="box.w"
                                :height="box.h"
                                rx="3"
                                fill="rgba(11, 39, 198, 0.12)"
                                stroke="#0b27c6"
                                stroke-width="3"
                            />
                            <circle
                                :cx="box.x + box.w / 2"
                                :cy="box.y + box.h / 2"
                                r="13"
                                fill="#0b27c6"
                            />
                            <text
                                :x="box.x + box.w / 2"
                                :y="box.y + box.h / 2 + 5"
                                text-anchor="middle"
                                font-size="15"
                                font-weight="bold"
                                fill="#fff"
                            >✓</text>
                        </g>

                        <!-- Live gezogenes Rechteck -->
                        <rect
                            v-if="drawRect"
                            :x="drawRect.x"
                            :y="drawRect.y"
                            :width="drawRect.w"
                            :height="drawRect.h"
                            fill="rgba(255, 255, 255, 0.15)"
                            stroke="#fff"
                            stroke-width="2.5"
                            stroke-dasharray="6 5"
                            pointer-events="none"
                        />

                        <!-- Fehl-Rechteck: blinkt kurz rot -->
                        <rect
                            v-if="wrongRect"
                            :x="wrongRect.x"
                            :y="wrongRect.y"
                            :width="wrongRect.w"
                            :height="wrongRect.h"
                            rx="3"
                            fill="rgba(224, 103, 60, 0.18)"
                            stroke="#e0673c"
                            stroke-width="3"
                            pointer-events="none"
                        />
                    </svg>

                    <!-- Level geschafft -->
                    <div v-if="levelDone" class="game9-level-done">
                        <strong>
                            ✅ Level {{ currentLevel.id }} geschafft — alle
                            {{ pots.length }} Blumentöpfe umrandet
                            <template v-if="wrongClicks"> ({{ wrongClicks }} {{ wrongClicks === 1 ? "Fehlversuch" : "Fehlversuche" }})</template>!
                        </strong>
                        <p>{{ currentLevel.rule }}</p>
                        <BaseButton class="game9-cta" variant="primary" size="md" @click="nextStep">
                            {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${currentLevel.id + 1}` }}
                        </BaseButton>
                    </div>
                </div>

                <div class="game9-status">
                    Umrandet: {{ foundIds.length }} von {{ pots.length }}
                    <template v-if="wrongClicks"> · Fehlversuche: {{ wrongClicks }}</template>
                    · Versuche: {{ attempts }}
                </div>

                <div v-if="!levelDone" class="game9-check-row">
                    <button class="game9-mini-button" type="button" @click="revealSolution">
                        💡 Lösung zeigen
                    </button>
                </div>
            </template>
        </div>

        <!-- ══ Aufklärung ══ -->
        <div v-else class="game-screen game9-debrief">
            <div class="game9-header-row">
                <button
                    class="game9-back-button"
                    type="button"
                    @click="enterLevel(game9Data.levels.length - 1)"
                >
                    ← Level 3
                </button>
            </div>

            <div class="game-icon">🧑‍💻</div>
            <h2>{{ game9Data.debrief.title }}</h2>

            <div class="game9-learn-box">
                <strong>⚠️ Das Wichtigste</strong>
                {{ game9Data.debrief.text }}
            </div>

            <div class="game9-actions">
                <BaseButton class="game9-cta" variant="primary" size="md" @click="restart">
                    Nochmal spielen
                </BaseButton>
                <BaseButton class="game9-cta" variant="primary" size="md" @click="finish">
                    Abschließen ✅
                </BaseButton>
            </div>
        </div>
    </div>
</template>

<style scoped>
.game9-root {
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    background: transparent;
    box-shadow: none;
    border-radius: 0;
    padding: 0;
    padding-right: 6px;
    zoom: 1.05;
    max-height: calc(calc(100vh - 28px) / 1.05);
    overflow-y: auto;
    touch-action: pan-y;
    /* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text */
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    color: #4a382e;
}

.game9-root h2 {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    color: #e0673c;
    font-weight: 600;
    letter-spacing: -0.3px;
}

.game9-cta {
    margin-top: 14px;
}

/* ── Startscreen: 1:1-Bühne wie bei Game 2/3/4/6/7/8 ──
   Alle Positionen sind Prozentwerte des Figma-Frames (1920×1080),
   Maße und Typografie hängen an cqh (1 cqh = 1 % der Bühnenhöhe =
   10,8 Frame-px). Die Obergrenze folgt dem Game-9-Root (zoom 1.05),
   damit nichts scrollt. */
.game9-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.05);
    container-type: size;
    text-align: center;
}

/* Titel: Cabinet Grotesk Bold 54, orange, zentriert (Frame-Farbe
   #e56837) */
.game9-overview .game9-title {
    position: absolute;
    top: 7.037%; /* 76/1080 */
    left: 0;
    right: 0;
    margin: 0;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 5cqh; /* 54/10,8 */
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.1cqh; /* -1,08/10,8 */
    color: #e56837;
}

/* Illustration: 966×421 (Frame 840×366 × 1,15 — „Animation etwas
   größer“, Nutzerwunsch), top 184/1080, exakt mittig — vermessen gegen
   die SVG-Ebenen (Autos-Strasse/Maus) */
.game9-overview .game9-art {
    position: absolute;
    top: 17.037%; /* 184/1080 */
    left: 50%;
    transform: translateX(-50%);
    width: 89.444cqh; /* 966/10,8 */
    height: 38.981cqh; /* 421/10,8 */
}

/* Aufgabe-Box: 1243×254, Creme, Radius 32 */
.game9-overview .game9-task-box {
    position: absolute;
    top: 60.093%; /* 649/1080 */
    left: 0;
    right: 0;
    width: 115.093cqh; /* 1243/10,8 */
    min-height: 23.519cqh; /* 254/10,8 */
    margin: 0 auto;
    padding: 2.963cqh; /* 32/10,8 */
    border-radius: 2.963cqh;
    background: #fff5ef;
    display: flex;
    justify-content: center;
    text-align: left;
}

/* Textblock: 1074 Frame-px breit, horizontal im Box-Zentrum */
.game9-task-inner {
    width: 99.444cqh; /* 1074/10,8 */
}

/* „Probiere es selbst aus!“ + Fließtext: Lora 27, einheitliche
   42-px-Zeilenhöhe */
.game9-overview .game9-task-label {
    display: block;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-size: 2.5cqh; /* 27/10,8 */
    font-weight: 700;
    line-height: 3.889cqh; /* 42/10,8 */
    color: #e56837;
}

.game9-overview .game9-task-text {
    margin: 0;
    font-size: 2.5cqh;
    font-weight: 600;
    line-height: 3.889cqh;
    color: #2b2b2b;
}

/* CTA „Los geht’s“: Orange-Pill, Text 28 Extrabold (eigene Klasse —
   .game9-cta bringt einen Fließtext-Margin mit) */
.game9-overview .game9-start-cta {
    position: absolute;
    top: 87.222%; /* 942/1080 */
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    padding: 2.222cqh 3.704cqh; /* 24/40 */
    border-radius: 999px;
    background: #e56837;
    box-shadow: none;
    font-size: 2.593cqh; /* 28/10,8 */
    font-weight: 800;
    line-height: 2.87cqh; /* 31/10,8 */
    letter-spacing: normal;
}

.game9-header-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 26px;
    margin-bottom: 10px;
}

.game9-level-chips {
    display: flex;
    gap: 6px;
    flex: 1;
}

.game9-chip {
    padding: 5px 12px;
    border: 1.5px solid #ffd8c9;
    border-radius: 999px;
    background: #fff;
    color: #b45a33;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 12.5px;
    cursor: pointer;
}

.game9-chip:hover:not(:disabled) {
    background: #ffece3;
}

.game9-chip.current {
    border-color: #e0673c;
    background: #e0673c;
    color: #fff;
}

.game9-chip.locked {
    opacity: 0.55;
    cursor: not-allowed;
}

.game9-attempts {
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 12.5px;
    color: #8a7a70;
    white-space: nowrap;
}

.game9-back-button {
    border: 1px solid #ffd8c9;
    background: #fff;
    color: #e0673c;
    border-radius: 999px;
    padding: 5px 12px;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 12.5px;
    cursor: pointer;
}

.game9-back-button:hover {
    background: #ffece3;
}

.game9-task {
    max-width: 680px;
    margin: 0 auto 12px;
    font-size: 14px;
}

/* ── Level 1: CAPTCHA ── */
.game9-captcha-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    max-width: 560px;
    margin: 0 auto;
}

.game9-tile {
    position: relative;
    aspect-ratio: 1 / 1;
    border: 3px solid #d9c9bd;
    border-radius: 12px;
    background: #fff;
    padding: 0;
    cursor: pointer;
    overflow: hidden;
    transition: border-color 0.15px ease, transform 0.15px ease;
}

.game9-tile img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    pointer-events: none;
}

.game9-tile-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    font-size: 56px;
    background: #fdf8f3;
}

.game9-tile:hover:not(:disabled) {
    transform: translateY(-2px);
}

.game9-tile.selected {
    border-color: #0b27c6;
}

.game9-tile-check {
    position: absolute;
    top: 6px;
    left: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #0b27c6;
    color: #f2efe4;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 13px;
}

.game9-tile.wrong {
    border-color: #e0673c;
    background: #ffece3;
    animation: game9-shake 0.3px ease;
}

.game9-check-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 14px;
}

.game9-mini-button {
    border: 1px solid #ffd8c9;
    background: #fff;
    color: #b45a33;
    border-radius: 999px;
    padding: 9px 16px;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
    font-size: 12.5px;
    cursor: pointer;
}

.game9-mini-button:hover:not(:disabled) {
    background: #ffece3;
}

.game9-feedback {
    max-width: 560px;
    margin: 12px auto 0;
    padding: 8px 14px;
    border-radius: 12px;
    font-size: 13.5px;
    text-align: center;
}

.game9-feedback.is-ok {
    border: 1.5px solid #0b27c6;
    background: rgba(11, 39, 198, 0.07);
    color: #0b27c6;
}

.game9-feedback.is-fail {
    border: 1.5px solid #e0673c;
    background: #ffece3;
    color: #c4552e;
}

/* ── Level 2: Karten ── */
.game9-cards {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
    max-width: 850px;
    margin: 0 auto;
}

.game9-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    /* Quadratisch wie die 500×500-Bilder — so füllt jedes Bild die Karte */
    aspect-ratio: 1 / 1;
    padding: 0;
    border: 2.5px solid #d9c9bd;
    border-radius: 14px;
    background: #fff;
    cursor: pointer;
    overflow: hidden;
    text-align: center;
    transition:
        border-color 0.15px ease,
        transform 0.15px ease,
        box-shadow 0.15px ease;
}

.game9-card.is-img {
    padding: 0;
}

.game9-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 0;
    pointer-events: none;
}

/* Textkarten behalten Innenabstand für die Beschreibung */
.game9-card.is-text {
    padding: 10px;
}

.game9-card-fallback {
    font-size: 44px;
    line-height: 1;
}

.game9-card-text {
    font-family: var(--pp-body-font, Lora, Georgia, serif);
    font-size: 13.5px;
    line-height: 1.4;
    color: #4a382e;
}

.game9-card:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 4px 10px rgba(74, 56, 46, 0.12);
}

.game9-card.selected {
    border-color: #0b27c6;
    box-shadow: 0 0 0 3px rgba(11, 39, 198, 0.12);
}

.game9-card-check {
    position: absolute;
    top: 6px;
    right: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #0b27c6;
    color: #f2efe4;
    font-size: 12px;
    font-weight: 700;
}

.game9-status {
    max-width: 680px;
    margin: 12px auto 0;
    padding: 5px 12px;
    border: 1px dashed #e3c3ae;
    border-radius: 10px;
    background: #fdf8f3;
    font-weight: 600;
    text-align: center;
    font-size: 13.5px;
}

@keyframes game9-shake {
    0%,
    100% {
        transform: translateX(0);
    }
    25% {
        transform: translateX(-5px);
    }
    50% {
        transform: translateX(5px);
    }
    75% {
        transform: translateX(-3px);
    }
}

/* ── Level 3: Annotationsszene (Hochformat) ── */
.game9-stage {
    position: relative;
    max-width: 560px;
    margin: 0 auto;
    border: 1px solid #ffd8c9;
    border-radius: 18px;
    background: #fdf8f3;
    overflow: hidden;
}

.game9-svg {
    display: block;
    width: 100%;
    height: auto;
}

/* Rechtecke aufziehen: Fadenkreuz, kein Text-Markieren beim Ziehen */
.game9-annotate {
    cursor: crosshair;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
}

.game9-marker-pulse {
    animation: game9-pulse 1.6px ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: center;
}

@keyframes game9-pulse {
    0%,
    100% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.15);
        opacity: 0.75;
    }
}

.game9-level-done {
    position: absolute;
    left: 50%;
    bottom: 14px;
    transform: translateX(-50%);
    width: min(520px, calc(100% - 32px));
    padding: 12px 16px;
    border: 1px solid #ffd8c9;
    border-left: 4px solid #e0673c;
    border-radius: 14px;
    background: #ffece3;
    text-align: left;
    z-index: 2;
}

.game9-level-done strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
}

.game9-level-done p {
    margin: 0 0 2px;
    font-size: 12.5px;
    line-height: 1.45;
    color: #6b4a3a;
}

/* Fluss-Variante (Level 1/2): normal im Textfluss statt absolut */
.game9-level-done--flow {
    position: static;
    transform: none;
    width: min(680px, 100%);
    margin: 12px auto 0;
}

/* ── Aufklärung ── */
.game9-learn-box {
    max-width: 700px;
    margin: 6px auto 0;
    padding: 10px 14px;
    border: 1px solid #ffd8c9;
    border-left: 4px solid #e0673c;
    border-radius: 12px;
    background: #ffece3;
    text-align: left;
    font-size: 13.5px;
    line-height: 1.55;
}

.game9-learn-box strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font, "Cabinet Grotesk", Inter, sans-serif);
    font-weight: 700;
}

.game9-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 6px;
}

@media (max-width: 760px) {
    .game9-cards {
        grid-template-columns: repeat(2, 1fr);
    }

    .game9-captcha-grid {
        max-width: 100%;
    }
}
</style>