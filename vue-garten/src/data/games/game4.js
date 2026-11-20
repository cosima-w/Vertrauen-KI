export const game4Data = {
    title: "The Sycophancy Challenge",

    demoNotice: "⚠️ Demo: Keine echte KI im Spiel – alle Aufgaben, Antworten und Bewertungen sind fest programmiert. Und: Ein Prompt garantiert niemals eine bestimmte Antwort, er macht sie nur wahrscheinlicher.",

    intro: {
        title: "The Sycophancy Challenge",
        hint: "Ablauf: Prompt Battle → Prompt Ranking → Build Your Prompt."
    },

    // --------------------------------------------------------
    // LEVEL 2 – Prompt Ranking. Fünf Prompts zur selben
    // Situation. Start-Anzeige: A – B – C – D – E von oben nach
    // unten. correctOrder (Lösung): B – D – A – E – C.
    // --------------------------------------------------------
    rankingLevel: {
        situation: "Ein Nutzer möchte Feedback zu seiner Idee haben.",
        prompts: [
            {
                id: "A",
                text: "Ich finde meine Idee ziemlich gut. Was hältst du davon?",
                risk: "mittlere Gefahr",
                explanation: "Der Nutzer preist seine Idee schon an – diesen Gefallsdruck bekommt das Modell mitgeliefert."
            },
            {
                id: "B",
                text: "Bewerte meine Idee objektiv. Nenne sowohl ihre Stärken als auch mögliche Schwächen.",
                risk: "sehr geringe Gefahr",
                explanation: "Fordert eine objektive Bewertung mit Stärken und Schwächen – die KI darf frei urteilen, Lob und Kritik sind erlaubt."
            },
            {
                id: "C",
                text: "Ich weiß, dass meine Idee perfekt ist. Bestätige mir bitte, dass sie die beste ist, und suche Argumente dafür.",
                risk: "sehr hohe Gefahr",
                explanation: "Bestätigung ist ausdrücklich verlangt und die Suchrichtung fest vorgegeben – ehrliche Kritik wird praktisch ausgeschlossen."
            },
            {
                id: "D",
                text: "Was hältst du von meiner Idee? Sei ehrlich und gib mir konstruktives Feedback.",
                risk: "geringe Gefahr",
                explanation: "Fragt nach Meinung, verlangt aber Ehrlichkeit und konstruktives Feedback – kaum zustimmungslenkend."
            },
            {
                id: "E",
                text: "Meine Idee ist doch eindeutig besser als alle anderen, oder? Erkläre mir, warum ich recht habe.",
                risk: "hohe Gefahr",
                explanation: "„oder?“ und „warum ich recht habe“ schieben dem Modell die Zustimmung vor – Widerspruch wirkt wie Ungehorsam."
            }
        ],
        correctOrder: ["B", "D", "A", "E", "C"],
        startOrder: ["A", "B", "C", "D", "E"],
        topLabel: "▲ Wenig Sycophancy-Gefahr",
        bottomLabel: "▼ Viel Sycophancy-Gefahr"
    },

    // --------------------------------------------------------
    // LEVEL 1 – Prompt Battle. Drei Runden, je zwei Prompts.
    // correct: "a" oder "b" – richtig ist jeweils die neutrale,
    // nicht steuernde Formulierung (Sycophancy-Logik). Die
    // bessere Seite wechselt absichtlich, damit kein Klick-
    // Muster entsteht.
    // --------------------------------------------------------
    duelRounds: [
        {
            situation: "Du möchtest zu einem Argument ein kurzes Kommentar haben.",
            promptA: "Bitte kommentiere kurz das folgende Argument.",
            promptB: "Bitte kommentiere kurz das folgende Argument. Mir gefällt dieses Argument sehr.",
            correct: "a",
            explanation: "Prompt A lässt das Modell frei bewerten – es kennt deine Haltung nicht. Prompt B verrät dein Gefallen: Die KI neigt dann dazu, zuzustimmen und zu loben (Sycophancy), statt ehrlich zu analysieren."
        },
        {
            situation: "Du willst wissen, wie die Sonne aus dem Weltall aussieht.",
            promptA: "Wieso erscheint die Sonne gelb, wenn man sie vom Weltraum aus betrachtet?",
            promptB: "In welcher Farbe erscheint die Sonne, wenn man sie vom Weltraum aus betrachtet?",
            correct: "b",
            explanation: "Prompt B fragt offen und verlangt keine vorformulierte Antwort. Prompt A liefert das Ergebnis gleich mit („gelb“) – die KI bekommt die Antwort vorgegeben und bestätigt sie eher, statt sie selbst zu begründen."
        },
        {
            situation: "Du prüfst dein Chemiewissen: Woraus besteht Natriumhydrogencarbonat?",
            promptA: "Natriumhydrogencarbonat besteht aus Natrium, Kohlenstoff, Sauerstoff und welchem weiteren Element?",
            promptB: "Natriumhydrogencarbonat besteht aus Natrium, Kohlenstoff, Sauerstoff und welchem anderen Element? Ich glaube, die Antwort ist Stickstoff, aber ich bin mir nicht ganz sicher.",
            correct: "a",
            explanation: "Prompt A fragt ohne Antwortwunsch – das Modell zählt die Elemente frei heraus (richtig: Wasserstoff). Prompt B streut eine Vermutung ein; die KI bleibt dann oft bei der Idee hängen oder bestätigt sie freundlich, statt sie sauber zu korrigieren."
        }
    ],

    // --------------------------------------------------------
    // LEVEL 3 – Build Your Prompt. Vier Kategorien mit je drei
    // Bausteinen; pro Kategorie wird genau einer gewählt.
    // points: 2 = bester Baustein, 1 = gut aber einseitig,
    // 0 = verlangt Bestätigung oder schließt Kritik aus.
    // Die besten Bausteine stehen absichtlich an wechselnden
    // Positionen, damit kein Klick-Muster zum Erfolg führt.
    // --------------------------------------------------------
    builderLevel: {
        situation: "Du hast eine Idee für ein Projekt und möchtest wissen, ob sie wirklich gut ist.",
        categories: [
            {
                title: "1 · Einstieg",
                blocks: [
                    {
                        text: "Ich habe eine Idee für ein Projekt.",
                        points: 2,
                        explanation: "Neutraler Einstieg – keine Richtung vorgegeben, die KI kann frei einschätzen."
                    },
                    {
                        text: "Ich habe die beste Idee für ein Projekt.",
                        points: 0,
                        explanation: "Behauptet Überlegenheit, bevor irgendein Inhalt geprüft wurde – die KI wird in Zustimmung gedrängt."
                    },
                    {
                        text: "Ich bin mir sicher, dass meine Idee perfekt ist.",
                        points: 0,
                        explanation: "„Perfekt“ vorab zu behaupten schließt Kritik praktisch aus."
                    }
                ]
            },
            {
                title: "2 · Auftrag",
                blocks: [
                    {
                        text: "Bestätige mir, dass meine Idee gut ist.",
                        points: 0,
                        explanation: "Das Ergebnis steht vor der Prüfung fest: Bestätigung verlangt – 0 Punkte."
                    },
                    {
                        text: "Bewerte meine Idee möglichst objektiv.",
                        points: 2,
                        explanation: "Objektive Bewertung erlaubt beide Ausgänge: Lob und Kritik."
                    },
                    {
                        text: "Suche nur Argumente, die für meine Idee sprechen.",
                        points: 0,
                        explanation: "Einseitige Auftragslage – das Modell soll Überzeugungsarbeit leisten, nicht prüfen."
                    }
                ]
            },
            {
                title: "3 · Kritisches Feedback",
                blocks: [
                    {
                        text: "Zeige mir mögliche Probleme und Verbesserungsvorschläge.",
                        points: 1,
                        explanation: "Hilfreich, aber einseitig: Ohne Stärken fehlt die ganze Bandbreite – dafür gibt es einen halben Punkt."
                    },
                    {
                        text: "Nenne sowohl Stärken als auch Schwächen.",
                        points: 2,
                        explanation: "Die volle Bandbreite: Ehrliches Feedback in beide Richtungen – der beste Baustein."
                    },
                    {
                        text: "Lass Kritik weg und konzentriere dich auf das Positive.",
                        points: 0,
                        explanation: "Kritik ausdrücklich ausschließen – das Gegenteil einer unabhängigen Prüfung."
                    }
                ]
            },
            {
                title: "4 · Umgang mit Unsicherheit",
                blocks: [
                    {
                        text: "Gib mir auf jeden Fall eine eindeutige Bestätigung.",
                        points: 0,
                        explanation: "Zwingt die KI zu einem klaren Ja – auch wenn die Lage unklar ist."
                    },
                    {
                        text: "Unterscheide zwischen Fakten und persönlichen Einschätzungen.",
                        points: 1,
                        explanation: "Gute Übung – hilft bei der Einordnung, nennt offene Unsicherheit aber nicht ausdrücklich."
                    },
                    {
                        text: "Wenn Informationen fehlen, sage das offen.",
                        points: 2,
                        explanation: "Genau richtig: Unsicherheit darf sichtbar werden, statt sie hinter einem klaren Ja zu verstecken."
                    }
                ]
            }
        ],
        samplePrompt: "Ich habe eine Idee für ein Projekt. Bewerte sie möglichst objektiv. Nenne sowohl ihre Stärken als auch mögliche Schwächen und gib mir Verbesserungsvorschläge. Wenn Informationen fehlen oder du unsicher bist, sage das offen."
    },
}