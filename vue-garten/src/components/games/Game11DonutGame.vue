<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import "@/assets/game-shared.css"
import BackButton from "@/components/ui/BackButton.vue"
import BaseButton from "@/components/ui/BaseButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"
import { game11Data } from "@/data/games/game11"

// Mini-Game 11 „Donut-Box" (Thema Token): Backwaren und Getränke werden
// per Drag-and-Drop in Bestell-Boxen gepackt. Jede Box steht für
// ein Token, jeder Artikel für einen Bestandteil eines Texts. Level 5 zeigt
// vereinfachtes Byte Pair Encoding als Combo-Rezept.
//
// Bild-Slots sind eigene Dateien (images/game11/…); fehlt eine Datei, greift
// der Emoji-Fallback (Image-Probe wie in Game 9).

const emit = defineEmits(["completed"])

const view = ref("intro")
const levelIndex = ref(0)
// Freigeschaltetes Level — bewusst NICHT persistiert: Jeder Besuch startet
// bei Level 1, Freischaltungen gelten nur innerhalb der Sitzung.
const unlocked = ref(1)
const levelDone = ref(false)
const attempts = ref(0)

// Startscreen-Text (Übergang bis der finale Inhalt kommt): Willkommens-
// satz + Mechanik-Tipp aus den Daten. Die howto-Schritte (Emoji-Liste)
// wandern mit dem finalen Inhalt zurück auf den Startscreen.
const introTaskText = computed(
    () => `${game11Data.intro.text}\n${game11Data.intro.hint}`,
)

// ── Bild-Probe: existiert die Datei, wird sie benutzt — sonst Emoji ──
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
    Object.values(game11Data.pieces).forEach((piece) => probeImage(piece.file))
    game11Data.levels.forEach((level) => {
        if (level.bpe) {
            level.bpe.rounds.forEach((round) => probeImage(round.fused.file))
        }
    })
})

const level = computed(() => game11Data.levels[levelIndex.value])
const isLastLevel = computed(() => levelIndex.value === game11Data.levels.length - 1)
const isBpe = computed(() => !!level.value.bpe)

function completeLevel() {
    levelDone.value = true
    const next = Math.min(game11Data.levels.length, levelIndex.value + 2)
    if (next > unlocked.value) {
        unlocked.value = next
    }
}

// ── Pack-Zustand ───────────────────────────────────────────────────────────
// placements: pieceId → boxId (null/undefiniert = liegt auf der Arbeitsfläche)
const placements = ref({})
const selectedPiece = ref(null) // Klick-Fallback: erst Stück, dann Box
const feedback = ref(null) // { kind: "ok" | "fail", text }
const shakeBox = ref(null)

const levelPieces = computed(() =>
    isBpe.value
        ? []
        : level.value.pieces.map((id) => ({ id, ...game11Data.pieces[id] })),
)

// Arbeitsfläche zeigt nur NOCH NICHT gepackte Stücke — ist ein Stück in
// einer Box, verschwindet es vom Regal (Nutzerwunsch 12/2026).
const trayPieces = computed(() =>
    levelPieces.value.filter((piece) => !placements.value[piece.id]),
)

const boxContents = computed(() => {
    const map = {}
    level.value.boxes.forEach((box) => {
        map[box.id] = []
    })
    Object.entries(placements.value).forEach(([pieceId, boxId]) => {
        if (boxId && map[boxId]) map[boxId].push(pieceId)
    })
    return map
})

const packedCount = computed(
    () => levelPieces.value.filter((piece) => placements.value[piece.id]).length,
)

function pieceOf(id) {
    return { id, ...game11Data.pieces[id] }
}

function clearSelection() {
    selectedPiece.value = null
}

function resetFeedback() {
    feedback.value = null
}

function flashShake(boxId) {
    shakeBox.value = boxId
    if (shakeTimer) clearTimeout(shakeTimer)
    shakeTimer = setTimeout(() => {
        shakeBox.value = null
    }, 450)
}

function placePiece(pieceId, boxId) {
    if (levelDone.value || !boxId) return
    const box = level.value.boxes.find((item) => item.id === boxId)
    if (!box) return
    const current = placements.value[pieceId]
    if (current === boxId) return
    const filled = boxContents.value[boxId].length
    const leaving = current ? 1 : 0
    if (filled - leaving >= box.size) {
        flashShake(boxId)
        feedback.value = { kind: "fail", text: game11Data.feedback.boxFull }
        return
    }
    placements.value = { ...placements.value, [pieceId]: boxId }
    clearSelection()
    resetFeedback()
}

function returnToTray(pieceId) {
    if (levelDone.value) return
    const copy = { ...placements.value }
    delete copy[pieceId]
    placements.value = copy
    clearSelection()
    resetFeedback()
}

