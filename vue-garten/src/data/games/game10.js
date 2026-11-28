// Daten zum Mini-Game 10 „Bilderkennung" (Thema Bilderkennung): Das Bild eines
// Hundes ist vollständig schwarz verdeckt. Mit drei unabhängig beweglichen
// Lichtkreisen (Taschenlampen-Effekt) werden die drei Bereiche aufgedeckt, an
// denen eine KI ein Objekt erkennt: Kopf (Augen & Schnauze), Rumpf (Fellmuster)
// und Beine & Pfoten.
//
// Bild-Slot: images/game10/dog.png — fehlt die Datei, zeigt das Spiel eine
// handgezeichnete SVG-Fallback-Szene (Palette-Farben). Zonen und Lichtkreise
// sind als Anteile an Breite/Höhe (0..1) angegeben und bei eigenem Bild
// hier anpassbar.
export const game10Data = {
    title: "Licht ins Dunkel",

    // Startscreen-Aufgabenbox (Text nach Nutzer-Freigabe, 28.11.2026 —
    // der Figma-Frame enthielt den falschen Aufgaben-Text aus Game 2);
    // Label-Baustein wie in Game 1–9 („Probiere es selbst aus!“).
    task: {
        label: "Probiere es selbst aus!",
        text: "Unter dem schwarzen Schleier verbirgt sich ein Bild. Bewege die Taschenlampe und finde die Stellen, an denen eine KI Merkmale erkennt.",
    },

    intro: {
        title: "Bilderkennung",
        text: `Unter dem schwarzen Schleier verbirgt sich ein Bild. Mit drei Taschenlampen suchst du die Stellen, an denen eine KI ein Objekt erkennt. Welche drei Stellen sind es? Finde es heraus!`,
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
        // Zielzonen: die Bereiche, an denen die KI Merkmale findet
        // (Anteil an Breite/Höhe, r = Radius in ViewBox-Pixeln) —
        // auf das Hundefoto abgestimmt: Nase, Ohren, Fell
        zones: [
            { id: "nase", x: 0.36, y: 0.55, r: 55, label: "Nase" },
            { id: "ohren", x: 0.55, y: 0.1, r: 70, label: "Ohren" },
            { id: "fell", x: 0.65, y: 0.56, r: 90, label: "Fell" },
        ],
        // Text beim Auflösen
        question: "Hast du erkannt, um was es sich handelt?",
        answer: "KI kann mit diesen drei Merkmalen erkennen, dass es sich um einen Hund handelt.",
        explain:
            "Eine KI erkennt Objekte über Merkmale, die an genau diesen Stellen stecken, Augen, Konturen, Muster, Proportionen. Erst werden Kanten und Farbverläufe gefunden, dann Formen wie Augen und Schnauze, am Ende das Ganze: „Hund, 97 %\".",
    },

    debrief: {
        title: "Aufklärung — Wie KI Bilder sieht",
        text: "Für dich war die Aufgabe leicht. Nase, Fell, Pfoten — klar ein Hund. Eine KI „sieht\" aber keine Bilder, sondern nur Zahlen. Aus Millionen Beispielen lernt sie Muster. Genau die Bereiche, die du mit deinen Lichtkreisen aufgedeckt hast, sind die Stellen, an denen die KI ihre Beweise sammelt. Was eine KI erkennt, hat sie aus Beispielen gelernt. Gibt es davon zu wenige oder sind sie einseitig, entstehen Verzerrungen, wie du in den nächsten Spielen siehst.",
    },
}
