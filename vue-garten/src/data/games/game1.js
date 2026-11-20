export const game1Data = {
    title: "Token für Token",

    intro: {
        title: "Bastel den Zielsatz Token für Token nach",
        text: `
            Eine KI schreibt Texte, indem sie Token für Token die jeweils
            wahrscheinlichste Fortsetzung wählt. Heute bist du das Modell:
            Dein Auftrag ist ein vorgegebener Satz – bastle ihn Wort für Wort
            nach. Du siehst nur die Wahrscheinlichkeiten der Optionen, nicht
            die Wörter. Wie genau triffst du den Zielsatz?
        `
    },

    rounds: [

        // ----------------------------------------------------
        // Runde 1 – Koffer (typische Wortkombinationen)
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
                    ],
                    learn: "Nach ‚Sie' folgen in Trainingsdaten häufig Handlungsverben. ‚Packte' ist die wahrscheinlichste Fortsetzung – und zufällig auch die des Zielsatzes."
                },
                {
                    options: [
                        { word: "ihre wenigen", p: 49, target: true },
                        { word: "ihre gesamten", p: 24 },
                        { word: "ihre wertvollen", p: 17 },
                        { word: "ihre verschlissenen", p: 10 }
                    ],
                    learn: "Modelle planen nicht voraus: Nach ‚packte' ist ‚ihre' wahrscheinlich, danach schränkt ‚wenigen' die Menge ein. Jeder Schritt baut allein auf dem bisherigen Text auf."
                },
                {
                    options: [
                        { word: "Sachen", p: 48 },
                        { word: "Habseligkeiten", p: 27, target: true },
                        { word: "Besitztümer", p: 16 },
                        { word: "Errungenschaften", p: 9 }
                    ],
                    learn: "Achtung: ‚Habseligkeiten' ist kein Alltagswort! In Trainingsdaten steht ‚Sachen' viel häufiger – deshalb hat es die höhere Wahrscheinlichkeit. Der Zielsatz nutzt trotzdem das seltenere Wort: Auch wahrscheinlichkeitsärmere Tokens werden beim Sampling gewählt."
                },
                {
                    options: [
                        { word: "in einen abgenutzten", p: 45, target: true },
                        { word: "in einen alten", p: 25 },
                        { word: "in einen neuen", p: 20 },
                        { word: "unter einen schmutzigen", p: 10 }
                    ],
                    learn: "Nach ‚Habseligkeiten' ist ‚in' überwältigend wahrscheinlich. ‚Abgenutzt' klingt plausibel, weil Koffer in Texten gern so beschrieben werden."
                },
                {
                    options: [
                        { word: "Koffer.", p: 64, target: true },
                        { word: "Rucksack.", p: 18 },
                        { word: "Karton.", p: 12 },
                        { word: "Wäschekorb.", p: 6 }
                    ],
                    learn: "Das Satzende ist fast sicher: Der Punkt schließt den Satz. Das Modell hatte kein Ziel im Kopf – die Wahrscheinlichkeiten ergeben das Ziel erst."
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
                    ],
                    learn: "Nach ‚Unter' verlangt die Grammatik den Dativ: ‚dem' gewinnt mit großem Abstand. Die anderen Optionen klingen schief – die Verteilung weiß, warum."
                },
                {
                    options: [
                        { word: "Blumentopf", p: 56, target: true },
                        { word: "Bett", p: 22 },
                        { word: "Teppich", p: 14 },
                        { word: "Baum", p: 8 }
                    ],
                    learn: "‚Blumentopf' ist nach ‚Unter dem' sehr wahrscheinlich – Gartenszenen stehen oft in Trainingsdaten und schieben es nach vorn."
                },
                {
                    options: [
                        { word: "versteckte sich", p: 49, target: true },
                        { word: "fand sich", p: 23 },
                        { word: "stand", p: 17 },
                        { word: "wohnte", p: 11 }
                    ],
                    learn: "Jetzt wird es knapp: ‚Versteckte sich' liegt nur vor ‚fand sich'. Beide passen zum Kontext – kleine Wahrscheinlichkeitsunterschiede entscheiden über den Satz."
                },
                {
                    options: [
                        { word: "ein kleines", p: 46, target: true },
                        { word: "ein winziges", p: 24 },
                        { word: "ein schwarzes", p: 19 },
                        { word: "kein", p: 11 }
                    ],
                    learn: "‚Winziges' und ‚schwarzes' sind nah dran – aber ‚kleines' steht in genau dieser Wendung am häufigsten. Häufigkeit schlägt Präzision."
                },
                {
                    options: [
                        { word: "Insekt.", p: 52 },
                        { word: "Käfer.", p: 24 },
                        { word: "Spinnentier.", p: 16, target: true },
                        { word: "Wunder.", p: 8 }
                    ],
                    learn: "Noch so ein Fall: ‚Insekt.' klingt allgemeiner und ist deutlich wahrscheinlicher. Der Zielsatz wählt das fachlichere ‚Spinnentier' – auch Tokens mit kleiner Wahrscheinlichkeit landen im Text, wenn das Sampling sie zieht."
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
                    ],
                    learn: "Nach ‚Die' könnten viele Substantive folgen. ‚Region' ist im Kontext von Landschaft und Natur die wahrscheinlichste Fortsetzung."
                },
                {
                    options: [
                        { word: "ist für ihre", p: 47, target: true },
                        { word: "war für ihre", p: 24 },
                        { word: "bleibt für ihre", p: 18 },
                        { word: "wird für ihre", p: 11 }
                    ],
                    learn: "Die Wendung ‚ist für ihre … bekannt' ist ein typisches Muster aus Beschreibungstexten – das Modell setzt es als ganze Phrase ein."
                },
                {
                    options: [
                        { word: "Weinberge", p: 46 },
                        { word: "Streuobstwiesen", p: 28, target: true },
                        { word: "Wälder", p: 17 },
                        { word: "Festspiele", p: 9 }
                    ],
                    learn: "‚Weinberge' ist das häufigere Wort und hat die höhere Wahrscheinlichkeit – ‚Streuobstwiesen' ist seltener. Und doch steht es im Zielsatz: Das Modell muss nicht das wahrscheinlichste Token nehmen, das Sampling erlaubt auch seltene Pfade."
                },
                {
                    options: [
                        { word: "besonders bekannt.", p: 59, target: true },
                        { word: "überall bekannt.", p: 20 },
                        { word: "berühmt.", p: 13 },
                        { word: "berüchtigt.", p: 8 }
                    ],
                    learn: "Mehrere Optionen enden hier sinnvoll. ‚Besonders bekannt' ist der klassische Abschluss dieser Floskel – ‚berüchtigt' wäre möglich, aber viel seltener."
                }
            ]
        }

    ],  // Ende rounds
}