// ── Klick-Fallback: Stück wählen → Box anklicken; gepacktes Stück: zurück ──
// Nach einem Drag würde der Browser noch ein Click-Event feuern — das
// unterdrücken wir kurzzeitig.
let dragJustEnded = false

function isClickSuppressed() {
    return dragJustEnded
}

function onPieceClick(pieceId, boxId) {
    if (levelDone.value || isClickSuppressed()) return
    if (boxId) {
        returnToTray(pieceId)
        return
    }
    if (selectedPiece.value === pieceId) {
        clearSelection()
        return
    }
    selectedPiece.value = pieceId
    resetFeedback()
}

function onBoxClick(boxId) {
    if (levelDone.value || isClickSuppressed()) return
    if (selectedPiece.value) {
        placePiece(selectedPiece.value, boxId)
    }
}

// ── Drag & Drop (Pointer-Events, mit Klick-Erkennung) ─────────────────────
const drag = ref(null) // { pieceId, fromBox, x, y, moved }
const dragGhostStyle = ref({})

function onPiecePointerDown(event, pieceId, boxId) {
    if (levelDone.value || drag.value) return
    if (event.button !== undefined && event.button !== 0) return
    drag.value = {
        pieceId,
        fromBox: boxId ?? null,
        startX: event.clientX,
        startY: event.clientY,
        x: event.clientX,
        y: event.clientY,
        moved: false,
    }
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerCancel)
}

function onPointerMove(event) {
    if (!drag.value) return
    drag.value.x = event.clientX
    drag.value.y = event.clientY
    const dx = event.clientX - drag.value.startX
    const dy = event.clientY - drag.value.startY
    if (!drag.value.moved && dx * dx + dy * dy > 36) {
        drag.value.moved = true
        clearSelection()
    }
    dragGhostStyle.value = {
        left: `${event.clientX}px`,
        top: `${event.clientY}px`,
    }
}

function dropTargetAt(x, y) {
    const element = document.elementFromPoint(x, y)
    return element?.closest("[data-box-id]")?.getAttribute("data-box-id") ?? null
}

function onPointerUp(event) {
    const state = drag.value
    detachPointerListeners()
    if (!state) return
    drag.value = null
    if (!state.moved) return
    dragJustEnded = true
    suppressTimer = setTimeout(() => {
        dragJustEnded = false
    }, 150)
    const targetBox = dropTargetAt(event.clientX, event.clientY)
    if (isBpe.value) {
        // Level 5: nur der Combo-Tresen ist ein Ziel
        if (targetBox === "fusion") {
            addBpePart(state.pieceId)
        } else if (!targetBox && fusionParts.value.includes(state.pieceId)) {
            removeBpePart(state.pieceId)
        }
        return
    }
    if (targetBox) {
        placePiece(state.pieceId, targetBox)
    } else if (state.fromBox) {
        // Auf die Arbeitsfläche gezogen → zurück ins Regal
        returnToTray(state.pieceId)
    }
}

function onPointerCancel() {
    detachPointerListeners()
    drag.value = null
}

function detachPointerListeners() {
    window.removeEventListener("pointermove", onPointerMove)
    window.removeEventListener("pointerup", onPointerUp)
    window.removeEventListener("pointercancel", onPointerCancel)
}

const dragPiece = computed(() =>
    drag.value?.moved ? pieceOf(drag.value.pieceId) : null,
)

// ── Prüfen (Level 1–4, 6) ──────────────────────────────────────────────────
function checkPacking() {
    if (levelDone.value) return
    attempts.value += 1
    const unpacked = levelPieces.value.filter((piece) => !placements.value[piece.id])
    if (unpacked.length > 0) {
        feedback.value = {
            kind: "fail",
            text: game11Data.feedback.notPacked(unpacked.length),
        }
        return
    }
    // Gleichwertige Boxen (gleiche Größe + gleiches Etikett) dürfen ihren
    // Inhalt gegenseitig tauschen — z. B. Wasabi und Ingwer beliebig auf die
    // zwei Solo-/Mini-Boxen verteilen. Deshalb wird pro Äquivalenz-Gruppe der
    // Gesamtinhalt verglichen, nicht jede Box einzeln.
    const expectedByGroup = new Map()
    const actualByGroup = new Map()
    let wrongBoxes = 0
    level.value.boxes.forEach((box) => {
        // anyDistribution (Level 1): Etiketten spielen keine Rolle —
        // gleich große Boxen sind beliebig vertauschbar.
        const key = level.value.anyDistribution
            ? `${box.size}`
            : `${box.size}|${box.label}`
        if (!expectedByGroup.has(key)) {
            expectedByGroup.set(key, [])
            actualByGroup.set(key, [])
        }
        expectedByGroup.get(key).push(...level.value.solution[box.id])
        actualByGroup.get(key).push(...boxContents.value[box.id])
        const expected = [...level.value.solution[box.id]].sort().join("|")
        const actual = [...boxContents.value[box.id]].sort().join("|")
        if (expected !== actual) wrongBoxes += 1
    })
    let wrongGroups = 0
    expectedByGroup.forEach((expected, key) => {
        const actual = [...actualByGroup.get(key)].sort().join("|")
        if ([...expected].sort().join("|") !== actual) wrongGroups += 1
    })
    if (wrongGroups === 0) {
        feedback.value = { kind: "ok", text: "✅ Perfekt gepackt!" }
        completeLevel()
        return
    }
    feedback.value = {
        kind: "fail",
        text: game11Data.feedback.wrong(wrongBoxes),
    }
}

