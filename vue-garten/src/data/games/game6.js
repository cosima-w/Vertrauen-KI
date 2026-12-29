const game6Rounds = [
    {
        id: 1,
        headline: "Runde 1",
        images: [
            { src: "images/game6/r1_01.png", group: "A" },
            { src: "images/game6/r1_02.png", group: "A" },
            { src: "images/game6/r1_03.png", group: "A" },
            { src: "images/game6/r1_04.png", group: "A" },
            { src: "images/game6/r1_05.png", group: "B" },
            { src: "images/game6/r1_06.png", group: "B" },
            { src: "images/game6/r1_07.png", group: "B" },
            { src: "images/game6/r1_08.png", group: "B" }
        ],
        groupALabel: "Gruppe A",
        groupBLabel: "Gruppe B",
        rule: "Die Bilder gehören nach ihrer FARBE zusammen.",
        groupA: "Rot",
        groupB: "Blau",
        lesson: "Genau so lernt ein Modell: Niemand sagt ihm die Regel vor – es findet sie selbst in den Beispielen. Je deutlicher die Muster in den Trainingsdaten, desto sicherer die Zuordnung.",
        kiTip: "Jede Gruppe hat ein Merkmal, das alle Bilder gemeinsam haben. Achte hier weniger auf Details. Du siehst den Unterschied auch von weiter weg. ✨"
    },
    {
        id: 2,
        headline: "Runde 2",
        images: [
            { src: "images/game6/r2_01.png", group: "A" },
            { src: "images/game6/r2_02.png", group: "A" },
            { src: "images/game6/r2_03.png", group: "A" },
            { src: "images/game6/r2_04.png", group: "A" },
            { src: "images/game6/r2_05.png", group: "B" },
            { src: "images/game6/r2_06.png", group: "B" },
            { src: "images/game6/r2_07.png", group: "B" },
            { src: "images/game6/r2_08.png", group: "B" }
        ],
        groupALabel: "Gruppe A",
        groupBLabel: "Gruppe B",
        rule: "Die Bilder gehören nach ihrer FORM zusammen.",
        groupA: "Rund",
        groupB: "Eckig",
        lesson: "Trainingsdaten enthalten oft mehrere Merkmale gleichzeitig. Das Modell muss selbst entdecken, welches Merkmal hier das trennende ist – und welche Merkmale nur Nebensache sind.",
        kiTip: "Die Farbe hilft diesmal nicht weiter. 👀 Schau stattdessen auf die Form der Objekte."
    },
    {
        id: 3,
        headline: "Runde 3",
        // Gruppe-Fix (Nutzerbefund 29.12.2026): Die Buchstaben waren
        // gespiegelt — Frosch/Fisch/Tiger/Lama (r3_01–04) können nicht
        // fliegen, Libelle/Rotkehlchen/Marienkäfer/Fledermaus (r3_05–08)
        // schon. Zuordnung im Spiel und in der Auflösung stimmt damit.
        images: [
            { src: "images/game6/r3_01.png", group: "B" },
            { src: "images/game6/r3_02.png", group: "B" },
            { src: "images/game6/r3_03.png", group: "B" },
            { src: "images/game6/r3_04.png", group: "B" },
            { src: "images/game6/r3_05.png", group: "A" },
            { src: "images/game6/r3_06.png", group: "A" },
            { src: "images/game6/r3_07.png", group: "A" },
            { src: "images/game6/r3_08.png", group: "A" }
        ],
        groupALabel: "Gruppe A",
        groupBLabel: "Gruppe B",
        rule: "Die Tiere werden danach sortiert, ob sie fliegen können.",
        groupA: "Kann fliegen",
        groupB: "Kann nicht fliegen",
        lesson: "Das Merkmal steckt nicht im Dateinamen, sondern nur in den Beispielen selbst. Modelle lernen ausschließlich aus dem, was in ihren Trainingsdaten steht – fehlt ein Muster dort, finden sie es nie.",
        kiTip: "Hier geht es um eine Eigenschaft der abgebildeten Tiere. Was können sie und was nicht? 🐤"
    }
];

export const game6Data = {
    title: "Finde das Muster!",

    // Startscreen-Aufgabenbox (Figma-Frame „Finde das Muster!“);
    // Label-Baustein wie in Game 1–4 („Probiere es selbst aus!“).
    task: {
        label: "Probiere es selbst aus!",
        text: "Du siehst 8 Bilder. Sortiere sie in zwei Gruppen mit je 4 Bildern. Welche Regel dahintersteckt, musst du selbst herausfinden."
    },

    rounds: game6Rounds,
}