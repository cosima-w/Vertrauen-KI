<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue"
import "@/assets/game-shared.css"
import BackButton from "@/components/ui/BackButton.vue"
import StartTitle from "@/components/ui/StartTitle.vue"
import TaskBox from "@/components/ui/TaskBox.vue"
import StartButton from "@/components/ui/StartButton.vue"

// ── TEMPORÄRER Walkcycle-Test-Screen (Nutzer-Wunsch 25.12.2026) ─────
// Thema 12 („Theorie 2“, bisher Quiz-Platzhalter) zeigt statt des Quiz
// eine Bühne, auf der das Maskottchen DAUERHAFT von links nach rechts
// läuft — zum Beurteilen von Frame-Reihenfolge und Schrittzyklus ohne
// ein Spiel spielen zu müssen. Emitiert bewusst NIEMALS „completed“
// → kein Belohnungs-Screen, kein Fortschritt, kein Abzeichen.
// Wird ersetzt, sobald das echte Spiel für Thema 12 feststeht.

const view = ref("intro")
const paused = ref(false)

// ── Reward-Gleichtakt (WalkRewardOverlay.vue) ───────────────────────
// Frame-Reihenfolge und -Quellen exakt wie im Belohnungs-Screen.
const walkFrames = Array.from(
    { length: 8 },
    (_, i) => `images/walkcycle/Masterarbeit_Maskottchen-${31 + i}.png`,
)

// Größe und Tempo müssen auch nach dem zoom:1,12 des .game-root
// VISUELL dem Belohnungs-Screen entsprechen (der läuft ohne zoom):
// Reward-Maskottchen 30 cqh hoch, Fahrt 138 Mock-px / 2 s = 6,39 cqh/s.
// Layout-Wert = visuell / ZOOM.
const ZOOM = 1.12
const MASCOT_W = 27.59 / ZOOM // visuell ~27,6 (Ratio 959×1043 bei 30 hoch)
const MASCOT_H = 30 / ZOOM
const SPEED = 6.389 / ZOOM // Layout-cqh/s → visuell 6,39
const FROM_CQH = 27 // Start ganz links außer Sicht (Breite 24,6 + Puffer)
const TO_CQH = 5 // Ende ganz rechts außer Sicht
const REWARD_CYCLE = "1,7" // nur für den Hinweistext

// Schrittzyklus per Regler (s pro 8-Frame-Durchlauf); Default = Reward
const cycle = ref(1.7)
const cycleLabel = computed(() => cycle.value.toFixed(2).replace(".", ","))
// Bild i (Frame 31+i) ist im i-ten Achtel des Zyklus sichtbar. Das negative
// Delay verschiebt den Animationsstart in die Vergangenheit, damit jedes
// Achtel von Anfang an belegt ist — ABER der naheliegende Versatz −i/8
// spielt die Folge RÜCKWÄRTS ab (31 → 38 → … → 32; Nutzer-Befund 25.12.2026
// über die Frame-Leiste). Der Versatz muss von hinten zählen: −(8−i)/8.
// Frame 31 erhält damit −1·Zyklus ≡ 0 — gleiche Phase, bleibt Start-Pose.
function frameDelay(i) {
    return -((8 - i) / 8) * cycle.value + "s"
}

// Fahrtzeit für eine Überquerung: Bühnenbreite messen (getBoundingClientRect
// ist visuell, daher durch ZOOM zurückrechnen) und mit Reward-Tempo teilen.
// Neuberechnung bei Resize (iPad-Drehung) und nach dem Betreten der Bühne.
const stage = ref(null)
const travel = ref(25)
function measure() {
    const el = stage.value
    if (!el) return
    const cqh = window.innerHeight / 100
    const stageLayoutCqh = el.getBoundingClientRect().width / (ZOOM * cqh)
    travel.value = (stageLayoutCqh + FROM_CQH + TO_CQH) / SPEED
}

function startGame() {
    view.value = "play"
    paused.value = false
    nextTick(measure) // Bühne existiert erst im Play-View
}
function backToIntro() {
    view.value = "intro"
}

onMounted(() => {
    window.addEventListener("resize", measure)
    measure()
})
onBeforeUnmount(() => {
    window.removeEventListener("resize", measure)
})
</script>

