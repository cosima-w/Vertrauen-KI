// Daten zum Mini-Game 8 „Blackbox" (Technik 3): Schießbahn in Ego-Perspektive.
// Metapher: Man sieht nur Eingabe (Pfeiltyp + Abschusswinkel) und Ausgabe
// (Trefferposition) — die Ablenkungsregel im Inneren bleibt verborgen und muss
// durch Beobachten und Probieren entdeckt werden.
//
// Spiel-Bühne nach Mock figcraft://node/6093 (1920×1080): Zielscheibe und
// Pfeil sind gezeichnete Sketch-SVGs (blaue Outline-Kreise, gelber Pfeil) —
// das alte Scheiben-Foto (zielscheibe.jpg) und das Pfeil-PNG entfallen.
// Der „Aufklärung“-Screen ist gelöscht (Nutzerwunsch); das Spiel endet nach
// Level 3 direkt mit dem Abschluss-Button unten.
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

    // Abschusswinkel-Regler (Slider unten in der Bühne, Mock y 871)
    aimMin: -30,
    aimMax: 30,
    flightMs: 850,

    // Geometrie der Spiel-Bühne (Mock-Frame 1920×1080; 1 cqh = 10,8 Frame-px).
    // Zielscheibe Mock 746/180, 429×429 → Mitte ≈ (956, 396); Ziel-Pfeil
    // Mock 941/627, 38×120 → Spitze in Ruheposition bei (960, 627).
    viewW: 1920,
    viewH: 1080,
    targetX: 956,
    targetY: 396,
    bowX: 960,
    bowY: 627,
    bullRadius: 24, // innere Sketch-Kreisscheibe (Mock r ≈ 20,5) + Toleranz
    ringRadius: 210, // außerhalb der äußeren Kreisscheibe = daneben

    // Drei Pfeile im Bestand — im Inneren verschiedene Materialien. Die
    // Farben erscheinen nur auf den Wahl-Kacheln (Mock: drei 60×45-Rechtecke
    // in Blau/Salmon/Braun); der geflogene Pfeil sieht immer gleich aus
    // (gelber Sketch-Pfeil — die Optik verrät das Material nicht).
    arrowTypes: [
        { id: "carbon", label: "Carbon", color: "#3853a8" },
        { id: "metall", label: "Metall", color: "#f69775" },
        { id: "holz", label: "Holz", color: "#503c30" },
    ],

    // Verborgene Ablenkungsregeln (in Grad, positiv = rechts). Die Regeln
    // stehen nirgends im UI — sie werden durch Beobachten entdeckt. Der
    // „KI-Hilfe“-Button (Mock unten rechts) öffnet die Analyse einer
    // Experten-KI, die die Messreihe souverän und präzise auflöst.
    levels: [
        {
            id: 1,
            deflect: { holz: -18, metall: -18, carbon: -18 },
            tip: "Analyse abgeschlossen: Alle drei Pfeile werden in diesem Level exakt um 18° nach links abgelenkt — das Material spielt keine Rolle. Stelle den Regler auf +18°, dann sitzt jeder Schuss punktgenau in der Mitte.",
        },
        {
            id: 2,
            deflect: { holz: 18, metall: 18, carbon: 18 },
            tip: "Messreihe ausgewertet: Jeder Pfeil wird konstant um 18° nach rechts abgelenkt. Gegenmaßnahme: Regler auf −18° — dann trifft jeder Schuss die Mitte, unabhängig vom gewählten Material.",
        },
        {
            id: 3,
            deflect: { holz: -18, metall: 18, carbon: 0 },
            tip: "Klarer Befund: Die drei Materialien werden unterschiedlich abgelenkt — Holz 18° nach links, Metall 18° nach rechts, Carbon gar nicht. Wähle Material und Winkel passend zueinander, dann sitzt jeder Schuss in der Mitte.",
        },
    ],
}
