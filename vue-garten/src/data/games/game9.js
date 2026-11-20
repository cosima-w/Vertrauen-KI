// Daten zum Mini-Game 9 „Menschliche Arbeit" (Technik 4): Drei Level, die
// reale menschliche Arbeit hinter KI-Trainingsdaten nachspielen — CAPTCHA-
// Klicken, Bildbeschreibungen zuordnen und Objekte markieren (Annotation).
// Alle Bild-Slots sind eigene Dateien unter images/game9/…; fehlt eine Datei,
// zeigt das Spiel automatisch den Emoji-Fallback (Probe wie in Game 7).
export const game9Data = {
    intro: {
        title: "Menschliche Arbeit",
        text: "Hinter KI steckt unsichtbare menschliche Arbeit. Ohne sie könnte keine KI lernen. In drei Leveln machst du genau diese Arbeit nach.",
    },
    STORAGE_KEY: "game9-humanwork-progress",
    // ── Level 1: CAPTCHA (eine Runde) ──
    captcha: {
        task: "Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist.",
        okText: "✅ Richtig! Du hast alle Zahlen-Bilder gefunden.",
        failText: (missed, wrong) =>
            `❌ Nicht ganz: ${missed} übersehen, ${wrong} fälschlich gewählt. Korrigiere deine Auswahl!`,
        // Eigene Kacheln: z_ = mit Zahl, oz_ = ohne Zahl. Die Reihenfolge
        // wird beim Levelstart zufällig gemischt (siehe Komponente).
        // hasNumber = gehört zur Lösung
        tiles: [
            { id: 1, file: "images/game9/z_01.png", fallback: "🕒", alt: "Bahnhofsuhr mit Ziffernblatt", hasNumber: true },
            { id: 2, file: "images/game9/z_02.png", fallback: "🏷️", alt: "Hausnummer 48 an einer Steinwand", hasNumber: true },
            { id: 3, file: "images/game9/z_03.png", fallback: "🎈", alt: "Luftballon in Form einer 4", hasNumber: true },
            { id: 4, file: "images/game9/z_04.png", fallback: "🏁", alt: "Laufbahn mit Bahnen-Markierung 100", hasNumber: true },
            { id: 5, file: "images/game9/oz_01.png", fallback: "🚲", alt: "Alte Fahrräder an einem Zaun", hasNumber: false },
            { id: 6, file: "images/game9/oz_02.png", fallback: "🍌", alt: "Bananen in einer Schale", hasNumber: false },
            { id: 7, file: "images/game9/oz_03.png", fallback: "🌳", alt: "Großer Baum auf einem Feld", hasNumber: false },
            { id: 8, file: "images/game9/oz_04.png", fallback: "🏃", alt: "Jogger auf einer Brücke", hasNumber: false },
            { id: 9, file: "images/game9/oz_05.png", fallback: "📬", alt: "Briefkasten am Gartenzaun", hasNumber: false },
        ],
    },
    // ── Level 2: Bild ↔ Beschreibung (eigene Illustrationen L2_*) ──
    pairs: [
        {
            id: "coffee",
            file: "images/game9/L2_Kaffee.png",
            fallback: "☕",
            label: "Kaffeetasse",
            text: "Ein guter Start in den Tag.",
            praise: "✅ Passt! Der Klassiker am Morgen.",
        },
        {
            id: "banana",
            file: "images/game9/L2_Banane.png",
            fallback: "🍌",
            label: "Banane",
            text: "Für den schneller Hunger.",
            praise: "✅ Passt! Der schnelle Snack.",
        },
        {
            id: "sunset",
            file: "images/game9/L2_Sonnenuntergang.png",
            fallback: "🌅",
            label: "Sonnenuntergang",
            text: "Stimmungsvolles Licht.",
            praise: "✅ Passt! Stimmung erkannt.",
        },
        {
            id: "bike",
            file: "images/game9/L2_Fahrrad.png",
            fallback: "🚲",
            label: "Fahrrad",
            text: "Ein umweltfreundliches Fortbewegungsmittel.",
            praise: "✅ Passt! Umweltfreundlich unterwegs.",
        },
        {
            id: "pizza",
            file: "images/game9/L2_Pizza.png",
            fallback: "🍕",
            label: "Pizza",
            text: "Ein beliebtes italienisches Gericht.",
            praise: "✅ Passt! Buon appetito.",
        },
    ],
    // ── Level 3: Objekte markieren (Annotation) — Blumentöpfe umranden ──
    scene: {
        task: "Ziehe mit der Maus ein Rechteck um jeden Blumentopf!",
        file: "images/game9/blumentopf.jpg",
        // Bounding-Boxes der Blumentöpfe als Anteil an Breite/Höhe
        // (x/y = linke obere Ecke). Auf das Foto abgestimmt.
        pots: [
            { id: "haengend", x: 0.45, y: 0.19, w: 0.26, h: 0.16 },  // hängender Topf
            { id: "terracotta-oben", x: 0.65, y: 0.27, w: 0.15, h: 0.11 }, // Terrakotta hinter dem hängenden Topf
            { id: "blau-oben", x: 0.8, y: 0.3, w: 0.16, h: 0.08 },   // blauer Topf mit Sukkulente
            { id: "lila", x: 0.17, y: 0.52, w: 0.17, h: 0.1 },       // lila Topf mit Sukkulente
            { id: "gruen", x: 0.35, y: 0.545, w: 0.12, h: 0.06 },    // grüner Topf
            { id: "gelb", x: 0.52, y: 0.53, w: 0.13, h: 0.08 },      // gelber Ziertopf
            { id: "klein-links", x: 0.05, y: 0.79, w: 0.1, h: 0.08 }, // kleiner dunkler Topf
            { id: "dunkelgruen", x: 0.22, y: 0.77, w: 0.16, h: 0.1 }, // dunkelgrüner Topf
            { id: "terracotta-aloe", x: 0.43, y: 0.76, w: 0.2, h: 0.12 }, // Terrakotta-Topf mit Aloe
            { id: "blau-unten", x: 0.75, y: 0.76, w: 0.17, h: 0.11 }, // blauer Topf rechts unten
        ],
        // Rechtecke kleiner als dieser Wert (in ViewBox-px) gelten als
        // Klick/Frickel und werden ignoriert
        minRectSize: 18,
        // Treffer-Kriterium: Das gezogene Rechteck muss mind. diesen Anteil
        // der Topffläche überlappen und darf nicht beliebig groß sein
        hitShare: 0.55,
        sizeShare: 3.5,
        // SVG-ViewBox der Suchszene (Hochformat, passend zum Foto 2:3)
        viewW: 600,
        viewH: 900,
    },
    // Auflösung nach jedem Level
    levels: [
        {
            id: 1,
            rule: "Was dahintersteckt: CAPTCHA-Antworten werden doppelt genutzt — sie prüfen, ob du ein Mensch bist, und labeln gleichzeitig Bilder (Hausnummern, Ampeln, Preise …) als Trainingsdaten. Millionen Menschen leisten diese Arbeit täglich, oft für wenig Geld.",
        },
        {
            id: 2,
            rule: "Was dahintersteckt: Bildbeschreibungen entstehen millionenfach durch menschliche Handarbeit. Clickworker beschreiben Fotos — genau diese Beschreibungen brauchen KI-Modelle, um Bilder zu verstehen und selbst Bildunterschriften zu erzeugen.",
        },
        {
            id: 3,
            rule: "Was dahintersteckt: Objekte markieren (Annotation) ist Handarbeit — Menschen zeichnen Rahmen um jedes einzelne Objekt in jedem Bild. Erst diese mühsame Arbeit macht es KI-Möglich, Objekte selbstständig zu erkennen.",
        },
    ],
    debrief: {
        title: "Aufklärung — unsichtbare Arbeit",
        text: "Alle drei Level haben etwas gemeinsam: Ohne Menschen gäbe es hier nichts zu lösen. CAPTCHA-Klicken, Bildbeschreibungen und Objekt-Markierungen sind reale Arbeiten, mit denen Menschen Trainingsdaten für KI erzeugen — oft unsichtbar im Hintergrund und schlecht bezahlt (man spricht auch von „Ghost Work\"). Die nächste Stufe: Menschen bewerten KI-Antworten mit Daumen hoch/runter, damit Modelle lernen, was Menschen als gute Antwort empfinden (RLHF). KI-Modelle sind also nie „menschenfrei\" — sie stecken voller menschlicher Arbeit, versteckt in den Trainingsdaten.",
    },
}