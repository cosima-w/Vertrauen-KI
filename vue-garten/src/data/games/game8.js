// Daten zum Mini-Game 8 „Blackbox" (Technik 3): Schießbahn in Ego-Perspektive.
// Metapher: Man sieht nur Eingabe (Pfeiltyp + Abschusswinkel) und Ausgabe
// (Trefferposition) — die Ablenkungsregel im Inneren bleibt verborgen und muss
// durch Beobachten und Probieren entdeckt werden.
export const game8Data = {
    intro: {
        title: "Die Blackbox-Schießbahn",
        text: "Du zielst auf die Mitte der Zielscheibe — doch auf dem Flug wird jeder Pfeil durch eine verborgene Regel abgelenkt. Du siehst nur zwei Dinge: was du hineingibst (Pfeiltyp + Abschusswinkel) und was herauskommt (die Trefferposition). Genau das ist eine Blackbox. Finde in 3 Leveln heraus, wie die verborgene Regel arbeitet — und triff am Ende die Mitte!",
        hint: "Tipp: Probiere systematisch — beobachte, wohin der Pfeil weicht, und gegensteuere mit dem Winkelregler.",
        howto: [
            "🎯 Ziel: Treffe die Mitte der Zielscheibe",
            "🏹 Drei Pfeiltypen: Holz, Metall, Carbon",
            "📐 Winkelregler: Abschusswinkel von −30° bis +30°",
            "🧪 Beobachte: Wo landet der Pfeil — und warum wohl?",
        ],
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
            rule: "Level 1 — feste Regel: Jeder Pfeil wurde auf dem Flug um 18° nach links abgelenkt. Gegensteuern (18° nach rechts zielen) hat die Mitte getroffen.",
        },
        {
            id: 2,
            deflect: { holz: 18, metall: 18, carbon: 18 },
            rule: "Level 2 — feste Regel: Jeder Pfeil wurde um 18° nach rechts abgelenkt. Diesmal half nur, nach links zu zielen.",
        },
        {
            id: 3,
            deflect: { holz: -18, metall: 18, carbon: 0 },
            rule: "Level 3 — pfeilabhängige Regel: Die Ablenkung hing am Pfeiltyp — Holz flog nach links, Metall nach rechts und Carbon geradeaus.",
        },
    ],
    debrief: {
        title: "Aufklärung — die Blackbox",
        text: "Zu keinem Zeitpunkt konntest du in die Ablenkung hineinsehen: Es gab nur die Eingabe (Pfeiltyp + Winkel) und die Ausgabe (Trefferposition). Genau so untersuchen Forscher KI-Modelle: Sie geben Testeingaben hinein und beobachten, was herauskommt — und schließen daraus, was im Inneren passiert. Bei großen Modellen ist die verborgene Regel so komplex, dass sie sich nie vollständig aufschlüsseln lässt. Was hineingeht und was herauskommt ist klar — das „Warum\" bleibt im Inneren der Blackbox.",
        rulesHeading: "Die verborgenen Regeln im Rückblick:",
    },
    STORAGE_KEY: "game8-blackbox-progress",
}
