import Game1TokenGame from "@/components/games/Game1TokenGame.vue"
import Game1Panorama from "@/components/games/Game1Panorama.vue"
import Game2CutoffGame from "@/components/games/Game2CutoffGame.vue"
import Game3BiasGame from "@/components/games/Game3BiasGame.vue"
import Game4SycophancyGame from "@/components/games/Game4SycophancyGame.vue"
import Game5BentoGame from "@/components/games/Game5BentoGame.vue"
import Game6PatternGame from "@/components/games/Game6PatternGame.vue"
import Game7SheepDetector from "@/components/games/Game7SheepDetector.vue"
import Game7Panorama from "@/components/games/Game7Panorama.vue"
import Game8BlackboxGame from "@/components/games/Game8BlackboxGame.vue"
import Game9HumanWorkGame from "@/components/games/Game9HumanWorkGame.vue"
import Game10FlashlightGame from "@/components/games/Game10FlashlightGame.vue"
import Game11DonutGame from "@/components/games/Game11DonutGame.vue"
// Burger-Illustration aus dem Figma-Panorama (Node 1:63 „image 68") — Icon für Kernbereich 1
import burgerImg from "@/assets/game1-panorama/image-68.png"
// Kopf-Doodle aus dem Figma-Panorama „Desktop - 58" (Node 13:55 „image 111") — Icon für Technik 2
import kopfImg from "@/assets/game7-panorama/image-111.png"

export const gameRegistry = {
    1: { component: Game1TokenGame, panorama: Game1Panorama, icon: burgerImg },
    2: { component: Game2CutoffGame },
    3: { component: Game3BiasGame },
    4: { component: Game4SycophancyGame },
    5: { component: Game5BentoGame },
    6: { component: Game6PatternGame },
    7: { component: Game7SheepDetector, panorama: Game7Panorama, icon: kopfImg },
    // Technik 3: Blackbox-Schießbahn (verborgene Ablenkungsregel)
    8: { component: Game8BlackboxGame },
    // Technik 4: Menschliche Arbeit (CAPTCHA / Zuordnen / Objekte markieren)
    9: { component: Game9HumanWorkGame },
    // Bilderkennung: Taschenlampen-Suche nach KI-Merkmalen am Hund
    10: { component: Game10FlashlightGame },
    // Theorie 1: Donut-Box — Bestell-Boxen = Token; was oft zusammen bestellt
    // wird, kommt in eine Box (Mechanik wie Game 5, neues Gewand)
    11: { component: Game11DonutGame },
}
