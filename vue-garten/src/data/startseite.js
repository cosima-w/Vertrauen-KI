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
    // Unten links: „Spielregeln“-Textlink (Text/Overlay folgen) + Logbuch-Pill
    // (Mock 25594, Stand 26.12. 19:52: Cabinet Grotesk Bold 28/31, #E56837;
    // Button = Weiter-Schaltfläche-Pill, 191×59, Radius 999, 3px Rand)
    spielregeln: { x: 78, y: 947 },
    logbuch: { x: 52, y: 997, w: 191, h: 59 },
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

// Weiße Handschrift-Routen („Group 8“: der große Kreis um die Überschrift
// + 10 gerade Linien) kommen als exportiertes SVG aus dem Mock —
// src/assets/startseite/routen.svg (FigCraft Node 25594, Group 8; im
// Gegensatz zum alten Frame 28907 ist dieser Frame ungespiegelt gespeichert,
// die Koordinaten gelten direkt in Render-Punkten).
