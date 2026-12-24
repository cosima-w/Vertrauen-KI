<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue"
// Zentrale Overlay-Texte: Änderungen bitte in src/data/overlays.js vornehmen
import { overlayTexts, fillOverlayText } from "@/data/overlays"
import { topics } from "@/data/topics"
import { useProgressStore } from "@/stores/progress"

const props = defineProps({
    topic: {
        type: Object,
        required: true,
    },
    // true = dieser Abschluss hat die Ziellinie wirklich einen Punkt
    // weitergeschoben (erstes Mal fertig mit Spiel 1–10). false bei
    // „Nochmal spielen" und bei Themen jenseits der 10 — dann steht das
    // Maskottchen still, statt erneut zu laufen.
    advanced: {
        type: Boolean,
        default: true,
    },
})

const emit = defineEmits(["close"])

const progress = useProgressStore()

// Die Ziellinie zählt die Spiele 1–10 (Nutzer-Entscheid 12/2026): Das
// Donut-Spiel (Thema 11) zeigt den Screen ebenfalls, die Linie zählt es
// aber nicht mit — dort bleibt es bei „x von 10“.
const REWARD_TOPIC_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const TOTAL = REWARD_TOPIC_IDS.length

const done = computed(() =>
    Math.min(
        topics.filter(
            (t) => REWARD_TOPIC_IDS.includes(t.id) && progress.completedTopics.includes(t.id),
        ).length,
        TOTAL,
    ),
)

// Zwei Schritte: erst der Walk auf der Ziellinie, dann das Abzeichen
const step = ref("walk")

function continueFlow() {
    if (step.value === "walk") {
        step.value = "badge"
    } else {
        emit("close")
    }
}

// ── Ziellinie-Geometrie (Mock 21677, 1920×1080; 1 cqh = 10,8 px) ─────
const DOT_FIRST_X = 337 / 10.8 // 31,2 — linke Kante von Punkt 1
const DOT_STEP = 138 / 10.8 // 12,78 — Abstand der Punkte
const MASCOT_H = 324 / 10.8 // 30 — Mock-Höhe des Maskottchens
const MASCOT_W = ((324 * 959) / 1043) / 10.8 // ~27,6 (Bildseitenverhältnis 959×1043)

// Balken: deckt die geschafften Punkte ab — er läuft bis zur rechten
// Kante von Punkt „count" (Choreo 23.12.2026: Der Balken erweitert sich
// zum Punkt, auf dem das Maskottchen landet), am rechten Ende an der
// Linie gekappt.
function barWidthPx(count) {
    if (count <= 0) return 0
    return Math.min(138 * (count - 1) + 50, 1298)
}
const barWidth = computed(() => barWidthPx(done.value) / 10.8)
// Ohne echten Fortschritt (Replay/Quiz) startet die Animation beim
// Endstand — nichts bewegt sich.
const barWidthStart = computed(() =>
    barWidthPx(props.advanced ? Math.max(done.value - 1, 0) : done.value) / 10.8,
)

// Choreografie (Nutzer-Feedback 23.12.2026): Das Maskottchen startet an
// der START-Fahne — genau einen Punkt-Abstand vor Punkt 1 (x 224) — und
// läuft nach jedem Spiel EINEN Punkt weiter: Nach „done" Spielen steht
// es auf Punkt done. Punkt i steht für Thema i; nach dem 10. Spiel sind
// alle 10 Punkte orange und das Maskottchen steht auf Punkt 10.
function mascotCenter(count) {
    const clamped = Math.max(Math.min(count, TOTAL), 0)
    return 224 + clamped * 138 // count 0 = Startlinie vor Punkt 1
}

function mascotLeftAt(count) {
    return mascotCenter(count) / 10.8 - MASCOT_W / 2
}
const mascotLeftStart = computed(() =>
    mascotLeftAt(props.advanced ? Math.max(done.value - 1, 0) : done.value),
)
const mascotLeftEnd = computed(() => mascotLeftAt(done.value))