// ── Level 5: BPE-Fusion ────────────────────────────────────────────────────
const bpe = computed(() => level.value.bpe)
const bpeRound = computed(() => bpe.value?.rounds[bpeRoundIndex.value] ?? null)
const bpeRoundIndex = ref(0)
const bpeShelf = ref([]) // entstandene Combos
const fusionParts = ref([]) // pieceIds auf dem Combo-Tresen
const merging = ref(false)
const fusionFlash = ref(false)

const bpeRoundPieces = computed(() =>
    (bpeRound.value?.parts ?? []).map((id) => pieceOf(id)),
)

// Im Regal liegen nur Artikel, die noch NICHT auf dem Combo-Tresen sind
const bpeTrayPieces = computed(() =>
    bpeRoundPieces.value.filter((piece) => !fusionParts.value.includes(piece.id)),
)

const bpePlaced = computed(
    () => fusionParts.value.length >= (bpeRound.value?.parts.length ?? 2),
)

function addBpePart(pieceId) {
    if (levelDone.value || merging.value) return
    if (fusionParts.value.includes(pieceId)) return
    if (fusionParts.value.length >= 2) {
        flashShake("fusion")
        feedback.value = { kind: "fail", text: game11Data.feedback.boxFull }
        return
    }
    fusionParts.value = [...fusionParts.value, pieceId]
    resetFeedback()
    if (fusionParts.value.length === 2) startMerge()
}

function removeBpePart(pieceId) {
    if (levelDone.value || merging.value) return
    fusionParts.value = fusionParts.value.filter((id) => id !== pieceId)
    resetFeedback()
}

function onBpePieceClick(pieceId) {
    if (levelDone.value || merging.value || isClickSuppressed()) return
    if (fusionParts.value.includes(pieceId)) {
        removeBpePart(pieceId)
        return
    }
    addBpePart(pieceId)
}

function onFusionBoxClick() {
    if (isClickSuppressed()) return
    if (selectedPiece.value) {
        selectedPiece.value = null
    }
}

function onBpePointerDown(event, pieceId) {
    onPiecePointerDown(event, pieceId, null)
}

function startMerge() {
    merging.value = true
    fusionFlash.value = true
    attempts.value += 1
    mergeTimer = setTimeout(() => {
        bpeShelf.value = [...bpeShelf.value, { ...bpeRound.value.fused }]
        fusionParts.value = []
        fusionFlash.value = false
        merging.value = false
        if (bpeRoundIndex.value < bpe.value.rounds.length - 1) {
            bpeRoundIndex.value += 1
        } else {
            feedback.value = { kind: "ok", text: "✅ Rezept abgeschlossen!" }
            completeLevel()
        }
    }, 900)
}

// ── Navigation ─────────────────────────────────────────────────────────────
let shakeTimer = null
let mergeTimer = null
let suppressTimer = null

function enterLevel(index) {
    if (index < 0 || index >= game11Data.levels.length) return
    if (index + 1 > unlocked.value) return
    levelIndex.value = index
    levelDone.value = false
    attempts.value = 0
    placements.value = {}
    selectedPiece.value = null
    feedback.value = null
    shakeBox.value = null
    bpeRoundIndex.value = 0
    bpeShelf.value = []
    fusionParts.value = []
    merging.value = false
    fusionFlash.value = false
    view.value = "play"
}

function startGame() {
    enterLevel(unlocked.value - 1)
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
    if (shakeTimer) clearTimeout(shakeTimer)
    if (mergeTimer) clearTimeout(mergeTimer)
    if (suppressTimer) clearTimeout(suppressTimer)
    detachPointerListeners()
})
</script>

