<script setup>
// Bias-Info-Panorama: ersetzt im TopicModal (Große Ansicht, Thema 3
// „Bias“) die Sektionen „01 / THEMA“ + „02 / INFORMATION“ durch das
// FigCraft-Design „Desktop - 104“ (Node 20731, 9489×1080, Hintergrund
// #F2EFE4). Anders als die anderen Panoramen hat dieser Mock keine
// Marker-Rechtecke → keine Begriffs-Dropdowns; die Komponente zeigt nur
// Design, Texte und Illustrationen (Umfrage, Waage, Gorilla,
// Maskottchen-liest, Burger wiederverwendet). Die beiden weißen Karten
// über dem lesenden Maskottchen haben ihre eckige Ecke jeweils zur
// Mitte hin (links: unten rechts, rechts: unten links) und liegen im
// Mock hinter dem Maskottchen.
import { ref, computed, onMounted, onBeforeUnmount } from "vue"

const DESIGN_W = 9489
const DESIGN_H = 1080

const imgWelle = new URL("@/assets/bias-panorama/bi-welle.svg", import.meta.url).href
const imgIcon = new URL("@/assets/game1-panorama/image-68.png", import.meta.url).href
const imgUmfrage = new URL("@/assets/bias-panorama/bi-umfrage.png", import.meta.url).href
const imgWaage = new URL("@/assets/bias-panorama/bi-waage.png", import.meta.url).href
const imgGorilla = new URL("@/assets/bias-panorama/bi-gorilla.png", import.meta.url).href
const imgMaskottchen = new URL("@/assets/bias-panorama/bi-maskottchen-liest.png", import.meta.url).href

const wrap = ref(null)
const scale = ref(1)
const canvasStyle = computed(() => ({ transform: `scale(${scale.value})` }))

function updateScale() {
    const element = wrap.value
    if (!element) return
    scale.value = Math.max(0.2, element.clientHeight / DESIGN_H)
}

// ResizeObserver statt window-resize: Die Sektion ist im kleinen Overlay
// display:none (Höhe 0) und bekommt ihre echte Größe erst beim Aufklappen —
// der Observer feuert dann und skaliert den Canvas korrekt.
let resizeObserver = null

onMounted(() => {
    updateScale()
    resizeObserver = new ResizeObserver(updateScale)
    if (wrap.value) resizeObserver.observe(wrap.value)
})
onBeforeUnmount(() => {
    if (resizeObserver) resizeObserver.disconnect()
})
</script>