// Animationsstart: Erst den Zustand VOR dem Abschluss rendern, dann im
// übernächsten Frame auf den neuen Stand springen → Balken wächst und
// das Maskottchen läuft genau einen Punkt (CSS-Transition).
const ready = ref(false)
// Sobald das Maskottchen angekommen ist, hört es auf zu laufen und zeigt
// seine Pose 1 (Bild 31) — und der neue Punkt färbt sich orange. Ohne
// echten Fortschritt (Replay, Quiz) steht es von Anfang an — es läuft
// nie los.
const arrived = ref(!props.advanced)
let arriveTimer = null
onMounted(() => {
    requestAnimationFrame(() =>
        requestAnimationFrame(() => {
            ready.value = true
            // Balken-/Lauf-Transition: 0,45 s Verzögerung + 1,15 s Lauf —
            // nach 1,9 s ab Animationsstart ist das Maskottchen sicher
            // angekommen. Der Timer läuft ab ready (nicht ab mount),
            // damit der Stopp nie VOR dem Loslauf kommt, wenn der
            // Browser Frames verschleppt. Nur bei echtem Fortschritt —
            // bei Replays steht es ohnehin von Anfang an (arrived).
            if (props.advanced) {
                arriveTimer = window.setTimeout(() => {
                    arrived.value = true
                }, 1900)
            }
        }),
    )
})
onBeforeUnmount(() => {
    if (arriveTimer) window.clearTimeout(arriveTimer)
})

const walkTitle = computed(() =>
    fillOverlayText(overlayTexts.reward.walkTitle, { done: done.value, total: TOTAL }),
)
const walkText = computed(() =>
    fillOverlayText(overlayTexts.reward.walkText, { name: props.topic.name }),
)
const badgeText = computed(() =>
    fillOverlayText(overlayTexts.reward.badgeText, { badge: props.topic.badge.name }),
)

// Gefärbte Punkte: Jedes geschaffte Thema färbt seinen Punkt orange.
// Der NEUE Punkt färbt sich zuerst orange — noch bevor das Maskottchen
// losläuft (Choreo 23.12.2026). Vor dem Animationsstart (ready) sind
// nur die vorherigen Punkte orange. Ohne echten Fortschritt (Replay,
// Quiz) leuchten alle geschafften Punkte von Anfang an.
const litDots = computed(() =>
    props.advanced
        ? ready.value
            ? done.value
            : Math.max(done.value - 1, 0)
        : done.value,
)

// Walkcycle: 8 Frames des Nutzers (public/images/walkcycle), als Schleife
const walkFrames = Array.from(
    { length: 8 },
    (_, i) => `images/walkcycle/Masterarbeit_Maskottchen-${31 + i}.png`,
)

// ── Konfetti (Mock 22268, „Konfetti 1“ 885×962 — Positionen 1:1) ─────
// Dateien konfetti-01..19 in Dokument-Reihenfolge; die Kritzel erscheinen
// mit gestaffeltem Burst und blinken/explodieren danach im Loop.
const KONFETTI = [
    { file: 1, x: 117, y: 165, w: 168 },
    { file: 2, x: 409, y: 55, w: 116 },
    { file: 3, x: 592, y: 133, w: 147 },
    { file: 4, x: 580, y: 318, w: 237 },
    { file: 5, x: 532, y: 562, w: 202 },
    { file: 6, x: 352, y: 557, w: 72 },
    { file: 7, x: 109, y: 521, w: 202 },
    { file: 8, x: 295, y: 203, w: 39 },
    { file: 9, x: 349, y: 157, w: 20 },
    { file: 10, x: 511, y: 269, w: 31 },
    { file: 11, x: 573, y: 344, w: 50 },
    { file: 12, x: 194, y: 455, w: 57 },
    { file: 13, x: 175, y: 366, w: 39 },
    { file: 14, x: 197, y: 698, w: 86 },
    { file: 15, x: 282, y: 725, w: 43 },
    { file: 16, x: 440, y: 697, w: 31 },
    { file: 17, x: 499, y: 645, w: 40 },
    { file: 18, x: 616, y: 554, w: 53 },
    { file: 19, x: 634, y: 506, w: 95 },
]

