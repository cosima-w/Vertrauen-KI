// ─────────────────────────────────────────────────────────────────────────────
// Layout der Startseiten-Karte („Startseite", FigCraft Node 28907, 1920×1080)
// ─────────────────────────────────────────────────────────────────────────────
// Die zehn Themen liegen als Badge-Illustrationen auf der Karte — dieselben
// Zeichnungen wie die Abzeichen (Game 1: Koffer, 2: Queen, 3: Tennis,
// 4: Pilze, 5: Doughnut, 6: Tiger, 7: Schaf, 8: Zielscheibe, 9: Blumentopf,
// 10: Taschenlampe). Nicht geschaffte Themen zeigen die graue Variante
// („Badge-GameX 2"-Frames aus FigCraft, als SVG exportiert), geschaffte die
// farbige Badge-SVG aus public/images/badges/ (Endzustand-Mock: Node 25594).
//
// Alle Koordinaten sind Render-Punkte des 1920×1080-Mocks. Die Badge-Boxen
// sind die 400×400-Rahmen aus FigCraft (die Zeichnung liegt mittig darin);
// klickbar ist die ganze Box — bei Überlappungen (boxende Ecken) gewinnt der
// im Mock vorn liegende Badge, deshalb ist die Reihenfolge unten zugleich
// die DOM-Reihenfolge (später im DOM = weiter vorn).
// ─────────────────────────────────────────────────────────────────────────────

import grau1 from "@/assets/startseite/grau-1-koffer.svg"
import grau2 from "@/assets/startseite/grau-2-queen.svg"
import grau3 from "@/assets/startseite/grau-3-tennis.svg"
import grau4 from "@/assets/startseite/grau-4-pilze.svg"
import grau5 from "@/assets/startseite/grau-5-doughnut.svg"
import grau6 from "@/assets/startseite/grau-6-tiger.svg"
import grau7 from "@/assets/startseite/grau-7-schaf.svg"
import grau8 from "@/assets/startseite/grau-8-zielscheibe.svg"
import grau9 from "@/assets/startseite/grau-9-blumentopf.svg"
import grau10 from "@/assets/startseite/grau-10-taschenlampe.svg"

export const startLayout = {
    // Weiße Kreis-Fläche in der Kartenmitte, auf der die Überschrift liegt
    heading: { x: 802, y: 533, w: 262, text: "Entdecke,\nwie KI funktioniert" },
    // Unten links: „Spielregeln"-Textlink (Text/Design folgen) + Logbuch-Knopf
    spielregeln: { x: 121, y: 961 },
    logbuch: { x: 95, y: 1006, w: 126, h: 40 },
    size: 400,
    badges: [
        { game: 2, grau: grau2, x: -48, y: 380 }, // Queen
        { game: 5, grau: grau5, x: 303, y: 390 }, // Doughnut
        { game: 7, grau: grau7, x: 442, y: 720 }, // Schaf
        { game: 4, grau: grau4, x: 698, y: -27 }, // Pilze
        { game: 6, grau: grau6, x: 1071, y: 243 }, // Tiger
        { game: 9, grau: grau9, x: 1564, y: 176 }, // Blumentopf
        { game: 10, grau: grau10, x: 1293, y: -83 }, // Taschenlampe
        { game: 8, grau: grau8, x: 128, y: -79 }, // Zielscheibe
        { game: 3, grau: grau3, x: 1065, y: 660 }, // Tennis
        { game: 1, grau: grau1, x: 1550, y: 650 }, // Koffer
    ],
}

// Weiße Handschrift-Routen („Group 8" im Mock): der große Kreis um die
// Überschrift + 10 gerade Linien. Linien als Endpunkte (Mittellinie,
// Strichstärke 30 px, Farbe #FFFFFF) — vermessen aus den FigCraft-AABBs
// (Render-Lage der Kreises verifiziert: 721–1096 px wie im Mock).
export const startRoutes = {
    circle: { cx: 908.4, cy: 600.9, rx: 172.5, ry: 165.9 },
    lines: [
        { x1: -199.1, y1: 479.9, x2: 768.9, y2: 228.4 },
        { x1: 925.7, y1: 1080, x2: 990.6, y2: 773.4 },
        { x1: 1107.8, y1: 633.2, x2: 2114, y2: 633.2 },
        { x1: 1470.8, y1: 354.1, x2: 2114, y2: 9.2 },
        { x1: 1000.7, y1: 429.4, x2: 1282.7, y2: -16 },
        { x1: 431.1, y1: 369.6, x2: 656.3, y2: -15.9 },
        { x1: 1422.1, y1: 1080, x2: 1500.8, y2: 610.5 },
        { x1: 1224, y1: 633.2, x2: 1634.9, y2: 95.4 },
        { x1: 303, y1: 1080, x2: 303, y2: 341 },
        { x1: -208.4, y1: 701.4, x2: 736.4, y2: 1005.8 },
    ],
}
