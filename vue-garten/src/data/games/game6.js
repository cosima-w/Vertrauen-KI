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
        lesson: "Genau so lernt ein Modell: Niemand sagt ihm die Regel vor – es findet sie selbst in den Beispielen. Je deutlicher die Muster in den Trainingsdaten, desto sicherer die Zuordnung."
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
        lesson: "Trainingsdaten enthalten oft mehrere Merkmale gleichzeitig. Das Modell muss selbst entdecken, welches Merkmal hier das trennende ist – und welche Merkmale nur Nebensache sind."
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
        lesson: "Das Merkmal steckt nicht im Dateinamen, sondern nur in den Beispielen selbst. Modelle lernen ausschließlich aus dem, was in ihren Trainingsdaten steht – fehlt ein Muster dort, finden sie es nie."
    }
];

export const game6Data = {
    title: "Finde das Muster",
    rounds: game6Rounds,

    intro: {
        title: "Finde das Muster",
        hint: "Ablauf: 8 Bilder sortieren → Lösung überprüfen → geheime Regel aufgedeckt → nächste Runde. Insgesamt 3 Runden."
    },

    // --------------------------------------------------------
    // Reflexions-Impulse (Screen 5, aufklappbar).
    // --------------------------------------------------------
    impulses: [
        {
            title: "Passt nicht manchmal mehr als eine Regel?",
            text: "Je nach Bildern passen mehrere Sortierungen: Farbe, Motiv, Hintergrund. Du wählst die plausibelste – Modelle machen nichts anderes: Sie nehmen das Muster, das in den Trainingsdaten am häufigsten passt. Passen Daten zufällig gut zu einem falschen Muster, antwortet das Modell sicher und trotzdem falsch (siehe Game 1 und 2)."
        },
        {
            title: "Reichen 8 Beispiele?",
            text: "Dir reichten 8 Bilder – echten Modellen reichen sie nicht: Sprachmodelle lesen Billionen von Wörtern, Bildmodelle sehen Millionen von Bildern. Und sind die Beispiele einseitig, lernt das Modell ein einseitiges Muster. Verzerrungen (Bias, siehe Game 3) entstehen genau hier – in den Trainingsdaten."
        },
        {
            title: "Warum heißen sie Trainingsdaten?",
            text: "Weil das Modell an ihnen trainiert wird: Es übernimmt die Muster, die in den Daten stecken. Was in den Daten fehlt, kann es später nicht anwenden – fehlt eine Sortierregel, findet das Modell sie nie. Deshalb entscheidet die Qualität der Trainingsdaten, was ein Modell kann und was nicht."
        }
    ],
}