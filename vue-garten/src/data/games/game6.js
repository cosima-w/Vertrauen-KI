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
        kiTip: "Jede Gruppe hat ein Merkmal, das alle ihre Bilder teilen – und das in der anderen Gruppe fehlt. Achte diesmal auf die Farbe."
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
        kiTip: "Die Farbe hilft diesmal nicht weiter. Schau stattdessen auf die Form der Objekte: rund oder eckig?"
    },
    {
        id: 3,
        headline: "Runde 3",
        images: [
            { src: "images/game6/r3_01.png", group: "A" },
            { src: "images/game6/r3_02.png", group: "A" },
            { src: "images/game6/r3_03.png", group: "A" },
            { src: "images/game6/r3_04.png", group: "A" },
            { src: "images/game6/r3_05.png", group: "B" },
            { src: "images/game6/r3_06.png", group: "B" },
            { src: "images/game6/r3_07.png", group: "B" },
            { src: "images/game6/r3_08.png", group: "B" }
        ],
        groupALabel: "Gruppe A",
        groupBLabel: "Gruppe B",
        rule: "Die Tiere werden danach sortiert, ob sie fliegen können.",
        groupA: "Kann fliegen",
        groupB: "Kann nicht fliegen",
        lesson: "Das Merkmal steckt nicht im Dateinamen, sondern nur in den Beispielen selbst. Modelle lernen ausschließlich aus dem, was in ihren Trainingsdaten steht – fehlt ein Muster dort, finden sie es nie.",
        kiTip: "Diesmal geht es um eine Eigenschaft der abgebildeten Tiere: Was können sie – und was nicht?"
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

    // --------------------------------------------------------
    // Reflexions-Impulse (Screen 5, aufklappbar).
    // --------------------------------------------------------
    impulses: [
        {
            title: "Passt nicht manchmal mehr als eine Regel?",
            text: "Je nach Bildern passen mehrere Sortierungen: Farbe, Motiv, Hintergrund. Du wählst die plausibelste – Modelle machen nichts anderes: Sie nehmen das Muster, das in den Trainingsdaten am häufigsten passt. Passen Daten zufällig gut zu einem falschen Muster, antwortet das Modell sicher und trotzdem falsch (siehe Game 1 und 2)."
        }
    ],
}