const konfettiPieces = KONFETTI.map((k) => ({
    src: `images/reward/konfetti-${String(k.file).padStart(2, "0")}.png`,
    left: k.x / 10.8,
    top: k.y / 10.8,
    width: k.w / 10.8,
    burstDelay: +(Math.random() * 0.45).toFixed(2),
    twinkleDur: +(1.6 + Math.random() * 1.6).toFixed(2),
    rot: Math.round(Math.random() * 40 - 20),
}))
</script>

<template>
    <div class="rw-overlay">
        <div class="rw-stage">
            <!-- ── Schritt 1: Walk auf der Ziellinie (Mock 21677) ────── -->
            <template v-if="step === 'walk'">
                <h2 class="rw-headline">{{ walkTitle }}</h2>

                <img
                    class="rw-flag rw-flag-start"
                    :src="'images/reward/flag-start.png'"
                    alt=""
                />
                <img
                    class="rw-flag rw-flag-goal"
                    :src="'images/reward/flag-goal.png'"
                    alt=""
                />

                <!-- Ziellinie: orangefarbener Balken wächst auf den neuen
                     Punkt, die 10 Punkte liegen darüber -->
                <div
                    class="rw-bar"
                    :style="{ width: (ready ? barWidth : barWidthStart) + 'cqh' }"
                ></div>
                <div
                    v-for="i in 10"
                    :key="i"
                    class="rw-dot"
                    :class="{ done: i <= litDots }"
                    :style="{ left: DOT_FIRST_X + (i - 1) * DOT_STEP + 'cqh' }"
                ></div>

                <!-- Maskottchen: 8-Frame-Walkcycle, läuft einen Punkt weiter
                     und bleibt dann stehen (Stehbild = Frame 34) -->
                <div
                    class="rw-mascot"
                    :class="{ arrived }"
                    :style="{
                        width: MASCOT_W + 'cqh',
                        height: MASCOT_H + 'cqh',
                        left: (ready ? mascotLeftEnd : mascotLeftStart) + 'cqh',
                    }"
                >
                    <img
                        v-for="(frame, i) in walkFrames"
                        :key="i"
                        :src="frame"
                        alt=""
                        :style="{ animationDelay: -0.09 * i + 's' }"
                    />
                </div>

                <p class="rw-text">{{ walkText }}</p>
            </template>

            <!-- ── Schritt 2: das neue Abzeichen (Mock 22268) ────────── -->
            <template v-else>
                <h2 class="rw-headline rw-headline-badge">{{ overlayTexts.reward.badgeTitle }}</h2>

                <!-- Kritzel-Konfetti hinter der Karte: gestaffelter Burst
                     beim Erscheinen, danach Blinken im Loop -->
                <div class="rw-konfetti">
                    <img
                        v-for="(piece, i) in konfettiPieces"
                        :key="i"
                        class="rw-konfetti-piece"
                        :src="piece.src"
                        alt=""
                        :style="{
                            left: piece.left + 'cqh',
                            top: piece.top + 'cqh',
                            width: piece.width + 'cqh',
                            '--burst-delay': piece.burstDelay + 's',
                            '--twinkle-dur': piece.twinkleDur + 's',
                            '--rot': piece.rot + 'deg',
                        }"
                    />
                </div>

                <div class="rw-badge-card">
                    <img :src="props.topic.badge.image" :alt="props.topic.badge.name" />
                </div>

                <p class="rw-text">{{ badgeText }}</p>
            </template>

            <button class="rw-continue" type="button" @click="continueFlow">
                {{ overlayTexts.reward.button }}
            </button>
        </div>
    </div>
</template>

<style scoped>
/* Vollbild-Overlay über dem Spiel (wie das alte Belohnungs-Popup, aber
   als 1:1-Screen nach Mock). Creme-Fläche, Bühne 1920×1080 — alle Maße
   hängen an cqh (1 cqh = 1 % der Bühnenhöhe = 10,8 Mock-px). */
