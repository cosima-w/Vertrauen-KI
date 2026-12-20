// Daten zum Mini-Game 10 „Bilderkennung" (Thema Bilderkennung): Das Bild eines
// Hundes ist vollständig schwarz verdeckt. Die drei Taschenlampen werden frei
// positioniert und per „Absenden" geprüft — erst dann wird aufgedeckt, welche
// Bereiche eine KI erkennt: Kopf (Augen & Schnauze), Rumpf (Fellmuster) und
// Beine & Pfoten.
//
// Bild: images/game10/dog.jpg — Pexels-Foto aus dem Mock
// figcraft://node/5882 (Nutzer-Freigabe). Zonen und Lichtkreise sind als
// Anteile an Breite/Höhe (0..1) angegeben.
export const game10Data = {
    title: "Licht ins Dunkel",

    // Startscreen-Aufgabenbox (Text nach Nutzer-Freigabe, 28.11.2026 —
    // der Figma-Frame enthielt den falschen Aufgaben-Text aus Game 2);
    // Label-Baustein wie in Game 1–9 („Probiere es selbst aus!“).
    task: {
        label: "Probiere es selbst aus!",
        text: "Unter dem schwarzen Schleier verbirgt sich ein Bild. Bewege die drei Taschenlampen zu den vermuteten Stellen und klicke auf „Absenden“.",
    },

    intro: {
        title: "Bilderkennung",
        text: `Unter dem schwarzen Schleier verbirgt sich ein Bild. Mit drei Taschenlampen suchst du die Stellen, an denen eine KI ein Objekt erkennt. Positioniere die Lampen und klicke auf „Absenden“ — die richtigen Bereiche bleiben sichtbar. Welche drei Stellen sind es?`,
    },

    scene: {
        file: "images/game10/dog.jpg",
        // Eigene Taschenlampen-Illustration: horizontal gezeichnet, Lampenkopf
        // nach rechts (wird um 45° in den Lichtkegel rotiert). Fehlt die Datei,
        // bleibt die gezeichnete Lampe aktiv.
        flashFile: "images/game10/flashlight.png",
        // SVG-ViewBox der Szene
        viewW: 850,
        viewH: 560,
        // Radius eines Lichtkreises (in ViewBox-Pixeln) — bewusst klein,
        // damit nicht zu viel vom Bild vorweg freigegeben wird und die
        // Suche knifflig bleibt
        lampRadius: 45,
        // Startpositionen der drei Lichtkreise (Anteil an Breite/Höhe)
        lamps: [
            { x: 0.12, y: 0.18 },
            { x: 0.88, y: 0.22 },
            { x: 0.14, y: 0.94 },
        ],
        // Zielzonen mit GROSSZÜGIGEN Treffer-Kreisen (Anteil an Breite/Höhe,
        // r = Radius in ViewBox-Pixeln): Eine Lampe trifft, wenn ihre MITTE
        // in einem der Kreise liegt — genau eine Stelle treffen ist nie
        // nötig. Ohren: ein Kreis pro Ohr (beide zählen); Fell: mehrere
        // große Kreise über dem ganzen Körper („überall korrekt“).
        // Kalibriert auf dem Pexels-Hundefoto (Mock figcraft://node/5882).
        zones: [
            { id: "nase", areas: [{ x: 0.378, y: 0.54, r: 85 }] },
            {
                id: "ohren",
                areas: [
                    { x: 0.35, y: 0.11, r: 75 },
                    { x: 0.6, y: 0.12, r: 75 },
                ],
            },
            {
                id: "fell",
                areas: [
                    { x: 0.72, y: 0.38, r: 105 },
                    { x: 0.58, y: 0.78, r: 105 },
                    { x: 0.87, y: 0.52, r: 105 },
                ],
            },
        ],
        // KI-Tipp (Nutzerwunsch 12/2026): Nach so vielen Fehlversuchen
        // fragt die KI nach, WAS unklar ist — Frage-Buttons statt fertiger
        // Antwort. Erst die gewählte Frage bekommt die passende Antwort
        // (Chat-Fassung wäre schöner, ist aber zu komplex; die Buttons
        // sind der Kompromiss). Texte: Nutzer pflegt sie in Phase 2.
        tipAfterAttempts: 2,
        tip: {
            question: "Ich merke, das ist schwieriger als gedacht. Was ist denn unklar?",
            options: [
                {
                    label: "Wo muss eine Lampe hin?",
                    answer: "Die KI erkennt Körperregionen: der Kopf mit Augen, Nase und Ohren, das Fell am Körper und die Pfoten. Eine Lampe gehört auf genau so eine Stelle.",
                },
                {
                    label: "Was ist ein „Bereich“?",
                    answer: "Ein Bereich ist ein Körperteil, das die KI wiedererkennt — nicht die ganze Tierart und nicht der Hintergrund.",
                },
                {
                    label: "Ich finde das letzte nicht",
                    answer: "Gehe das Tier systematisch durch: Kopf, Fell, Pfoten — an einer dieser drei Regionen fehlt noch eine Lampe.",
                },
            ],
        },
    },
}
