// Daten zum Mini-Game 9 „Menschliche Arbeit" (Technik 4): Drei Level, die
// reale menschliche Arbeit hinter KI-Trainingsdaten nachspielen — CAPTCHA-
// Klicken, Bildbeschreibungen zuordnen und Objekte markieren (Annotation).
// Alle Bild-Slots sind eigene Dateien unter images/game9/…; fehlt eine Datei,
// zeigt das Spiel automatisch den Emoji-Fallback (Probe wie in Game 7).
export const game9Data = {
    title: "Unsichtbare Arbeit",

    // Startscreen-Aufgabenbox (Text nach Nutzerkorrektur, 28.11.2026 —
    // der Figma-Frame enthielt den falschen Aufgaben-Text);
    // Label-Baustein wie in Game 1–8 („Probiere es selbst aus!“).
    task: {
        label: "Probiere es selbst aus!",
        text: "Hinter KI steckt unsichtbare menschliche Arbeit. In 3 Leveln machst du diese Arbeit nach, auf der KI basiert.",
    },

    intro: {
        title: "Menschliche Arbeit",
        text: "Hinter KI steckt unsichtbare menschliche Arbeit. In drei Leveln machst du genau diese Arbeit nach. Ohne sie könnte KI nicht lernen.",
    },
    // ── Level 1: CAPTCHA (eine Runde) ──
    captcha: {
        task: "Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist",
        okText: "Super! Du hast Level 1 geschafft.",
        failText: (missed, wrong) =>
            `Nicht ganz: ${missed} übersehen, ${wrong} fälschlich gewählt. Korrigiere deine Auswahl!`,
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
    // Aufgabe/Toasts nach Mock figcraft://node/5959 („Absenden“ unten,
    // roter Toast „4 der Bilder falsch zugeordnet.“); der Hinweis erklärt
    // nur die Tausch-Steuerung (kein Erklärungstext — Nutzerwunsch)
    matching: {
        task: "Ordne jedes Bild der passende Beschreibung zu",
        hint: "Klicke zwei Karten derselben Reihe nacheinander an oder ziehe eine Karte auf die andere, um sie zu tauschen.",
        okText: "Super! Du hast Level 2 geschafft.",
        failText: (wrong) => `${wrong} der Bilder falsch zugeordnet.`,
    },
    pairs: [
        {
            id: "coffee",
            file: "images/game9/L2_Kaffee.png",
            fallback: "☕",
            label: "Kaffeetasse",
            text: "Ein guter Start in den Tag",
        },
        {
            id: "banana",
            file: "images/game9/L2_Banane.png",
            fallback: "🍌",
            label: "Banane",
            text: "Für den Hunger zwischendurch",
        },
        {
            id: "sunset",
            file: "images/game9/L2_Sonnenuntergang.png",
            fallback: "🌅",
            label: "Sonnenuntergang",
            text: "Stimmungs\u00ADvolles Licht",
        },
        {
            id: "bike",
            file: "images/game9/L2_Fahrrad.png",
            fallback: "🚲",
            label: "Fahrrad",
            text: "Ein umwelt\u00ADfreundliches Fortbewegungs\u00ADmittel",
        },
        {
            id: "pizza",
            file: "images/game9/L2_Pizza.png",
            fallback: "🍕",
            label: "Pizza",
            text: "Ein beliebtes italienisches Gericht",
        },
    ],
    // ── Level 3: Objekte markieren (Annotation) — Blumentöpfe umranden ──
    // Foto: Nutzer-Zuschnitt (nur die zwei unteren Regalböden, 7 Töpfe —
    // die Kanne mit Sukkulente zählt bewusst NICHT als Blumentopf),
    // Mock figcraft://node/5991: 823×645,67 an x 538,5 / y 177, r 20
    scene: {
        task: "Ziehe mit der Maus ein Rechteck um jeden Blumentopf!",
        file: "images/game9/blumentopf.jpg",
        // Bounding-Boxes der 7 Blumentöpfe als Anteil an Breite/Höhe
        // (x/y = linke obere Ecke) — auf den Zuschnitt kalibriert; die
        // Kästen fassen Topf + wenig Kopfraum, damit sowohl „nur Topf“
        // als auch „Topf mit Pflanze“ als Treffer zählt
        pots: [
            { id: "lila", x: 0.176, y: 0.255, w: 0.176, h: 0.143 },        // lila Topf mit Sukkulente (obere Ablage)
            { id: "kaktus", x: 0.374, y: 0.193, w: 0.128, h: 0.201 },      // grüner Topf mit Kaktus
            { id: "hellgruen", x: 0.525, y: 0.178, w: 0.167, h: 0.221 },   // hellgrüner Topf mit Sukkulenten
            { id: "klein-links", x: 0.033, y: 0.727, w: 0.131, h: 0.178 }, // kleiner dunkler Topf links unten
            { id: "dunkelgruen", x: 0.234, y: 0.588, w: 0.194, h: 0.333 }, // dunkelgrüner Geranien-Topf
            { id: "terracotta", x: 0.447, y: 0.619, w: 0.249, h: 0.344 },  // Terrakotta-Topf mit Aloe
            { id: "blau-rechts", x: 0.778, y: 0.611, w: 0.179, h: 0.321 }, // blauer Topf rechts unten
        ],
        // Rechtecke kleiner als dieser Wert (in ViewBox-px) gelten als
        // Klick/Frickel und werden ignoriert
        minRectSize: 18,
        // Treffer-Kriterium: Das gezogene Rechteck muss mind. diesen Anteil
        // der Topffläche überlappen und darf nicht beliebig groß sein
        hitShare: 0.55,
        sizeShare: 3.5,
        // SVG-ViewBox passend zum Foto (Querformat 823×646)
        viewW: 823,
        viewH: 646,
        // Erfolg nach Mock 5991 („Alle 7 Blumentöpfe umrandet!“);
        // „Abschließen“ zu früh → roter Toast mit der fehlenden Anzahl
        okText: "Alle 7 Blumentöpfe umrandet!",
        failText: (missing) =>
            `Noch nicht ganz: ${missing} ${missing === 1 ? "Blumentopf fehlt" : "Blumentöpfe fehlen"} noch.`,
    },
    // Drei Level — ohne Erklärungstexte (Nutzerwunsch: nur Toast + Button)
    levels: [
        { id: 1 },
        { id: 2 },
        { id: 3 },
    ],
}