<template>
    <div ref="wrap" class="bi-wrap" data-node-id="20731" data-name="Bias (Bereich 01+02)">
        <div class="bi-canvas" :style="canvasStyle">
            <!-- 20734 Linie Wellen (SVG-Export mit Stroke-Überstand); als
                 erstes Kind gerendert, damit das Canvas-große <img> nichts
                 überdeckt (wie in allen Panoramen) -->
            <img
                class="abs"
                style="left: 184.046px; top: 238.329px; width: 9354.043px; height: 879.958px"
                :src="imgWelle"
                alt=""
                data-node-id="20734"
            />
            <!-- 21676 image 68 (Burger-Icon oben links, Asset wiederverwendet) -->
            <img
                class="abs"
                style="left: 108px; top: 96px; width: 167px; height: 145px"
                :src="imgIcon"
                alt=""
                data-node-id="21676"
            />
            <!-- 20733 Titel -->
            <h1 class="abs bi-heading" style="left: 108px; top: 269px" data-node-id="20733">Bias</h1>
            <!-- 20732 Intro-Text -->
            <p class="abs bi-body" style="left: 108px; top: 425px; width: 599px" data-node-id="20732">
                Bias beschreibt die Verzerrung in KI-Modellen, die auf unausgewogenen Trainingsdaten
                basiert. Diese Verzerrung kann sich beispielsweise in Form von rassistischen oder
                sexistischen Outputs zeigen.
            </p>
            <!-- 20740 starker Text (Konkret bedeutet Bias; 45px) -->
            <p class="abs bi-body-strong" style="left: 1324px; top: 138px; width: 896px" data-node-id="20740">
                Konkret bedeutet Bias, dass eine KI bestimmte Gruppen, Personen oder Perspektiven
                bevorzugt oder benachteiligt. Das kann passieren, wenn die Trainingsdaten nicht
                ausgewogen sind oder bestimmte Gruppen darin zu wenig vertreten sind.
            </p>
            <!-- 20746 Umfrage-Illustration -->
            <img
                class="abs"
                style="left: 1720px; top: 568px; width: 500px; height: 500px"
                :src="imgUmfrage"
                alt="Illustration: Umfrage"
                data-node-id="20746"
            />
            <!-- 20741 Umfrage-Vergleich -->
            <p class="abs bi-body" style="left: 1324px; top: 700px; width: 498px" data-node-id="20741">
                Das ist vergleichbar mit einer Umfrage, bei der nur eine bestimmte Menschengruppe
                befragt wird. Die Ergebnisse können nicht die gesamte Bevölkerung repräsentieren, da
                viele Perspektiven fehlen.
            </p>
            <!-- 20736 linke Karte über dem Maskottchen (Ecke unten rechts
                 eckig, zeigt aufs Maskottchen; liegt im Mock dahinter) -->
            <div
                class="abs bi-card bi-card-left"
                style="left: 2603px; top: 279px; width: 405px; height: 314px"
                data-node-id="20736"
            ></div>
            <!-- 20738 Karten-Text Gesichtserkennung -->
            <p class="abs bi-body" style="left: 2689px; top: 334px; width: 306px" data-node-id="20738">
                Eine KI für Gesichtserkennung erkennt manche Hauttöne schlechter als andere.
            </p>
            <!-- 20735 rechte Karte (Ecke unten links eckig, wie in den
                 anderen Panoramen) -->
            <div
                class="abs bi-card bi-card-right"
                style="left: 3059px; top: 303px; width: 405px; height: 290px"
                data-node-id="20735"
            ></div>
            <!-- 20737 Karten-Text Berufe/Geschlecht -->
            <p class="abs bi-body" style="left: 3124px; top: 379px; width: 389px" data-node-id="20737">
                Eine KI verbindet bestimmte Berufe mit einem Geschlecht.
            </p>
            <!-- 21458 Maskottchen (liest) -->
            <img
                class="abs"
                style="left: 2765px; top: 551px; width: 459px; height: 459px"
                :src="imgMaskottchen"
                alt="Illustration: Maskottchen"
                data-node-id="21458"
            />
            <!-- 20745 Transparenz-Text -->
            <p class="abs bi-body" style="left: 3748px; top: 684px; width: 635px" data-node-id="20745">
                Die mangelnde Transparenz über die Trainingsdaten erschwert es, solche Einflüsse
                nachzuvollziehen. Dadurch besteht unter anderem das Risiko, dass Fehlinformationen
                verbreitet werden.
            </p>
            <!-- 20744 Bias-Arten-Text (Absatzluke wie im Mock) -->
            <p class="abs bi-body" style="left: 4797px; top: 105px; width: 665px" data-node-id="20744">
                Es gibt verschiedene Arten von Bias, drei Formen sind besonders häufig.
                <br />
                <br />
                Bei Latent Bias korrelieren Ergebnisse des Algorithmus mit Daten wie Geschlecht, Rasse
                oder Einkommen. So kann KI beispielsweise lernen, dass Ärzte häufiger männlich sind,
                wenn die Trainingsdaten zeigen, dass deutlich mehr Männer als Ärzte eingestellt wurden
                als Frauen.
            </p>
            <!-- 20970 Waage-Illustration (Latent Bias) -->
            <img
                class="abs"
                style="left: 4880px; top: 519px; width: 500px; height: 500px"
                :src="imgWaage"
                alt="Illustration: Waage"
                data-node-id="20970"
            />
            <!-- 20743 Selection-Bias-Text -->
            <p class="abs bi-body" style="left: 6048px; top: 380px; width: 617px" data-node-id="20743">
                Selection Bias entsteht, wenn in den Trainingsdaten eine bestimmte Personengruppe
                überrepräsentiert ist und andere unterrepräsentiert. Beispielsweise wurde eine KI
                trainiert, die zur Bewertung von Schönheitswettbewerben eingesetzt wird. Da der
                Trainingsdatensatz überwiegend Bilder weißer Personen enthält, wurden entsprechend
                großenteils weiße Personen als Gewinner ausgewählt.
            </p>
            <!-- 20742 Interaction-Bias-Text -->
            <p class="abs bi-body" style="left: 7197px; top: 183px; width: 713px" data-node-id="20742">
                Interaction Bias entsteht durch die Interaktion von Mensch und KI. Dabei kann ein
                KI-System Vorurteile oder Verhaltensweisen aus Interaktionen mit Menschen übernehmen
                und diese anschließend in den eigenen Ergebnissen reproduzieren.
            </p>
            <!-- 21129 Gorilla-Illustration (Interaction Bias) -->
            <img
                class="abs"
                style="left: 7459px; top: 437px; width: 500px; height: 500px"
                :src="imgGorilla"
                alt="Illustration: Gorilla"
                data-node-id="21129"
            />
            <!-- 20739 Predictive-Policing-Text (Absatzluke wie im Mock) -->
            <p class="abs bi-body" style="left: 8434px; top: 250px; width: 767px" data-node-id="20739">
                Beim Predictive Policing werden Polizeidaten genutzt, um vorherzusagen, in welchen
                Gebieten zukünftig besonders viele Straftaten auftreten könnten. Diese Daten spiegeln
                nicht unbedingt die tatsächliche Kriminalität wider, sondern auch, wo besonders viel
                Polizei eingesetzt wird.
                <br />
                <br />
                Wird in einem Gebiet häufig kontrolliert, können dort mehr Straftaten registriert
                werden. Dadurch kann die KI das Gebiet wieder als auffällig einstufen, was zu noch mehr
                Polizeikontrollen führt. So entsteht eine Rückkopplungsschleife, durch die bestehende
                Verzerrungen verstärkt werden können.
            </p>
        </div>
    </div>