.rw-overlay {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f2efe4;
    font-family: var(--pp-body-font);
}

.rw-stage {
    position: relative;
    aspect-ratio: 1920 / 1080;
    width: min(100vw, calc(100dvh * 1920 / 1080));
    max-height: 100dvh;
    container-type: size;
}

/* Headline (Mock: Cabinet Grotesk 74, orange, zentriert) */
.rw-headline {
    position: absolute;
    top: 9.26cqh; /* 100/10,8 */
    left: 0;
    width: 100%;
    margin: 0;
    font-family: var(--pp-heading-font);
    font-size: 6.85cqh; /* 74/10,8 */
    font-weight: 700;
    line-height: 1.35;
    text-align: center;
    color: var(--pp-accent);
}

.rw-headline-badge {
    top: 3.61cqh; /* 39/10,8 */
}

/* START-/ZIEL-Fähnchen (Mock: handgezeichnete blaue Flaggen) */
.rw-flag {
    position: absolute;
    height: auto;
}

.rw-flag-start {
    left: 4.07cqh; /* 44 */
    top: 39.07cqh; /* 422 */
    width: 31.76cqh; /* 343 */
}

.rw-flag-goal {
    left: 139.35cqh; /* 1505 */
    top: 36.2cqh; /* 391 */
    width: 33.52cqh; /* 362 */
}

/* Ziellinie (Mock: Balken 601×50 an 334/727, #E0673C; Punkte 50²,
   Abstand 138). Der Balken wächst per Transition bis zum neuen
   Punkt — parallel zum Lauf des Maskottchens (Startbreite wird vor dem
   ersten Frame gesetzt). */
.rw-bar {
    position: absolute;
    left: 30.93cqh; /* 334 */
    top: 67.31cqh; /* 727 */
    height: 4.63cqh; /* 50 */
    border-radius: 2.31cqh;
    background: #e0673c;
    transition: width 1.15s ease-in-out 0.45s;
}

.rw-dot {
    position: absolute;
    top: 67.31cqh; /* 727 */
    width: 4.63cqh; /* 50 */
    height: 4.63cqh;
    box-sizing: border-box; /* Ring innerhalb des 50-px-Fußabdrucks */
    border-radius: 50%;
    /* Offene Punkte: keine Füllung, nur orangefarbener Ring (Nutzer-
       Feedback 24.12.2026). Geschafft = gefüllt, siehe .done unten. */
    background: transparent;
    border: 0.46cqh solid #e0673c; /* 5 Mock-px */
    /* Der neue Punkt füllt sich orange, sobald der Screen startet —
       BEVOR das Maskottchen losläuft (Choreo 23.12.2026) */
    transition: background-color 0.3s ease 0.1s;
}

.rw-dot.done {
    background: #e0673c; /* Balken-Farbe aus dem Mock */
}

/* Maskottchen: 8 Frames übereinander, genau eines sichtbar — der
   negative Staffel-Delay verschiebt jedes Bild in sein eigenes Achtel
   des Zyklus (0,72 s → 90 ms pro Frame). Die Position transitioniert
   mit dem Balken: ein Punkt pro Abschluss. */
.rw-mascot {
    position: absolute;
    bottom: 31.85cqh; /* Füße auf dem Balken (Mock: Unterkante y 736) */
    transition: left 1.15s ease-in-out 0.45s;
}

.rw-mascot img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0;
    animation: rw-frame 0.72s infinite;
}

.rw-mascot img:nth-child(1) { animation-delay: -0s; }
.rw-mascot img:nth-child(2) { animation-delay: -0.09s; }
.rw-mascot img:nth-child(3) { animation-delay: -0.18s; }
.rw-mascot img:nth-child(4) { animation-delay: -0.27s; }
.rw-mascot img:nth-child(5) { animation-delay: -0.36s; }
.rw-mascot img:nth-child(6) { animation-delay: -0.45s; }
.rw-mascot img:nth-child(7) { animation-delay: -0.54s; }
.rw-mascot img:nth-child(8) { animation-delay: -0.63s; }

