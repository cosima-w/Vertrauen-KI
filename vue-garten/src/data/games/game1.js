export const game1Data = {
    // Startscreen-Titel (Figma 31:87)
    title: "Das nächste Wort, bitte!",

    // Startscreen-Aufgabenbox (Figma 31:89, „Zielsatz“) – zwei Absätze
    // (Figma 31:90), Umbruch per \n + white-space: pre-line
    task: {
        label: "Probiere es selbst aus!",
        text: "Du bist ein KI-Modell: Du sollst einen vorgegebenen Satz nachbauen.\nAllerdings siehst du nicht die Wörter selbst, sondern nur deren Wahrscheinlichkeiten. Triffst du den Zielsatz?",
    },

    rounds: [

        // ----------------------------------------------------
        // Runde 1 – Koffer (typische Wortkombinationen)
        // Jeder Schritt = ein Token = ein Wort.
        // ----------------------------------------------------
        {
            icon: "🧳",
            target: "Sie packte ihre wenigen Habseligkeiten in einen abgenutzten Koffer.",
            seed: "Sie",
            takeaway: "Meist führt der wahrscheinlichste Pfad zum Zielsatz – aber nicht immer: Auch ein seltenes Wort wie ‚Habseligkeiten' kann das richtige Token sein. Wahrscheinlichkeit ist eine Verteilung, keine Garantie.",
            steps: [
                {
                    options: [
                        { word: "packte", p: 60, target: true },
                        { word: "nahm", p: 22 },
                        { word: "trug", p: 12 },
                        { word: "schüttete", p: 6 }
                    ]
                },
                {
                    options: [
                        { word: "ihre", p: 54, target: true },
                        { word: "seine", p: 20 },
                        { word: "die", p: 16 },
                        { word: "keine", p: 10 }
                    ]
                },
                {
                    options: [
                        { word: "wenigen", p: 46, target: true },
                        { word: "ganzen", p: 24 },
                        { word: "einigen", p: 18 },
                        { word: "letzten", p: 12 }
                    ]
                },
                {
                    // Seltens-Wort: Das häufigere ‚Sachen' hat die höhere
                    // Wahrscheinlichkeit – das Zielsatz-Wort ist seltener.
                    options: [
                        { word: "Sachen", p: 48 },
                        { word: "Habseligkeiten", p: 27, target: true },
                        { word: "Besitztümer", p: 16 },
                        { word: "Errungenschaften", p: 9 }
                    ]
                },
                {
                    options: [
                        { word: "in", p: 70, target: true },
                        { word: "auf", p: 16 },
                        { word: "unter", p: 9 },
                        { word: "an", p: 5 }
                    ]
                },
                {
                    options: [
                        { word: "einen", p: 56, target: true },
                        { word: "einem", p: 20 },
                        { word: "der", p: 14 },
                        { word: "ein", p: 10 }
                    ]
                },
                {
                    options: [
                        { word: "abgenutzten", p: 45, target: true },
                        { word: "alten", p: 25 },
                        { word: "neuen", p: 20 },
                        { word: "schmutzigen", p: 10 }
                    ]
                },
                {
                    options: [
                        { word: "Koffer.", p: 64, target: true },
                        { word: "Rucksack.", p: 18 },
                        { word: "Karton.", p: 12 },
                        { word: "Wäschekorb.", p: 6 }
                    ]
                }
            ]
        },

        // ----------------------------------------------------
        // Runde 2 – Spinnentier (flachere Verteilung)
        // ----------------------------------------------------
        {
            icon: "🕷️",
            target: "Unter dem Blumentopf versteckte sich ein kleines Spinnentier.",
            seed: "Unter",
            takeaway: "Hier war das wahrscheinlichere Wort nicht immer das richtige: Auch seltene Tokens landen im Text. Je flacher die Verteilung, desto stärker entscheidet das Sampling – und mit ihm der Zufall.",
            steps: [
                {
                    options: [
                        { word: "dem", p: 58, target: true },
                        { word: "einem", p: 22 },
                        { word: "der", p: 13 },
                        { word: "allen", p: 7 }
                    ]
                },
                {
                    options: [
                        { word: "Blumentopf", p: 56, target: true },
                        { word: "Bett", p: 22 },
                        { word: "Teppich", p: 14 },
                        { word: "Baum", p: 8 }
                    ]
                },
                {
                    options: [
                        { word: "versteckte", p: 48, target: true },
                        { word: "verbarg", p: 24 },
                        { word: "verkroch", p: 16 },
                        { word: "fand", p: 12 }
                    ]
                },
                {
                    options: [
                        { word: "sich", p: 76, target: true },
                        { word: "ihn", p: 9 },
                        { word: "ihr", p: 8 },
                        { word: "ihnen", p: 7 }
                    ]
                },
                {
                    options: [
                        { word: "ein", p: 54, target: true },
                        { word: "kein", p: 20 },
                        { word: "eine", p: 14 },
                        { word: "einen", p: 12 }
                    ]
                },
                {
                    options: [
                        { word: "kleines", p: 46, target: true },
                        { word: "winziges", p: 24 },
                        { word: "schwarzes", p: 19 },
                        { word: "buntes", p: 11 }
                    ]
                },
                {
                    // Seltens-Wort: ‚Insekt.' ist deutlich wahrscheinlicher –
                    // das Zielsatz-Wort ist das fachlichere, seltenere Wort.
                    options: [
                        { word: "Insekt.", p: 52 },
                        { word: "Käfer.", p: 24 },
                        { word: "Spinnentier.", p: 16, target: true },
                        { word: "Wunder.", p: 8 }
                    ]
                }
            ]
        },

        // ----------------------------------------------------
        // Runde 3 – Streuobstwiesen (seltene Tokens im Kontext)
        // ----------------------------------------------------
        {
            icon: "🌸",
            target: "Die Region ist für ihre Streuobstwiesen besonders bekannt.",
            seed: "Die",
            takeaway: "Seltene Wörter haben niedrigere Wahrscheinlichkeit – trotzdem landen sie im Text: Das Sampling darf auch unwahrscheinliche Tokens wählen. Wahrscheinlichkeit ist kein Urteil über Richtigkeit.",
            steps: [
                {
                    options: [
                        { word: "Region", p: 52, target: true },
                        { word: "Stadt", p: 23 },
                        { word: "Gegend", p: 16 },
                        { word: "Wiese", p: 9 }
                    ]
                },
                {
                    options: [
                        { word: "ist", p: 56, target: true },
                        { word: "war", p: 22 },
                        { word: "bleibt", p: 13 },
                        { word: "wird", p: 9 }
                    ]
                },
                {
                    options: [
                        { word: "für", p: 68, target: true },
                        { word: "wegen", p: 16 },
                        { word: "durch", p: 9 },
                        { word: "über", p: 7 }
                    ]
                },
                {
                    options: [
                        { word: "ihre", p: 62, target: true },
                        { word: "seine", p: 16 },
                        { word: "unsere", p: 13 },
                        { word: "eine", p: 9 }
                    ]
                },
                {
                    // Seltens-Wort: ‚Weinberge' ist häufiger – das Zielsatz-
                    // Wort ‚Streuobstwiesen' ist seltener und doch im Satz.
                    options: [
                        { word: "Weinberge", p: 46 },
                        { word: "Streuobstwiesen", p: 28, target: true },
                        { word: "Wälder", p: 17 },
                        { word: "Festspiele", p: 9 }
                    ]
                },
                {
                    options: [
                        { word: "besonders", p: 50, target: true },
                        { word: "überall", p: 22 },
                        { word: "sehr", p: 17 },
                        { word: "dort", p: 11 }
                    ]
                },
                {
                    options: [
                        { word: "bekannt.", p: 58, target: true },
                        { word: "berühmt.", p: 22 },
                        { word: "beliebt.", p: 12 },
                        { word: "verrufen.", p: 8 }
                    ]
                }
            ]
        }

    ],  // Ende rounds
}
