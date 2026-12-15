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
            {
                id: "nase",
                label: "Nase",
                areas: [{ x: 0.378, y: 0.54, r: 85 }],
            },
            {
                id: "ohren",
                label: "Ohren",
                areas: [
                    { x: 0.35, y: 0.11, r: 75 },
                    { x: 0.6, y: 0.12, r: 75 },
                ],
            },
            {
                id: "fell",
                label: "Fell",
                areas: [
                    { x: 0.72, y: 0.38, r: 105 },
                    { x: 0.58, y: 0.78, r: 105 },
                    { x: 0.87, y: 0.52, r: 105 },
                ],
            },
        ],
        // KI-Tipp (wie in Game 2): Nach so vielen Fehlversuchen kommt die
        // KI-Stimme von selbst mit einem Hinweis
        tipAfterAttempts: 2,
        tip: {
            text: "Ich erkenne Dinge immer an ganz bestimmten Stellen: am Kopf — Augen, Nase, Ohren —, am Fell des Körpers und an den Pfoten. Schau genau dort nach!",
        },
        // Text beim Auflösen
        question: "Hast du erkannt, um was es sich handelt?",
        answer: "KI kann mit diesen drei Merkmalen erkennen, dass es sich um einen Hund handelt.",
        explain:
            "Eine KI erkennt Objekte über Merkmale, die an genau diesen Stellen stecken, Augen, Konturen, Muster, Proportionen. Erst werden Kanten und Farbverläufe gefunden, dann Formen wie Augen und Schnauze, am Ende das Ganze: „Hund, 97 %\".",
    },
}
