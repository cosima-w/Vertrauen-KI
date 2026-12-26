import Game1TokenGame from "@/components/games/Game1TokenGame.vue"
import Game2CutoffGame from "@/components/games/Game2CutoffGame.vue"
import Game3BiasGame from "@/components/games/Game3BiasGame.vue"
import Game4SycophancyGame from "@/components/games/Game4SycophancyGame.vue"
import Game5BentoGame from "@/components/games/Game5BentoGame.vue"
import Game6PatternGame from "@/components/games/Game6PatternGame.vue"
import Game7SheepDetector from "@/components/games/Game7SheepDetector.vue"
import Game8BlackboxGame from "@/components/games/Game8BlackboxGame.vue"
import Game9HumanWorkGame from "@/components/games/Game9HumanWorkGame.vue"
import Game10FlashlightGame from "@/components/games/Game10FlashlightGame.vue"
import Game11DonutGame from "@/components/games/Game11DonutGame.vue"
// TEMPORÄR: Walkcycle-Test-Screen (Nutzer-Wunsch 25.12.2026) — siehe
// Kommentar am Registry-Eintrag 12.
import Game12WalkcycleTest from "@/components/games/Game12WalkcycleTest.vue"
// Tokens-Bereich 01+02 als Design-Panorama (FigCraft Node 7390) mit
// Begriffs-Dropdowns (Node 6539) — ersetzt im TopicModal die beiden
// generischen Sektionen „01 / THEMA“ + „02 / INFORMATION“ für Thema 5.
import TokensInfoPanorama from "@/components/games/TokensInfoPanorama.vue"
// Halluzinationen-Bereich 01+02 als Design-Panorama (FigCraft Node 11266,
// „Desktop - 99“) mit denselben Begriffs-Dropdowns — für Thema 1.
import HalluzinationInfoPanorama from "@/components/games/HalluzinationInfoPanorama.vue"
// Trainingsdaten-Bereich 01+02 als Design-Panorama (FigCraft Node 12855)
// mit denselben Begriffs-Dropdowns — für Thema 7.
import TrainingsdatenInfoPanorama from "@/components/games/TrainingsdatenInfoPanorama.vue"
// Training-Bereich 01+02 als Design-Panorama (FigCraft Node 13733) mit
// denselben Begriffs-Dropdowns — für Thema 6.
import TrainingInfoPanorama from "@/components/games/TrainingInfoPanorama.vue"
// Bilderkennung-Bereich 01+02 als Design-Panorama (FigCraft Node 14304)
// mit denselben Begriffs-Dropdowns — für Thema 10.
import BilderkennungInfoPanorama from "@/components/games/BilderkennungInfoPanorama.vue"
// Menschliche-Arbeit-Bereich 01+02 als Design-Panorama (FigCraft Node 17271)
// mit denselben Begriffs-Dropdowns — für Thema 9.
import MenschlicheArbeitInfoPanorama from "@/components/games/MenschlicheArbeitInfoPanorama.vue"
// Bias-Bereich 01+02 als Design-Panorama (FigCraft Node 20731) — für
// Thema 3; der Mock hat keine Marker → keine Begriffs-Dropdowns.
import BiasInfoPanorama from "@/components/games/BiasInfoPanorama.vue"
// Knowledge-Cutoff-Bereich 01+02 als Design-Panorama (FigCraft Node
// 19196) mit denselben Begriffs-Dropdowns — für Thema 2.
import KnowledgeCutoffInfoPanorama from "@/components/games/KnowledgeCutoffInfoPanorama.vue"
// Sycophancy-Bereich 01+02 als Design-Panorama (FigCraft Node 19960) mit
// denselben Begriffs-Dropdowns („Modell“/„Sprachmodelle“ gelb, „RLHF“
// orange) — für Thema 4.
import SycophancyInfoPanorama from "@/components/games/SycophancyInfoPanorama.vue"
// Blackbox-Bereich 01+02 als Design-Panorama (FigCraft Node 22841) mit
// denselben Begriffs-Dropdowns („Training“ orange, „Erklärbare KI“ gelb)
// — für Thema 8.
import BlackboxInfoPanorama from "@/components/games/BlackboxInfoPanorama.vue"
// Burger-Illustration aus dem Figma-Panorama (Node 1:63 „image 68") — Icon für Kernbereich 1
import burgerImg from "@/assets/game1-panorama/image-68.png"
// Kopf-Doodle aus dem Figma-Panorama „Desktop - 58" (Node 13:55 „image 111") — Icon für Technik 2
import kopfImg from "@/assets/game7-panorama/image-111.png"