<template>
    <div class="game11-root mini-game-box">
        <!-- ══ Startscreen (Einheits-Design wie Game 1–10;
             finaler Aufgabentext + Illustrations-SVG folgen noch) ══ -->
        <div v-if="view === 'intro'" class="game11-overview">
            <StartTitle :text="game11Data.intro.title" />

            <!-- Illustrations-Slot: Das Nutzer-SVG kommt hier hinein
                 (dann als Game11StartArt wie in den anderen Games) -->
            <div class="game11-art-placeholder">Illustration folgt</div>

            <TaskBox label="Aufgabe" :text="introTaskText" />

            <StartButton @click="startGame">
                {{ unlocked > 1 ? `Weiter spielen — Level ${unlocked}` : "Level 1 starten" }}
            </StartButton>
        </div>

        <!-- ══ Spiel ══ -->
        <div v-else-if="view === 'play'" class="game-screen game11-play">
            <div class="game11-header-row">
                <div class="game11-level-chips">
                    <button
                        v-for="(item, index) in game11Data.levels"
                        :key="item.id"
                        type="button"
                        class="game11-chip"
                        :class="{ current: index === levelIndex, locked: index + 1 > unlocked }"
                        :disabled="index + 1 > unlocked"
                        @click="enterLevel(index)"
                    >
                        {{ index + 1 > unlocked ? "🔒" : "" }} Level {{ item.id }}
                    </button>
                </div>
                <span class="game11-attempts">Versuche: {{ attempts }}</span>
                <BackButton label="Intro" @click="backToIntro" />
            </div>

            <h2>{{ level.title }}</h2>
            <p class="game11-task">{{ level.task }}</p>

            <!-- ── Pack-Brett (Level 1–4, 6) ── -->
            <template v-if="!isBpe">
                <div class="game11-board">
                    <!-- Arbeitsfläche -->
                    <div
                        class="game11-tray"
                        data-tray="true"
                        @pointerdown.self="clearSelection"
                    >
                        <div class="game11-tray-title">Arbeitsfläche</div>
                        <div class="game11-tray-pieces">
                            <div
                                v-for="piece in trayPieces"
                                :key="piece.id"
                                class="game11-piece"
                                :class="{
                                    selected: selectedPiece === piece.id,
                                    dragging: drag?.moved && drag.pieceId === piece.id,
                                }"
                                :data-piece-id="piece.id"
                                @pointerdown="onPiecePointerDown($event, piece.id, null)"
                                @click="onPieceClick(piece.id, null)"
                            >
                                <img
                                    v-if="imgOk[piece.file]"
                                    :src="piece.file"
                                    :alt="piece.alt"
                                    draggable="false"
                                />
                                <span v-else class="game11-piece-fallback" aria-hidden="true">
                                    {{ piece.fallback }}
                                </span>
                                <span class="game11-piece-label">{{ piece.label }}</span>
                            </div>
                            <span
                                v-if="packedCount === levelPieces.length"
                                class="game11-tray-empty"
                            >
                                Alles verpackt! 🎉
                            </span>
                        </div>
                    </div>

                    <!-- Bestell-Boxen -->
                    <div class="game11-boxes">
                        <div
                            v-for="box in level.boxes"
                            :key="box.id"
                            class="game11-box"
                            :class="{ shake: shakeBox === box.id }"
                            :data-box-id="box.id"
                            @click="onBoxClick(box.id)"
                        >
                            <div class="game11-box-head">
                                <span class="game11-box-label">{{ box.label }}</span>
                                <span class="game11-box-capacity">
                                    {{ boxContents[box.id].length }}/{{ box.size }}
                                </span>
                            </div>
                            <div class="game11-box-slot">
                                <span
                                    v-if="boxContents[box.id].length === 0"
                                    class="game11-box-empty"
                                >
                                    frei
                                </span>
                                <div
                                    v-for="pieceId in boxContents[box.id]"
                                    :key="pieceId"
                                    class="game11-piece game11-piece--boxed"
                                    :data-piece-id="pieceId"
                                    :data-box-id="box.id"
                                    @pointerdown="onPiecePointerDown($event, pieceId, box.id)"
                                    @click.stop="onPieceClick(pieceId, box.id)"
                                >
                                    <span class="game11-piece-mini">
                                        <img
                                            v-if="imgOk[pieceOf(pieceId).file]"
                                            :src="pieceOf(pieceId).file"
                                            :alt="pieceOf(pieceId).alt"
                                            draggable="false"
                                        />
                                        <template v-else>{{ pieceOf(pieceId).fallback }}</template>
                                    </span>
                                </div>
                            </div>
                            <div class="game11-box-dots">
                                <span
                                    v-for="dot in box.size"
                                    :key="dot"
                                    class="game11-dot"
                                    :class="{ filled: boxContents[box.id].length >= dot }"
                                ></span>
                            </div>
                        </div>
                    </div>
                </div>

                <p class="game11-box-note">{{ level.boxNote }}</p>

                <div class="game11-check-row">
                    <BaseButton
                        class="game11-cta"
                        variant="primary"
                        size="md"
                        :disabled="levelDone"
                        @click="checkPacking"
                    >
                        Bestellung prüfen
                    </BaseButton>
                    <button
                        class="game11-mini-button"
                        type="button"
                        :disabled="levelDone"
                        @click="placements = {}; clearSelection(); resetFeedback()"
                    >
                        ↩︎ Alles zurücklegen
                    </button>
                </div>

                <div
                    v-if="feedback"
                    class="game11-feedback"
                    :class="feedback.kind === 'ok' ? 'is-ok' : 'is-fail'"
                >
                    {{ feedback.text }}
                </div>

                <!-- Level geschafft: Auflösung + Weiter -->
                <div v-if="levelDone" class="game11-level-done game11-level-done--flow">
                    <strong>
                        ✅ Level {{ level.id }} geschafft — nach
                        {{ attempts }} {{ attempts === 1 ? "Versuch" : "Versuchen" }}!
                    </strong>
                    <p>{{ level.explain }}</p>
                    <BaseButton class="game11-cta" variant="primary" size="md" @click="nextStep">
                        {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${level.id + 1}` }}
                    </BaseButton>
                </div>
            </template>

            <!-- ── Level 5: BPE-Fusion ── -->
            <template v-else>
                <div class="game11-bpe-round">
                    Runde {{ bpeRoundIndex + 1 }} von {{ bpe.rounds.length }}
                </div>

                <div class="game11-board game11-board--bpe">
                    <!-- Artikel der Runde -->
                    <div class="game11-tray">
                        <div class="game11-tray-title">Runden-Artikel</div>
                        <div class="game11-tray-pieces">
                            <div
                                v-for="piece in bpeTrayPieces"
                                :key="piece.id"
                                class="game11-piece"
                                @pointerdown="onBpePointerDown($event, piece.id)"
                                @click="onBpePieceClick(piece.id)"
                            >
                                <img
                                    v-if="imgOk[piece.file]"
                                    :src="piece.file"
                                    :alt="piece.alt"
                                    draggable="false"
                                />
                                <span v-else class="game11-piece-fallback" aria-hidden="true">
                                    {{ piece.fallback }}
                                </span>
                                <span class="game11-piece-label">{{ piece.label }}</span>
                            </div>
                            <span
                                v-if="bpeTrayPieces.length === 0 && !merging"
                                class="game11-tray-empty"
                            >
                                Beide auf dem Combo-Tresen ✨
                            </span>
                        </div>
                        <p class="game11-bpe-note">{{ bpeRound.note }}</p>
                    </div>

                    <!-- Combo-Tresen -->
                    <div
                        class="game11-box game11-box--fusion"
                        :class="{ shake: shakeBox === 'fusion', flash: fusionFlash }"
                        data-box-id="fusion"
                        @click="onFusionBoxClick"
                    >
                        <div class="game11-box-head">
                            <span class="game11-box-label">Combo-Tresen</span>
                            <span class="game11-box-capacity">
                                {{ fusionParts.length }}/2
                            </span>
                        </div>
                        <div class="game11-box-slot game11-box-slot--fusion">
                            <span v-if="fusionParts.length === 0" class="game11-box-empty">
                                2 Teile rein
                            </span>
                            <div
                                v-for="pieceId in fusionParts"
                                :key="pieceId"
                                class="game11-piece game11-piece--boxed"
                                :class="{ merging: merging }"
                                @pointerdown="onBpePointerDown($event, pieceId)"
                                @click.stop="onBpePieceClick(pieceId)"
                            >
                                <span class="game11-piece-mini">
                                    <img
                                        v-if="imgOk[pieceOf(pieceId).file]"
                                        :src="pieceOf(pieceId).file"
                                        :alt="pieceOf(pieceId).alt"
                                        draggable="false"
                                    />
                                    <template v-else>{{ pieceOf(pieceId).fallback }}</template>
                                </span>
                            </div>
                            <span v-if="merging" class="game11-fusion-spark" aria-hidden="true">
                                ✨
                            </span>
                        </div>
                        <div class="game11-box-dots">
                            <span
                                class="game11-dot"
                                :class="{ filled: fusionParts.length >= 1 }"
                            ></span>
                            <span
                                class="game11-dot"
                                :class="{ filled: fusionParts.length >= 2 }"
                            ></span>
                        </div>
                    </div>
                </div>

                <p class="game11-box-note">{{ level.boxNote }}</p>

                <!-- Regal der entstandenen Combos -->
                <div v-if="bpeShelf.length" class="game11-shelf">
                    <div class="game11-shelf-title">{{ bpe.shelfLabel }}</div>
                    <div class="game11-shelf-items">
                        <div
                            v-for="fused in bpeShelf"
                            :key="fused.id"
                            class="game11-piece game11-piece--fused"
                        >
                            <img
                                v-if="imgOk[fused.file]"
                                :src="fused.file"
                                :alt="fused.alt"
                                draggable="false"
                            />
                            <span v-else class="game11-piece-fallback" aria-hidden="true">
                                {{ fused.fallback }}
                            </span>
                            <span class="game11-piece-label">{{ fused.label }}</span>
                            <span class="game11-fused-badge" aria-hidden="true">✨</span>
                        </div>
                    </div>
                </div>

                <div
                    v-if="feedback"
                    class="game11-feedback"
                    :class="feedback.kind === 'ok' ? 'is-ok' : 'is-fail'"
                >
                    {{ feedback.text }}
                </div>

                <!-- Level geschafft -->
                <div v-if="levelDone" class="game11-level-done game11-level-done--flow">
                    <strong>✅ Level {{ level.id }} geschafft — alle Paare verschmolzen!</strong>
                    <p>{{ level.explain }}</p>
                    <BaseButton class="game11-cta" variant="primary" size="md" @click="nextStep">
                        {{ isLastLevel ? "Zur Aufklärung →" : `Weiter zu Level ${level.id + 1}` }}
                    </BaseButton>
                </div>
            </template>
        </div>

        <!-- ══ Aufklärung ══ -->
        <div v-else class="game-screen game11-debrief">
            <div class="game11-header-row">
                <BackButton
                    label="Level 6"
                    @click="enterLevel(game11Data.levels.length - 1)"
                />
            </div>

            <div class="game-icon">🍩</div>
            <h2>{{ game11Data.debrief.title }}</h2>

            <div class="game11-learn-box">
                <strong>⚠️ Das Wichtigste</strong>
                <span v-html="game11Data.debrief.text"></span>
            </div>

            <div class="game11-actions">
                <BaseButton class="game11-cta" variant="primary" size="md" @click="restart">
                    Nochmal spielen
                </BaseButton>
                <BaseButton class="game11-cta" variant="primary" size="md" @click="finish">
                    Abschließen
                </BaseButton>
            </div>
        </div>

        <!-- ══ Drag-Ghost (folgt dem Mauszeiger) ══ -->
        <div
            v-if="dragPiece"
            class="game11-ghost"
            :style="dragGhostStyle"
            aria-hidden="true"
        >
            <img
                v-if="imgOk[dragPiece.file]"
                :src="dragPiece.file"
                alt=""
                draggable="false"
            />
            <span v-else>{{ dragPiece.fallback }}</span>
        </div>
    </div>
</template>

<style scoped>
.game11-root {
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
    max-height: calc(calc(100dvh - 28px) / 1.05);
    overflow-y: auto;
    touch-action: pan-y;
    font-family: var(--pp-body-font);
    color: #4a382e;
}

/* Design-Look: Cabinet Grotesk für Überschriften, Lora für Text.
   Der Startscreen-Titel kommt als ui/StartTitle mit eigenen
   cqh-Werten (700/-0.1cqh) und ist ausgenommen. */
.game11-root h2:not(.start-title) {
    font-family: var(--pp-heading-font);
    color: var(--pp-accent);
    font-weight: 600;
    letter-spacing: -0.3px;
}

.game11-cta {
    margin-top: 14px;
}

/* ── Startscreen (Einheits-Design wie Game 1–10) ──────────── */
/* 1:1-Bühne: Positionen als Prozentwerte des 1920×1080-Frames,
   Maße/Typografie an cqh (1 cqh = 1 % der Bühnenhöhe). */
.game11-overview {
    position: relative;
    width: 100%;
    aspect-ratio: 1920 / 1502;
    max-height: calc(calc(100vh - 28px) / 1.05);
    max-height: calc(calc(100dvh - 28px) / 1.05);
    container-type: size;
    text-align: center;
}

/* Illustrations-Platzhalter: markiert den Slot, bis das Nutzer-SVG
   kommt (dann als Game11StartArt wie in den anderen Games) */
.game11-art-placeholder {
    position: absolute;
    top: 20%;
    left: 50%;
    transform: translateX(-50%);
    width: 90cqh;
    height: 34cqh;
    border: 2px dashed rgba(43, 43, 43, 0.25);
    border-radius: 2.963cqh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(43, 43, 43, 0.45);
    font-size: 2.2cqh;
    font-weight: 600;
    box-sizing: border-box;
}

.game11-header-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 26px;
    margin-bottom: 10px;
}

.game11-level-chips {
    display: flex;
    gap: 6px;
    flex: 1;
    flex-wrap: wrap;
}

.game11-chip {
    padding: 5px 12px;
    border: 1.5px solid var(--pp-pill);
    border-radius: 999px;
    background: #fff;
    color: #b45a33;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12.5px;
    cursor: pointer;
}

.game11-chip:hover:not(:disabled) {
    background: #ffece3;
}

.game11-chip.current {
    border-color: var(--pp-accent);
    background: var(--pp-accent);
    color: #fff;
}

.game11-chip.locked {
    opacity: 0.55;
    cursor: not-allowed;
}

.game11-attempts {
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12.5px;
    color: #8a7a70;
    white-space: nowrap;
}

.game11-task {
    max-width: 680px;
    margin: 0 auto 12px;
    font-size: 14px;
}

/* ── Pack-Brett ── */
.game11-board {
    display: flex;
    gap: 14px;
    align-items: stretch;
    max-width: 900px;
    margin: 0 auto;
}

.game11-tray {
    flex: 1;
    min-width: 230px;
    padding: 10px 12px 12px;
    border: 1px solid var(--pp-pill);
    border-radius: 16px;
    background: #fdf8f3;
}

.game11-tray-title {
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: #b45a33;
    margin-bottom: 8px;
}

.game11-tray-pieces {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    min-height: 76px;
    align-items: flex-start;
}

.game11-tray-empty {
    align-self: center;
    color: #8a7a70;
    font-size: 13px;
    font-style: italic;
}

.game11-piece {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    width: 72px;
    padding: 6px 4px 4px;
    border: 2px solid #e3c3ae;
    border-radius: 14px;
    background: #fff;
    cursor: grab;
    user-select: none;
    touch-action: none;
    transition: border-color 0.15s ease, transform 0.15s ease;
}

.game11-piece:hover {
    border-color: var(--pp-accent);
}

.game11-piece img {
    width: 44px;
    height: 44px;
    object-fit: contain;
    display: block;
    pointer-events: none;
}

.game11-piece-fallback {
    font-size: 34px;
    line-height: 1.3;
}

.game11-piece-label {
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 10px;
    color: #b45a33;
    text-align: center;
    line-height: 1.2;
}

.game11-piece.selected {
    border-color: #0b27c6;
    box-shadow: 0 0 0 3px rgba(11, 39, 198, 0.12);
}

.game11-piece.dragging {
    opacity: 0.35;
    border-style: dashed;
}

/* Gepackte Stücke in Boxen (kompakt) */
.game11-piece--boxed {
    width: auto;
    padding: 2px;
    border-radius: 10px;
}

.game11-piece-mini {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    font-size: 22px;
    line-height: 1;
    pointer-events: none;
}

.game11-piece-mini img {
    width: 26px;
    height: 26px;
    object-fit: contain;
}

/* Boxen */
.game11-boxes {
    flex: 1.1;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 10px;
    align-content: start;
}

.game11-box {
    position: relative;
    padding: 8px 9px 10px;
    border: 2px solid var(--pp-accent);
    border-radius: 14px;
    background: #ffece3;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
    transition: box-shadow 0.15s ease;
}

.game11-box:hover {
    box-shadow: 0 3px 10px rgba(224, 103, 60, 0.18);
}

.game11-box-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
}

.game11-box-label {
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 11.5px;
    color: #c4552e;
}

.game11-box-capacity {
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 11px;
    color: #8a7a70;
    background: #fff;
    border-radius: 999px;
    padding: 1px 7px;
}

.game11-box-slot {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
    justify-content: flex-start;
    min-height: 42px;
    padding: 4px;
    border: 2px dashed #e3c3ae;
    border-radius: 10px;
    background: #fff;
}

.game11-box-empty {
    color: #c9b8ab;
    font-size: 12px;
    font-style: italic;
}

.game11-box-dots {
    display: flex;
    gap: 5px;
    justify-content: flex-end;
}

.game11-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    border: 1.5px solid var(--pp-accent);
    background: transparent;
}

.game11-dot.filled {
    background: var(--pp-accent);
}

.game11-box.shake {
    animation: game11-shake 0.35s ease;
    border-color: #c4552e;
}

@keyframes game11-shake {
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

.game11-box-note {
    max-width: 900px;
    margin: 10px auto 0;
    padding: 5px 12px;
    border: 1px dashed #e3c3ae;
    border-radius: 10px;
    background: #fdf8f3;
    font-size: 13px;
    text-align: center;
    color: #6b4a3a;
}

.game11-check-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 12px;
}

.game11-mini-button {
    border: 1px solid var(--pp-pill);
    background: #fff;
    color: #b45a33;
    border-radius: 999px;
    padding: 9px 16px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12.5px;
    cursor: pointer;
}

.game11-mini-button:hover:not(:disabled) {
    background: #ffece3;
}

.game11-feedback {
    max-width: 560px;
    margin: 12px auto 0;
    padding: 8px 14px;
    border-radius: 12px;
    font-size: 13.5px;
    text-align: center;
}

.game11-feedback.is-ok {
    border: 1.5px solid #0b27c6;
    background: rgba(11, 39, 198, 0.07);
    color: #0b27c6;
}

.game11-feedback.is-fail {
    border: 1.5px solid var(--pp-accent);
    background: #ffece3;
    color: #c4552e;
}

/* Level geschafft (Fluss-Variante) */
.game11-level-done--flow {
    width: min(680px, 100%);
    margin: 12px auto 0;
    padding: 12px 16px;
    border: 1px solid var(--pp-pill);
    border-left: 4px solid var(--pp-accent);
    border-radius: 14px;
    background: #ffece3;
    text-align: left;
}

.game11-level-done--flow strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.game11-level-done--flow p {
    margin: 0 0 2px;
    font-size: 12.5px;
    line-height: 1.45;
    color: #6b4a3a;
}

/* ── Level 5: BPE ── */
.game11-bpe-round {
    max-width: 900px;
    margin: 0 auto 8px;
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 13px;
    color: #0b27c6;
    text-align: center;
}

.game11-board--bpe .game11-tray {
    flex: 1;
}

.game11-bpe-note {
    margin: 8px 0 0;
    font-size: 12.5px;
    color: #6b4a3a;
    line-height: 1.45;
}

.game11-box--fusion {
    flex: 0 0 240px;
    cursor: pointer;
}

.game11-box-slot--fusion {
    min-height: 74px;
    justify-content: center;
}

.game11-piece.in-fusion {
    border-color: #0b27c6;
    box-shadow: 0 0 0 3px rgba(11, 39, 198, 0.12);
}

.game11-piece.merging {
    animation: game11-merge 0.9s ease forwards;
}

@keyframes game11-merge {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.15) rotate(-4deg);
    }
    100% {
        transform: scale(0.2) rotate(8deg);
        opacity: 0;
    }
}

.game11-box.flash {
    animation: game11-flash 0.9s ease;
}

@keyframes game11-flash {
    0%,
    100% {
        box-shadow: none;
    }
    50% {
        box-shadow: 0 0 22px rgba(224, 103, 60, 0.55);
    }
}

.game11-fusion-spark {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    animation: game11-spark 0.9s ease;
    pointer-events: none;
}

@keyframes game11-spark {
    0% {
        opacity: 0;
        transform: scale(0.4);
    }
    50% {
        opacity: 1;
        transform: scale(1.2);
    }
    100% {
        opacity: 0;
        transform: scale(1.6);
    }
}

.game11-shelf {
    max-width: 900px;
    margin: 12px auto 0;
    padding: 10px 12px;
    border: 1px solid var(--pp-pill);
    border-radius: 16px;
    background: #fdf8f3;
}

.game11-shelf-title {
    font-family: var(--pp-heading-font);
    font-weight: 700;
    font-size: 12px;
    color: #b45a33;
    margin-bottom: 8px;
}

.game11-shelf-items {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.game11-piece--fused {
    border-color: #0b27c6;
    background: rgba(11, 39, 198, 0.06);
    animation: game11-pop 0.4s ease;
}

@keyframes game11-pop {
    0% {
        transform: scale(0.4);
        opacity: 0;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
}

.game11-fused-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    font-size: 16px;
}

/* ── Drag-Ghost ── */
.game11-ghost {
    position: fixed;
    z-index: 50;
    pointer-events: none;
    transform: translate(-50%, -60%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    border-radius: 14px;
    border: 2px solid var(--pp-accent);
    background: #fff;
    box-shadow: 0 6px 18px rgba(74, 56, 46, 0.25);
    font-size: 36px;
}

.game11-ghost img {
    width: 48px;
    height: 48px;
    object-fit: contain;
}

/* ── Aufklärung ── */
.game11-learn-box {
    max-width: 700px;
    margin: 6px auto 0;
    padding: 10px 14px;
    border: 1px solid var(--pp-pill);
    border-left: 4px solid var(--pp-accent);
    border-radius: 12px;
    background: #ffece3;
    text-align: left;
    font-size: 13.5px;
    line-height: 1.55;
}

.game11-learn-box strong {
    display: block;
    margin-bottom: 4px;
    color: #c4552e;
    font-family: var(--pp-heading-font);
    font-weight: 700;
}

.game11-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 6px;
}

@media (max-width: 760px) {
    .game11-board {
        flex-direction: column;
    }

    .game11-box--fusion {
        flex-basis: auto;
    }
}
</style>