/* Angekommen: Walkcycle stoppen, nur die Pose 1 zeigen — Bild 31
   (1. Bild der Sequenz, Nutzerwunsch 23.12.2026) */
.rw-mascot.arrived img {
    animation: none;
    opacity: 0;
}

.rw-mascot.arrived img:nth-child(1) {
    opacity: 1;
}

@keyframes rw-frame {
    0%, 12.49% {
        opacity: 1;
    }
    12.5%, 100% {
        opacity: 0;
    }
}

/* Zeile unter der Ziellinie (Mock: Lora 27 an y 869) */
.rw-text {
    position: absolute;
    top: 80.46cqh; /* 869 */
    left: 0;
    width: 100%;
    margin: 0;
    font-size: 2.5cqh; /* 27/10,8 */
    line-height: 1.55;
    text-align: center;
    color: #2b2b2b;
}

/* Weiter-Pill (Mock: 164×79 an 879/942, gefüllt) */
.rw-continue {
    position: absolute;
    left: 50%;
    top: 87.22cqh; /* 942 */
    transform: translateX(-50%);
    width: 15.19cqh; /* 164 */
    height: 7.31cqh; /* 79 */
    border: none;
    border-radius: 3.66cqh;
    background: var(--pp-accent);
    color: #ffffff;
    font-family: var(--pp-heading-font);
    font-size: 2.59cqh; /* 28/10,8 */
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.2s ease;
}

.rw-continue:hover {
    transform: translateX(-50%) translateY(-2px);
}

/* ── Schritt 2: Abzeichen (Mock 22268) ────────────────────────────── */

/* Kritzel-Konfetti (Mock „Konfetti 1“: 885×962 an 517/59) — hinter der
   Karte, kein Klickfang. Burst beim Erscheinen (gestaffelt, mit
   Overshoot), danach Blinken/Atmen im Loop. */
.rw-konfetti {
    position: absolute;
    left: 47.87cqh; /* 517 */
    top: 5.46cqh; /* 59 */
    width: 81.94cqh; /* 885 */
    height: 89.07cqh; /* 962 */
    pointer-events: none;
}

.rw-konfetti-piece {
    position: absolute;
    height: auto;
    opacity: 0;
    transform: rotate(var(--rot)) scale(0.3);
    animation:
        rw-burst 0.5s var(--burst-delay) cubic-bezier(0.34, 1.56, 0.64, 1) forwards,
        rw-twinkle var(--twinkle-dur) calc(var(--burst-delay) + 0.5s) ease-in-out infinite;
}

@keyframes rw-burst {
    to {
        opacity: 1;
        transform: rotate(var(--rot)) scale(1);
    }
}

@keyframes rw-twinkle {
    0%, 100% {
        opacity: 1;
        transform: rotate(var(--rot)) scale(1);
    }
    50% {
        opacity: 0.25;
        transform: rotate(calc(var(--rot) + 16deg)) scale(0.85);
    }
}

/* Karten-Square (Mock „Rectangle 24“: 472² an 725, Radius 24) mit dem
   neuen Abzeichen (Mock: 400²) */
.rw-badge-card {
    position: absolute;
    left: 50%;
    top: 23.89cqh; /* 258 */
    transform: translateX(-50%);
    width: 43.7cqh; /* 472 */
    height: 43.7cqh;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 2.22cqh; /* 24 */
    background: #ffffff;
    animation: rw-card-in 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.rw-badge-card img {
    width: 37.04cqh; /* 400 */
    height: 37.04cqh;
    object-fit: contain;
}

@keyframes rw-card-in {
    from {
        opacity: 0;
        transform: translateX(-50%) scale(0.8);
    }
    to {
        opacity: 1;
        transform: translateX(-50%) scale(1);
    }
}
</style>
