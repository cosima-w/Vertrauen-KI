// Daten zum Mini-Game 8 „Blackbox" (Technik 3): Schießbahn in Ego-Perspektive.
// Metapher: Man sieht nur Eingabe (Pfeiltyp + Abschusswinkel) und Ausgabe
// (Trefferposition) — die Ablenkungsregel im Inneren bleibt verborgen und muss
// durch Beobachten und Probieren entdeckt werden.
export const game8Data = {
    title: "Der Schießstand",

    // Startscreen-Aufgabenbox (Figma-Frame „Der Schießstand“);
    // Label-Baustein wie in Game 1–7 („Probiere es selbst aus!“).
    task: {
        label: "Probiere es selbst aus!",
        text: "Treffe die Mitte der Zielscheibe. Du kannst verschiedene Parameter verändern, du weißt aber nicht, was die Parameter sind.",
    },

    intro: {
        title: "Der Schießstand",
        text: "Treffe die Mitte der Zielscheibe. Du kannst verschiedene Parameter verändern, du weißt aber nicht, was die Parameter sind.",
    },
    // Abschusswinkel-Regler
    aimMin: -30,
    aimMax: 30,
    // Geometrie der Schießbahn (SVG-ViewBox 850 × 470)
    viewW: 850,
    viewH: 470,
    targetX: 425,
    targetY: 185,
    bowX: 425,
    bowY: 440,
    bullRadius: 22,
    ringRadius: 95,
    flightMs: 850,
    // Zielscheibe als eigenes Foto: Das komplette Bild (Scheibe auf Pfosten,
    // mit Hintergrund) wird gezeigt und so skaliert/positioniert, dass die
    // Scheibenmitte auf (targetX, targetY) fällt und ihr Radius ringRadius
    // entspricht — so bleibt die Treffergeometrie mit dem Foto deckungsgleich.
    scene: {
        file: "images/game8/zielscheibe.jpg",
        imgW: 900,
        imgH: 600,
        // Scheibe im Foto: Mitte + Radius als Anteil an Breite/Höhe
        // (ausgemessen: Scheibe ≈ x 250–665, y 55–520)
        boardCx: 0.508,
        boardCy: 0.479,
        boardR: 0.2306,
    },
    // Der eine sichtbare Pfeil (handgezeichnete Illustration, Spitze oben):
    // fliegend, steckend und als Ziel-Anzeige am Bogen — im Flug sehen alle
    // Pfeile gleich aus.
    arrow: {
        file: "images/game8/Pfeil.png",
        length: 62, // Länge auf der 850×470-Bühne (Einheiten)
        aspect: 179 / 520, // Breite/Länge der PNG-Grafik
    },
    // Drei Pfeile im Bestand — im Inneren verschiedene Materialien. Die
    // Farben erscheinen nur auf den Wahl-Buttons; der geflogene Pfeil
    // sieht immer gleich aus (die Optik im Flug verrät das Material nicht).
    arrowTypes: [
        { id: "holz", label: "Holz", color: "#a9743f" },
        { id: "metall", label: "Metall", color: "#8a94a6" },
        { id: "carbon", label: "Carbon", color: "#0b27c6" },
    ],
    // Verborgene Ablenkungsregeln (in Grad, positiv = rechts).
    // Die Regeln stehen nirgends im UI — sie werden durch Beobachten entdeckt.
    levels: [
        {
            id: 1,
            deflect: { holz: -18, metall: -18, carbon: -18 },
            rule: "Level 1: Jeder Pfeil wurde auf dem Flug um 18° nach links abgelenkt.",
        },
        {
            id: 2,
            deflect: { holz: 18, metall: 18, carbon: 18 },
            rule: "Level 2: Jeder Pfeil wurde um 18° nach rechts abgelenkt.",
        },
        {
            id: 3,
            deflect: { holz: -18, metall: 18, carbon: 0 },
            rule: "Level 3: Die drei Pfeile haben unterschiedliche Materialien: Holz flog nach links, Metall nach rechts und Carbon geradeaus.",
        },
    ],
    debrief: {
        title: "Aufklärung — die Blackbox",
        text: "Zu keinem Zeitpunkt konntest du in die Ablenkung hineinsehen: Es gab nur die Eingabe (2 Parameter) und die Ausgabe (Trefferposition). Bei KI weiß man auch nicht genau, was im Inneren passiert. Bei großen Modellen ist die verborgene Regel so komplex, dass sie sich nicht vollständig aufschlüsseln lässt. Was hineingeht und was herauskommt ist klar, aber das „Warum\" bleibt im Inneren der Blackbox.",
        rulesHeading: "Die Regeln im Game",
    },
}