<template>
    <div class="g12-root mini-game-box game-root">
        <!-- ══ Startscreen (Einheits-Design wie Game 1–11) ══ -->
        <div v-if="view === 'intro'" class="g12-overview">
            <StartTitle text="Walkcycle-Test" />

            <TaskBox
                label="Was wird hier gezeigt?"
                text="Das Maskottchen läuft in Größe und Tempo des Belohnungs-Screens immer wieder von links nach rechts. Mit dem Regler stellst du die Dauer eines Schrittdurchlaufs (alle 8 Frames) ein, die Frame-Leiste zeigt die laufende Reihenfolge, Pause friert alles ein."
            />

            <StartButton @click="startGame">Los geht’s</StartButton>
        </div>

        <!-- ══ Lauf-Bühne ══ -->
        <div
            v-else
            class="g12-play"
            :class="{ paused: paused }"
            :style="{ '--g12-cycle': cycle + 's', '--g12-travel': travel + 's' }"
        >
            <div class="g12-toolbar">
                <BackButton label="Intro" @click="backToIntro" />
                <button
                    type="button"
                    class="g12-pause"
                    :class="{ on: paused }"
                    @click="paused = !paused"
                >
                    {{ paused ? "Weiter" : "Pause" }}
                </button>
                <label class="g12-cycle">
                    Schrittzyklus
                    <input type="range" min="0.5" max="3" step="0.05" v-model.number="cycle" />
                    <span class="g12-cycle-val">{{ cycleLabel }} s</span>
                </label>
            </div>

            <div ref="stage" class="g12-stage">
                <div class="g12-ground"></div>
                <div
                    class="g12-mascot"
                    :style="{ width: MASCOT_W + 'cqh', height: MASCOT_H + 'cqh' }"
                >
                    <img
                        v-for="(frame, i) in walkFrames"
                        :key="i"
                        :src="frame"
                        alt=""
                        :style="{ animationDelay: frameDelay(i) }"
                    />
                </div>
            </div>

            <!-- Frame-Leiste: alle 8 Bilder in Reward-Reihenfolge (31 → 38),
                 das jeweils sichtbare Bild leuchtet mit dem großen auf -->
            <div class="g12-strip">
                <div v-for="(frame, i) in walkFrames" :key="i" class="g12-thumb">
                    <img :src="frame" alt="" :style="{ animationDelay: frameDelay(i) }" />
                    <span>{{ 31 + i }}</span>
                </div>
            </div>

            <p class="g12-note">
                Gleiche Größe, Geschwindigkeit und Frame-Reihenfolge wie im Belohnungs-Screen —
                dessen Schrittzyklus steht aktuell auf {{ REWARD_CYCLE }} s pro Durchlauf.
            </p>
        </div>
    </div>
</template>

<style scoped>
/* ══ Startscreen ══ */
.g12-overview {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2.6cqh;
    padding-top: 3cqh;
    text-align: center;
}

/* ══ Lauf-Bühne ══ */
.g12-play {
    display: flex;
    flex-direction: column;
    gap: 1.8cqh;
    padding-top: 0.8cqh;
}

.g12-toolbar {
    display: flex;
    align-items: center;
    gap: 1.8cqh;
    flex-wrap: wrap;
}

.g12-pause {
    border: 0.22cqh solid var(--pp-accent);
    background: #ffffff;
    color: var(--pp-accent);
    font-family: inherit;
    font-size: var(--game-text-sm);
    font-weight: 600;
    border-radius: 10px;
    padding: 0.8cqh 2.4cqh;
    cursor: pointer;
}

.g12-pause.on {
    background: var(--pp-accent);
    color: #ffffff;
}

.g12-cycle {
    display: flex;
    align-items: center;
    gap: 1.2cqh;
    margin-left: auto;
    font-size: var(--game-text-sm);
    color: #332c29;
}

.g12-cycle input[type="range"] {
    width: 30cqh;
    accent-color: var(--pp-accent);
    touch-action: none; /* Regler-Zug darf nicht in den Track-Scroll laufen */
}

.g12-cycle-val {
    min-width: 6ch;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
}

.g12-stage {
    position: relative;
    overflow: hidden;
    height: 56cqh; /* Layout — visuell ~63 durch zoom 1,12 */
    border-radius: 12px;
    background: #ffffff;
    border: 1px solid rgba(51, 44, 41, 0.12);
}

/* Bodenlinie wie der Reward-Balken (orange) */
.g12-ground {
    position: absolute;
    left: 3%;
    right: 3%;
    bottom: 9cqh;
    height: 0.5cqh;
    border-radius: 0.25cqh;
    background: var(--pp-accent);
}

/* Maskottchen: überquert die Bühne linear, dann Loop-Neustart links */
.g12-mascot {
    position: absolute;
    bottom: 8.9cqh; /* Füße leicht auf der Linie (wie Reward) */
    animation: g12-cross var(--g12-travel, 25s) linear infinite;
}

.g12-mascot img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0;
    animation: g12-frame var(--g12-cycle, 1.7s) infinite;
}

@keyframes g12-cross {
    from {
        left: -27cqh;
    }
    to {
        left: calc(100% + 5cqh);
    }
}

/* Identisch zu rw-frame im Belohnungs-Screen */
@keyframes g12-frame {
    0%,
    12.49% {
        opacity: 1;
    }
    12.5%,
    100% {
        opacity: 0;
    }
}

/* ══ Frame-Leiste ══ */
.g12-strip {
    display: flex;
    justify-content: center;
    gap: 1.6cqh;
}

.g12-thumb {
    position: relative;
    width: 9.5cqh;
    height: 10.3cqh; /* Ratio 959×1043 */
}

.g12-thumb img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0.18;
    animation: g12-thumb var(--g12-cycle, 1.7s) infinite;
}

.g12-thumb span {
    position: absolute;
    bottom: -0.5cqh;
    left: 50%;
    transform: translateX(-50%);
    font-size: 1.6cqh;
    color: #8a8078;
}

@keyframes g12-thumb {
    0%,
    12.49% {
        opacity: 1;
    }
    12.5%,
    100% {
        opacity: 0.18;
    }
}

.g12-note {
    margin: 0;
    font-size: var(--game-text-sm);
    color: #6f665f;
    text-align: center;
}

/* Pause friert Bewegung UND Frames (groß wie klein) gleichzeitig ein */
.g12-play.paused .g12-mascot,
.g12-play.paused .g12-mascot img,
.g12-play.paused .g12-thumb img {
    animation-play-state: paused;
}
</style>
