export const game7Data = {
    title: "Der Schaf-Detektor",

    // Startscreen-Aufgabenbox (Figma-Frame „Der Schaf-Detektor“);
    // Label-Baustein wie in Game 1–6 („Probiere es selbst aus!“).
    task: {
        label: "Probiere es selbst aus!",
        text: "Du siehst gleich 3 Bilder. Auf allen Bildern soll die KI Schaf erkannt melden. Du kannst dafür den Hintergrund und das Tier ändern. Bitte beachte: Die Bilder müssen alle verschieden aussehen."
    },

    intro: {
        title: "Der Schaf-Detektor"
    },

    // KI-Tipp („KI-Hilfe“, Mock: Outline-Button unten rechts): bewusst
    // UNGLAUBWÜRDIG (Nutzerwunsch 12/2026) — die Bubble sieht schief/
    // fehlerhaft aus (siehe .g7-tip-pop in Game7SheepDetector.vue) und der
    // Text widerspricht sich. Man soll unsicher sein, ob man ihr glauben
    // kann — passend zum Training-Thema: KI-Antworten prüfen!
    // Aufteilung (Nutzerwunsch 27.12.2026): Der Schlusssatz „Eher sicher.“
    // läuft als Überlauf-Fragment über den gestrichelten Rand der Bubble
    // hinaus — die Box wirkt, als wäre sie zu klein für den eigenen Text
    // (Renderfehler-Look, siehe .g7-tip-overflow in Game7SheepDetector.vue).
    // Beide Teile stehen im selben Absatz → Screenreader lesen den
    // vollständigen Satz.
    kiTip: "Die Wiese… da war doch was. Mit der Wiese erkennt die KI garantiert ein Schaf. Oder war es umgekehrt — dass sie dann gar nicht mehr anspringt? Egal, probier es einfach aus. Ich bin mir ziemlich sicher.",
    kiTipOverflow: "Eher sicher.",

    // --------------------------------------------------------
    // DATEN. Tiere + Hintergründe mit Bilddateien aus dem
    // Ordner images/game7/ (Konvention: README_Game7.txt) und
    // Emoji-Fallback, falls eine Datei fehlt. isSheep markiert
    // das Erkennungsziel – die simulierte KI ignoriert es
    // aber und schaut nur auf den Hintergrund.
    // --------------------------------------------------------
    animals: [
        { id: "schaf", label: "Schaf", file: "images/game7/schaf.png", emoji: "🐑", isSheep: true },
        { id: "pferd", label: "Pferd", file: "images/game7/pferd.png", emoji: "🐴", isSheep: false },
        { id: "kein", label: "Kein Tier", file: "images/game7/kein-tier.png", emoji: "🚫", isSheep: false }
    ],

    backgrounds: [
        { id: "wiese", label: "Wiese", file: "images/game7/wiese.png", emoji: "🌿", fallback: "linear-gradient(180deg,#a8d878 0%,#6fae4b 100%)" },
        { id: "stall", label: "Stall", file: "images/game7/stall.png", emoji: "🏚️", fallback: "linear-gradient(180deg,#c9a06a 0%,#8a5f37 100%)" },
        { id: "schnee", label: "Schnee", file: "images/game7/schnee.png", emoji: "❄️", fallback: "linear-gradient(180deg,#f2f7fc 0%,#c3d4e6 100%)" }
    ],

    // --------------------------------------------------------
    // ZIEL-KOMBINATIONEN. Gelöst ist das Spiel erst, wenn die
    // drei Bilder genau diese drei Kombinationen zeigen – in
    // beliebiger Reihenfolge, aber ohne Doppelte (3× dasselbe
    // Bild zählt nicht). So wird sichtbar: Auf Wiese meldet
    // die KI „Schaf erkannt“ – egal was (oder wer) drauf ist.
    // --------------------------------------------------------
    TARGET_COMBOS: [
        { animal: "schaf", background: "wiese" },
        { animal: "pferd", background: "wiese" },
        { animal: "kein", background: "wiese" }
    ],

    // Startaufstellung (Mock 6238): Bild 1 = Schaf auf Wiese (löst sofort
    // eine „Schaf erkannt“-Meldung aus), Bild 2 = Pferd auf Schnee,
    // Bild 3 = kein Tier im Stall — nur Bild 1 ist zuerst ein Zielbild.
    panels: [
        { animal: "schaf", background: "wiese" },
        { animal: "pferd", background: "schnee" },
        { animal: "kein", background: "stall" }
    ],

    bgLoaded: {},
    bgFailed: {},
    wasSolved: false,
}