export const gameRegistry = {
    // infoPanorama: optionale Komponente, die im erweiterten Modal die
    // Sektionen 01/02 ersetzt; infoPanoramaWidth = Design-Breite in px
    // (Sektionsbreite = Breite / 1080 * Fensterhöhe)
    1: {
        component: Game1TokenGame,
        icon: burgerImg,
        infoPanorama: HalluzinationInfoPanorama,
        infoPanoramaWidth: 6218,
    },
    // Abschneide-Spiel nach Mock Node 6311 (Modell-Team zusammenstellen,
    // Frage wählen, Zeitleisten-Auflösung)
    2: {
        component: Game2CutoffGame,
        infoPanorama: KnowledgeCutoffInfoPanorama,
        infoPanoramaWidth: 6690,
    },
    // Profilkarten-Rangliste nach Mock Node 6348 (Regler-Raten, Platz 1 orange)
    3: {
        component: Game3BiasGame,
        infoPanorama: BiasInfoPanorama,
        infoPanoramaWidth: 9489,
    },
    // Sycophancy-Panorama nach Mock Node 19960 (zwei gelbe + ein oranger
    // Begriff mit Dropdown-Box)
    4: {
        component: Game4SycophancyGame,
        infoPanorama: SycophancyInfoPanorama,
        infoPanoramaWidth: 9113,
    },
    // infoPanorama: optionale Komponente, die im erweiterten Modal die
    // Sektionen 01/02 ersetzt (Thema 1 „Halluzinationen“, Thema 2
    // „Knowledge Cutoff“, Thema 3 „Bias“, Thema 4 „Sycophancy“, Thema 5
    // „Tokens“, Thema 6 „Training“, Thema 7 „Trainingsdaten“, Thema 9
    // „Menschliche Arbeit“, Thema 10 „Bilderkennung“)
    5: { component: Game5BentoGame, infoPanorama: TokensInfoPanorama, infoPanoramaWidth: 8545 },
    6: { component: Game6PatternGame, infoPanorama: TrainingInfoPanorama, infoPanoramaWidth: 8578 },
    7: {
        component: Game7SheepDetector,
        icon: kopfImg,
        infoPanorama: TrainingsdatenInfoPanorama,
        infoPanoramaWidth: 6809,
    },
    // Technik 3: Blackbox-Schießbahn (verborgene Ablenkungsregel)
    8: {
        component: Game8BlackboxGame,
        infoPanorama: BlackboxInfoPanorama,
        infoPanoramaWidth: 6433,
    },
    // Technik 4: Menschliche Arbeit (CAPTCHA / Zuordnen / Objekte markieren)
    9: {
        component: Game9HumanWorkGame,
        infoPanorama: MenschlicheArbeitInfoPanorama,
        infoPanoramaWidth: 7835,
    },
    // Bilderkennung: Taschenlampen-Suche nach KI-Merkmalen am Hund
    10: {
        component: Game10FlashlightGame,
        infoPanorama: BilderkennungInfoPanorama,
        infoPanoramaWidth: 8623,
    },
    // Theorie 1: Donut-Box — Bestell-Boxen = Token; was oft zusammen bestellt
    // wird, kommt in eine Box (Mechanik wie Game 5, neues Gewand)
    11: { component: Game11DonutGame },
    // ── TEMPORÄR (Nutzer-Wunsch 25.12.2026): Walkcycle-Test statt Quiz ──
    // Thema 12 („Theorie 2“, bisher Quiz-Platzhalter) zeigt eine Bühne,
    // auf der das Maskottchen in Belohnungs-Screen-Größe und -Tempo
    // dauerhaft von links nach rechts läuft — zum Beurteilen von Frame-
    // Reihenfolge und Schrittzyklus. Emitiert nie „completed“ (kein
    // Reward, kein Fortschritt). Wird ersetzt, sobald das echte Spiel
    // für Thema 12 feststeht.
    12: { component: Game12WalkcycleTest },
}