</template>

<style scoped>
.bi-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    /* Frame-Füllung aus dem Mock (Node 20731) — die Sektion im TopicModal
       trägt dieselbe Farbe, so bleibt die Komponente Solo bereits korrekt */
    background: #f2efe4;
}

.bi-canvas {
    position: absolute;
    left: 0;
    top: 0;
    width: 9489px;
    height: 1080px;
    transform-origin: top left;
    --pp-heading-font: "Cabinet Grotesk", Inter, "Segoe UI", Roboto, sans-serif;
    --pp-body-font: Lora, Georgia, "Times New Roman", serif;
}

.abs {
    position: absolute;
}

.bi-heading {
    margin: 0;
    font-family: var(--pp-heading-font);
    font-weight: 500;
    font-size: 74px;
    color: var(--pp-accent);
    letter-spacing: -0.814px;
    line-height: 1.5;
    white-space: nowrap;
}

.bi-body {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 500;
    font-size: 30px;
    color: #332c29;
    letter-spacing: -0.33px;
    line-height: 1.5;
}

.bi-body-strong {
    margin: 0;
    font-family: var(--pp-body-font);
    font-weight: 600;
    font-size: 45px;
    color: #332c29;
    letter-spacing: -0.495px;
    line-height: 1.25;
}

/* Weiße Karten über dem Maskottchen: weiße Fläche, oranger Rand.
   Eckige Ecke jeweils zur Mitte des Maskottchens hin (Node 20736:
   unten rechts / Node 20735: unten links wie in den anderen
   Panoramen). */
.bi-card {
    background: #fff;
    border: 1px solid #ff9873;
    box-sizing: border-box;
}

.bi-card-left {
    border-radius: 150px 150px 0 150px;
}

.bi-card-right {
    border-radius: 150px 150px 150px 0;
}
</style>
