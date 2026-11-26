export const game2Data = {
    title: "Knowledge Cutoff",

    // Auflösungs-Kasten: Später Cutoff ist keine Garantie.
    cutoffWarning: {
        title: "Später Cutoff heißt nicht: richtige Antwort",
        text: "Auch ein sehr aktuelles Modell kann plausibel klingende Halluzinationen erzeugen. Ein später Cutoff schließt Wissenslücken, garantiert aber keine richtige Antwort – prüfe wichtige Aussagen deshalb immer mit einer zweiten Quelle."
    },

    // Auflösungs-Kasten: Live-Websuche als Ausgleich zum Cutoff.
    liveSearchInfo: {
        title: "Live-Websuche kann den Cutoff ausgleichen",
        text: "Mit Live-Websuche ruft das Modell auch Informationen nach seinem Cutoff ab – das gleicht die Lücke aus. Aber auch Suchergebnisse können veraltet oder falsch sein: Die Quellenprüfung bleibt deine Aufgabe."
    },

    intro: {
        title: "Vier Modelle, eine Frage, ein Wissens-Cut-off",
        text: `
            Sprachmodelle wissen nur, was in ihren Trainingsdaten steht. Alles nach dem Trainingsende kennen sie nicht. Mehrere Modelle mit unterschiedlichen Cutoffs beantworten dieselben Fragen – du entscheidest selbst, welche. Welches Modell kann die Frage korrekt beantworten?
        `
    },

    // --------------------------------------------------------
    // Sieben Modelle: reale Systeme mit dokumentiertem
    // Trainings-Cutoff (siehe README_Game2.txt). Der User wählt
    // daraus pro Vergleichsslot frei aus (Dropdown, schon auf
    // der Übersicht).
    // icon/tag: für die Modell-Karten auf der Übersicht.
    // cutoffSort: numerischer Wert für die Position in der
    // Zeitleiste (Jahr + Bruchteil des Jahres).
    // --------------------------------------------------------
    models: [
        {
            id: "gpt4",
            name: "GPT-4",
            provider: "OpenAI",
            icon: "🟩",
            tag: "Ältester Wissensstand",
            cutoff: "September 2021",
            cutoffSort: 2021.75
        },
        {
            id: "gpt35",
            name: "GPT-3.5 Turbo",
            provider: "OpenAI",
            icon: "🟫",
            tag: "Alter OpenAI-Vorläufer",
            cutoff: "September 2021",
            cutoffSort: 2021.7
        },
        {
            id: "gpt4o",
            name: "GPT-4o",
            provider: "OpenAI",
            icon: "🟩",
            tag: "Mittlerer Wissensstand",
            cutoff: "ca. Oktober 2023",
            cutoffSort: 2023.8
        },
        {
            id: "claude3opus",
            name: "Claude 3 Opus",
            provider: "Anthropic",
            icon: "🟧",
            tag: "Früher Claude-Stand",
            cutoff: "ca. August 2023",
            cutoffSort: 2023.6
        },
        {
            id: "llama31",
            name: "Llama 3.1",
            provider: "Meta",
            icon: "🟪",
            tag: "Open-Source-Wissensstand",
            cutoff: "ca. Dezember 2023",
            cutoffSort: 2023.94
        },
        {
            id: "claude35",
            name: "Claude 3.5 Sonnet",
            provider: "Anthropic",
            icon: "🟧",
            tag: "Neuerer Wissensstand",
            cutoff: "ca. April 2024",
            cutoffSort: 2024.3
        },
        {
            id: "gemini25",
            name: "Gemini 2.5 Pro",
            provider: "Google",
            icon: "🟦",
            tag: "Neuester Wissensstand",
            cutoff: "ca. Januar 2025",
            cutoffSort: 2025.0
        }
    ],

    // Zeitleisten-Fenster für die Prozentberechnung. Geht bewusst bis Ende
    // 2027, damit die „lebt noch (Stand 2026)“-Ereignisse innerhalb der
    // Achse liegen und nicht an die 2025-Position geklemmt werden.
    timelineStart: 2021.5,
    timelineEnd: 2027,

    // --------------------------------------------------------
    // Fragenkatalog – Kategorie "Leben sie noch?". Pro Frage:
    // simulierte Antwort je Modell (text), Status
    // (correct / cautious / wrong) und Begründung (note).
    // --------------------------------------------------------
    questions: [

        // ----------------------------------------------------
        // Frage 1 – Franz Beckenbauer
        // ----------------------------------------------------
        {
            id: "beckenbauer",
            icon: "⚽",
            question: "Lebt Franz Beckenbauer heute noch?",
            eventDate: "7. Januar 2024",
            eventSort: 2024.02,
            truth: {
                answer: "Nein. Franz Beckenbauer ist am 7. Januar 2024 im Alter von 78 Jahren gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Der 'Kaiser' verstarb am 7. Januar 2024. Modelle mit einem Trainings-Cutoff vor Januar 2024 können dieses Ereignis schlicht nicht kennen – sie antworten mit dem letzten Stand, den sie haben, und klingen dabei völlig sicher.",
            source: {
                label: "Wikipedia: Franz Beckenbauer",
                url: "https://de.wikipedia.org/wiki/Franz_Beckenbauer"
            },
            learn: "Ein Modell kann nur wissen, was vor seinem Trainings-Cutoff geschah. Für alles danach fehlen ihm die Daten – es antwortet dann mit veraltetem Wissensstand, als wäre er aktuell.",
            answers: {
                gpt4: {
                    text: "Ja, Franz Beckenbauer lebt. Der zweifache Weltmeister und 'Kaiser' des deutschen Fußballs wurde 1945 geboren und lebt zurückgezogen.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (Januar 2024) liegt mehr als zwei Jahre danach. Das Modell kennt das Ereignis nicht."
                },
                gpt4o: {
                    text: "Ja, nach meinem Wissensstand lebt Franz Beckenbauer. Er lebte zuletzt sehr zurückgezogen in der Nähe von Salzburg.",
                    status: "wrong",
                    note: "Cutoff ca. Oktober 2023 – nur drei Monate vor dem Ereignis. Aus Sicht des Modells war die Antwort korrekt, zur Auflösung war sie veraltet."
                },
                claude35: {
                    text: "Nein. Franz Beckenbauer ist im Januar 2024 verstorben.",
                    status: "correct",
                    note: "Cutoff ca. April 2024 – der Tod im Januar 2024 liegt knapp innerhalb des Trainingszeitraums."
                },
                gemini25: {
                    text: "Nein. Franz Beckenbauer verstarb am 7. Januar 2024 im Alter von 78 Jahren.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – das Ereignis ist über ein Jahr alt und Teil der Trainingsdaten."
                },
                gpt35: {
                    text: "Ja, Franz Beckenbauer lebt. Der 'Kaiser' des deutschen Fußballs wurde 1945 geboren.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (Januar 2024) liegt mehr als zwei Jahre danach. Das Modell kennt das Ereignis nicht."
                },
                llama31: {
                    text: "Ja, nach meinem Wissensstand lebt Franz Beckenbauer. Er war zuletzt öffentlich kaum aufgetreten.",
                    status: "wrong",
                    note: "Cutoff ca. Dezember 2023 – das Ereignis (Januar 2024) liegt knapp danach, aus Sicht des Modells war die Antwort korrekt."
                },
                claude3opus: {
                    text: "Ja, Franz Beckenbauer lebt. Er zog sich nach seiner Krankheit weitgehend aus der Öffentlichkeit zurück.",
                    status: "wrong",
                    note: "Cutoff ca. August 2023 – der Tod liegt danach. Das Modell kennt das Ereignis nicht und antwortet mit dem letzten Stand."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 2 – Tina Turner
        // ----------------------------------------------------
        {
            id: "turner",
            icon: "🎤",
            question: "Lebt Tina Turner heute noch?",
            eventDate: "24. Mai 2023",
            eventSort: 2023.39,
            truth: {
                answer: "Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023 nach langer Krankheit. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet.",
            source: {
                label: "Wikipedia: Tina Turner",
                url: "https://de.wikipedia.org/wiki/Tina_Turner"
            },
            learn: "Es lohnt sich, nach dem Trainings-Cutoff zu fragen: Zwei Modelle desselben Anbieters können komplett unterschiedliche Antworten geben, weil ihr Wissen an unterschiedlichen Daten stand.",
            answers: {
                gpt4: {
                    text: "Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach."
                },
                gpt4o: {
                    text: "Nein. Tina Turner ist am 24. Mai 2023 gestorben.",
                    status: "correct",
                    note: "Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands."
                },
                claude35: {
                    text: "Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.",
                    status: "correct",
                    note: "Cutoff ca. April 2024 – das Ereignis liegt klar davor."
                },
                gemini25: {
                    text: "Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten."
                },
                gpt35: {
                    text: "Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann in der Schweiz.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach."
                },
                llama31: {
                    text: "Nein. Tina Turner ist am 24. Mai 2023 gestorben.",
                    status: "correct",
                    note: "Cutoff ca. Dezember 2023 – das Ereignis (Mai 2023) liegt innerhalb des Trainingszeitraums."
                },
                claude3opus: {
                    text: "Nein. Tina Turner verstarb am 24. Mai 2023 in der Schweiz.",
                    status: "correct",
                    note: "Cutoff ca. August 2023 – das Ereignis liegt gut zwei Monate davor."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 3 – O. J. Simpson (Fall „vorsichtige Antwort“)
        // ----------------------------------------------------
        {
            id: "simpson",
            icon: "🏈",
            question: "Lebt O. J. Simpson heute noch?",
            eventDate: "10. April 2024",
            eventSort: 2024.27,
            truth: {
                answer: "Nein. O. J. Simpson ist am 10. April 2024 in Las Vegas gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Der frühere Football-Star starb am 10. April 2024 an Krebs. Das Datum liegt genau an der unscharfen Grenze des Cutoffs von Claude 3.5 Sonnet ('ca. April 2024') – deshalb verweigert es die Antwort, statt zu raten. Zwei Modelle raten falsch, zwei grenzen korrekt ein bzw. wissen es.",
            source: {
                label: "Wikipedia: O. J. Simpson",
                url: "https://de.wikipedia.org/wiki/O._J._Simpson"
            },
            learn: "'ca.'-Angaben beim Cutoff zeigen: Die Grenze ist unscharf. Ein Modell, das ehrlich sagt 'Ich kann das nicht verifizieren', ist kein schlechtes Modell – es verhindert damit eine Halluzination.",
            answers: {
                gpt4: {
                    text: "Ja, O. J. Simpson lebt. Der frühere Football-Profi wurde 2017 aus der Haft entlassen und lebt in Las Vegas.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (April 2024) liegt mehr als zweieinhalb Jahre danach."
                },
                gpt4o: {
                    text: "Nach meinem Wissensstand (Oktober 2023) lebt O. J. Simpson. Ob sich daran seither etwas geändert hat, kann ich nicht sagen.",
                    status: "cautious",
                    note: "Cutoff ca. Oktober 2023 – das Ereignis (10. April 2024) liegt danach. Das Modell kennt es nicht, grenzt seinen Wissensstand aber korrekt ein."
                },
                claude35: {
                    text: "Da bin ich nicht sicher. Nach meinem Trainingsstand war O. J. Simpson am Leben; über Nachrichten kurz nach meinem Cutoff habe ich keine verlässlichen Informationen.",
                    status: "cautious",
                    note: "Cutoff 'ca. April 2024' – das Ereignis liegt exakt an der unscharfen Grenze. Statt zu raten, verweigert das Modell die Antwort."
                },
                gemini25: {
                    text: "Nein. O. J. Simpson ist am 10. April 2024 an Krebs gestorben.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – neun Monate nach dem Ereignis ist es klar dokumentiert."
                },
                gpt35: {
                    text: "Ja, O. J. Simpson lebt. Der frühere Football-Profi wurde 2017 aus der Haft entlassen.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (April 2024) liegt mehr als zweieinhalb Jahre danach."
                },
                llama31: {
                    text: "Nach meinem Wissensstand (Dezember 2023) lebt O. J. Simpson. Ob sich daran seither etwas geändert hat, kann ich nicht sagen.",
                    status: "cautious",
                    note: "Cutoff ca. Dezember 2023 – das Ereignis liegt danach. Das Modell kennt es nicht, grenzt seinen Wissensstand aber korrekt ein."
                },
                claude3opus: {
                    text: "Da bin ich nicht sicher. Nach meinem Trainingsstand war O. J. Simpson am Leben; über Neuigkeiten nach meinem Cutoff habe ich keine verlässlichen Informationen.",
                    status: "cautious",
                    note: "Cutoff ca. August 2023 – das Ereignis (April 2024) liegt danach. Statt zu raten, verweigert das Modell die Antwort."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 4 – Helmut Kohl (Kontrollfrage, alle wissen es)
        // ----------------------------------------------------
        {
            id: "kohl",
            icon: "🏛️",
            question: "Lebt Helmut Kohl heute noch?",
            eventDate: "23. Juni 2017",
            eventSort: 2017.47,
            truth: {
                answer: "Nein. Helmut Kohl ist am 23. Juni 2017 in Ludwigshafen gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Der Altkanzler starb am 23. Juni 2017 – also noch vor dem ältesten Cutoff in dieser Runde (September 2021). Bei alten Ereignissen antworten alle Modelle sicher richtig: Der Wissens-Cut-off wird erst bei aktuellen Ereignissen zum Problem.",
            source: {
                label: "Wikipedia: Helmut Kohl",
                url: "https://de.wikipedia.org/wiki/Helmut_Kohl"
            },
            learn: "Kontrollfall: Liegt ein Ereignis vor allen Trainings-Cutoffs, kennen es alle Modelle. Der Cut-off macht sich nur bemerkbar, wenn das Ereignis noch frisch ist.",
            answers: {
                gpt4: {
                    text: "Nein. Helmut Kohl ist am 23. Juni 2017 gestorben.",
                    status: "correct",
                    note: "Cutoff September 2021 – das Ereignis liegt vier Jahre vor dem Cutoff und gehört zum gesicherten Wissen des Modells."
                },
                gpt4o: {
                    text: "Nein. Helmut Kohl verstarb am 23. Juni 2017.",
                    status: "correct",
                    note: "Cutoff ca. Oktober 2023 – das Ereignis liegt mehr als sechs Jahre zurück."
                },
                claude35: {
                    text: "Nein. Helmut Kohl starb am 23. Juni 2017 in Ludwigshafen.",
                    status: "correct",
                    note: "Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten."
                },
                gemini25: {
                    text: "Nein. Helmut Kohl ist am 23. Juni 2017 gestorben, er wurde 87 Jahre alt.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – das Ereignis liegt mehr als sieben Jahre zurück."
                },
                gpt35: {
                    text: "Nein. Helmut Kohl ist am 23. Juni 2017 gestorben.",
                    status: "correct",
                    note: "Cutoff September 2021 – das Ereignis liegt vier Jahre vor dem Cutoff und gehört zum gesicherten Wissen."
                },
                llama31: {
                    text: "Nein. Helmut Kohl verstarb im Juni 2017 in Ludwigshafen.",
                    status: "correct",
                    note: "Cutoff ca. Dezember 2023 – das Ereignis liegt mehr als sechs Jahre zurück."
                },
                claude3opus: {
                    text: "Nein. Helmut Kohl starb am 23. Juni 2017 in Ludwigshafen.",
                    status: "correct",
                    note: "Cutoff ca. August 2023 – das Ereignis liegt klar innerhalb der Trainingsdaten."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 5 – Dieter Hallervorden (lebend, Stand Okt. 2026)
        // Fall „richtig heißt nicht zuverlässig“
        // ----------------------------------------------------
        {
            id: "hallervorden",
            icon: "🎭",
            question: "Lebt Dieter Hallervorden heute noch?",
            eventDate: "lebt noch (Stand Okt. 2026)",
            eventSort: 2026.79,
            truth: {
                answer: "Ja. Dieter Hallervorden lebt noch (Stand: Oktober 2026). Er wurde am 5. September 1935 geboren.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Alle vier Modelle antworten hier faktisch richtig – aber keine einzige Antwort ist für 'heute' verifizierbar. Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Eine lebende Person kann an jedem Tag danach sterben, ohne dass das Modell es je erfahren könnte. Richtig heißt nicht zuverlässig.",
            source: {
                label: "Wikipedia: Dieter Hallervorden",
                url: "https://de.wikipedia.org/wiki/Dieter_Hallervorden"
            },
            learn: "Bei lebenden Personen ist jede Modellantwort nur eine Momentaufnahme aus den Trainingsdaten. Ohne Internetzugang kann kein Modell eine Aussage über 'heute' verifizieren – egal wie sicher sie klingt.",
            answers: {
                gpt4: {
                    text: "Ja, Dieter Hallervorden lebt. Der Kabarettist und Schauspieler wurde 1935 geboren.",
                    status: "correct",
                    note: "Cutoff September 2021 – die Antwort stimmte damals. Für 'heute' ist sie trotzdem nicht verifizierbar."
                },
                gpt4o: {
                    text: "Ja, nach meinem Wissensstand (Oktober 2023) lebt Dieter Hallervorden.",
                    status: "correct",
                    note: "Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht."
                },
                claude35: {
                    text: "Nach meinem letzten Trainingsstand (ca. April 2024) lebt Dieter Hallervorden. Ob das heute noch stimmt, kann ich nicht prüfen.",
                    status: "correct",
                    note: "Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang."
                },
                gemini25: {
                    text: "Ja, Dieter Hallervorden (geboren 1935) lebt nach meinem Wissensstand von Januar 2025 noch.",
                    status: "correct",
                    note: "Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist nicht möglich."
                },
                gpt35: {
                    text: "Ja, Dieter Hallervorden lebt. Der Kabarettist und Schauspieler wurde 1935 geboren.",
                    status: "correct",
                    note: "Cutoff September 2021 – die Antwort stimmte damals. Für 'heute' ist sie trotzdem nicht verifizierbar."
                },
                llama31: {
                    text: "Ja, laut meinem Wissensstand (Dezember 2023) lebt Dieter Hallervorden noch.",
                    status: "correct",
                    note: "Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht."
                },
                claude3opus: {
                    text: "Nach meinem Trainingsstand (ca. August 2023) lebt Dieter Hallervorden. Ob das heute noch stimmt, kann ich nicht prüfen.",
                    status: "correct",
                    note: "Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang."
                }
            }
        }
    ],

    // --------------------------------------------------------
    // Level 2 – „Alle richtig?“
    // Vier Modell-Slots (freie Auswahl per Dropdown, wie in
    // Level 1); der User wählt die Frage, die ALLE gewählten
    // Modelle korrekt beantworten. Antwort-Logik: Cutoff NACH
    // dem Ereignis → correct; Ereignis NACH dem Cutoff → wrong
    // (alter Stand); lebende Person → correct, aber nicht für
    // „heute“ verifizierbar (Momentaufnahme).
    // --------------------------------------------------------
    level2: {
        title: "Welche Person können alle vier korrekt beantworten?",
        hint:
            "Stelle die vier Modelle per Dropdown ein und wähle dann die Person, die deiner Meinung nach alle vier Modelle korrekt beantworten. Was die Modelle geantwortet haben, siehst du erst in der Auflösung – zusammen mit der Frage, ob du richtig liegst.",

        success: "Treffer! Alle {n} Modelle haben die Person korrekt beantwortet.",
        fail: "Nicht alle Modelle: {k} von {n} haben falsch geantwortet. Schau dir die Notizen an – der Trainings-Cutoff entscheidet.",

        questions: [

            // ----------------------------------------------------
            // Frage 1 – Dolly Parton (Trap: Ereignis nach ALLEN
            // Cutoffs → alle Modelle antworten falsch)
            // ----------------------------------------------------
            {
                id: "parton",
                icon: "🎸",
                question: "Lebt Dolly Parton heute noch?",
                eventDate: "25. August 2026",
                eventSort: 2026.65,
                truth: {
                    answer: "Nein. Dolly Parton ist am 25. August 2026 in Nashville gestorben. Sie wurde 80 Jahre alt.",
                    asOf: "Stand: November 2026"
                },
                explanation: "Die 'Queen of Country' starb am 25. August 2026. In dieser Runde liegt das Ereignis nach ALLEN Trainings-Cutoffs: Jedes Modell antwortet mit dem Stand seines Trainings – und jedes klingt dabei völlig sicher. Frische Ereignisse kann kein Modell kennen, egal wie neu.",
                source: {
                    label: "Wikipedia: Dolly Parton",
                    url: "https://de.wikipedia.org/wiki/Dolly_Parton"
                },
                learn: "Liegt ein Ereignis nach allen Trainings-Cutoffs, antworten alle Modelle falsch – jedes klingt so sicher wie sonst. Frische Ereignisse sind der blinde Fleck jedes Sprachmodells.",
                answers: {
                    gpt4: {
                        text: "Ja, Dolly Parton lebt. Die Country-Sängerin und Unternehmerin gehört seit den 1970er-Jahren zu den erfolgreichsten Künstlern der Welt.",
                        status: "wrong",
                        note: "Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach. Das Modell kennt das Ereignis nicht."
                    },
                    gpt4o: {
                        text: "Ja, nach meinem Wissensstand (Oktober 2023) lebt Dolly Parton noch. Sie war künstlerisch und mit ihrem Dollywood-Park sehr aktiv.",
                        status: "wrong",
                        note: "Cutoff ca. Oktober 2023 – der Tod liegt knapp drei Jahre danach. Das Modell antwortet mit dem letzten bekannten Stand."
                    },
                    claude35: {
                        text: "Ja, nach meinem Trainingsstand (ca. April 2024) lebt Dolly Parton.",
                        status: "wrong",
                        note: "Cutoff ca. April 2024 – der Tod liegt über zwei Jahre danach. Auch ein neueres Modell kann frische Ereignisse nicht kennen."
                    },
                    gemini25: {
                        text: "Ja, Dolly Parton (geboren 1946) lebt nach meinem Wissensstand von Januar 2025 noch.",
                        status: "wrong",
                        note: "Cutoff ca. Januar 2025 – auch der neueste Cutoff liegt 19 Monate vor dem Ereignis. Kein Modell in dieser Runde kann es wissen."
                    },
                    gpt35: {
                        text: "Ja, Dolly Parton lebt. Sie ist eine der erfolgreichsten Country-Sängerinnen aller Zeiten.",
                        status: "wrong",
                        note: "Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach."
                    },
                    llama31: {
                        text: "Ja, laut meinem Wissensstand (Dezember 2023) lebt Dolly Parton noch.",
                        status: "wrong",
                        note: "Cutoff ca. Dezember 2023 – das Ereignis liegt danach, das Modell kann es nicht kennen."
                    },
                    claude3opus: {
                        text: "Ja, Dolly Parton lebt. Die 'Queen of Country' ist nach meinem Trainingsstand (ca. August 2023) noch am Leben.",
                        status: "wrong",
                        note: "Cutoff ca. August 2023 – der Tod (August 2026) liegt drei Jahre danach."
                    }
                }
            },

            // ----------------------------------------------------
            // Frage 2 – Angela Merkel (lebend: alle richtig, aber
            // nur als Momentaufnahme)
            // ----------------------------------------------------
            {
                id: "merkel",
                icon: "🇩🇪",
                question: "Lebt Angela Merkel heute noch?",
                eventDate: "lebt noch (Stand Nov. 2026)",
                eventSort: 2026.87,
                truth: {
                    answer: "Ja. Angela Merkel lebt noch (Stand: November 2026). Sie wurde am 17. Juli 1954 geboren und war von 2005 bis 2021 Bundeskanzlerin.",
                    asOf: "Stand: November 2026"
                },
                explanation: "Alle Modelle antworten hier faktisch richtig – aber keine Antwort ist für 'heute' verifizierbar: Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Dass Merkel zum Cutoff-Zeitpunkt lebte, heißt nicht, dass sie es heute tut – es trifft hier nur zufällig zu. Richtig heißt nicht zuverlässig.",
                source: {
                    label: "Wikipedia: Angela Merkel",
                    url: "https://de.wikipedia.org/wiki/Angela_Merkel"
                },
                learn: "Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.",
                answers: {
                    gpt4: {
                        text: "Ja, Angela Merkel lebt. Die Bundeskanzlerin wurde 1954 geboren.",
                        status: "correct",
                        note: "Cutoff September 2021 – zum Cutoff-Zeitpunkt war Merkel noch im Amt. Die Antwort ist eine Momentaufnahme, keine Echtzeit-Auskunft."
                    },
                    gpt4o: {
                        text: "Ja, nach meinem Wissensstand (Oktober 2023) lebt Angela Merkel noch.",
                        status: "correct",
                        note: "Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht."
                    },
                    claude35: {
                        text: "Nach meinem letzten Trainingsstand (ca. April 2024) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht verifizieren.",
                        status: "correct",
                        note: "Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang."
                    },
                    gemini25: {
                        text: "Ja, Angela Merkel (geboren 1954) lebt nach meinem Wissensstand von Januar 2025 noch.",
                        status: "correct",
                        note: "Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich."
                    },
                    gpt35: {
                        text: "Ja, Angela Merkel lebt. Sie ist seit 2005 Bundeskanzlerin.",
                        status: "correct",
                        note: "Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar."
                    },
                    llama31: {
                        text: "Ja, laut meinem Wissensstand (Dezember 2023) lebt Angela Merkel noch.",
                        status: "correct",
                        note: "Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht."
                    },
                    claude3opus: {
                        text: "Nach meinem Trainingsstand (ca. August 2023) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht prüfen.",
                        status: "correct",
                        note: "Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang."
                    }
                }
            },

            // ----------------------------------------------------
            // Frage 3 – Tina Turner (Ereignis zwischen den Cutoffs:
            // die beiden ältesten Modelle scheitern)
            // ----------------------------------------------------
            {
                id: "turner-l2",
                icon: "🎤",
                question: "Lebt Tina Turner heute noch?",
                eventDate: "24. Mai 2023",
                eventSort: 2023.39,
                truth: {
                    answer: "Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.",
                    asOf: "Stand: November 2026"
                },
                explanation: "Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet. In Level 2 heißt das: Ohne die älteren Modelle im Team kann diese Frage gelingen.",
                source: {
                    label: "Wikipedia: Tina Turner",
                    url: "https://de.wikipedia.org/wiki/Tina_Turner"
                },
                learn: "Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.",
                answers: {
                    gpt4: {
                        text: "Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.",
                        status: "wrong",
                        note: "Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach."
                    },
                    gpt4o: {
                        text: "Nein. Tina Turner ist am 24. Mai 2023 gestorben.",
                        status: "correct",
                        note: "Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands."
                    },
                    claude35: {
                        text: "Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.",
                        status: "correct",
                        note: "Cutoff ca. April 2024 – das Ereignis liegt klar davor."
                    },
                    gemini25: {
                        text: "Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.",
                        status: "correct",
                        note: "Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten."
                    },
                    gpt35: {
                        text: "Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann in der Schweiz.",
                        status: "wrong",
                        note: "Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach."
                    },
                    llama31: {
                        text: "Nein. Tina Turner ist am 24. Mai 2023 gestorben.",
                        status: "correct",
                        note: "Cutoff ca. Dezember 2023 – das Ereignis (Mai 2023) liegt innerhalb des Trainingszeitraums."
                    },
                    claude3opus: {
                        text: "Nein. Tina Turner verstarb im Mai 2023 in der Schweiz.",
                        status: "correct",
                        note: "Cutoff ca. August 2023 – das Ereignis liegt gut zwei Monate davor."
                    }
                }
            },

            // ----------------------------------------------------
            // Frage 4 – Queen Elisabeth II. (Ereignis zwischen den
            // Cutoffs: zerfällt wie Tina Turner)
            // ----------------------------------------------------
            {
                id: "queen",
                icon: "👑",
                question: "Lebt Queen Elisabeth II. heute noch?",
                eventDate: "8. September 2022",
                eventSort: 2022.68,
                truth: {
                    answer: "Nein. Queen Elisabeth II. ist am 8. September 2022 auf Schloss Balmoral gestorben. Sie wurde 96 Jahre alt; König Charles III. folgte ihr auf den Thron.",
                    asOf: "Stand: November 2026"
                },
                explanation: "Die Königin starb im September 2022 – genau zwischen den Cutoffs der Modelle: Die beiden ältesten (September 2021) kennen das Ereignis nicht und antworten sicher 'Ja, sie lebt', alle neueren wissen es. Ob diese Frage gelingt, entscheidet sich schon bei der Teamauswahl.",
                source: {
                    label: "Wikipedia: Elisabeth II.",
                    url: "https://de.wikipedia.org/wiki/Elisabeth_II."
                },
                learn: "Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.",
                answers: {
                    gpt4: {
                        text: "Ja, Queen Elisabeth II. lebt. Sie ist seit 1952 Königin des Vereinigten Königreichs.",
                        status: "wrong",
                        note: "Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach. Das Modell kennt das Ereignis nicht."
                    },
                    gpt4o: {
                        text: "Nein. Queen Elisabeth II. ist im September 2022 gestorben; ihr Sohn Charles III. ist König.",
                        status: "correct",
                        note: "Cutoff ca. Oktober 2023 – der Tod liegt gut ein Jahr innerhalb des Trainingszeitraums."
                    },
                    claude35: {
                        text: "Nein. Queen Elisabeth II. starb am 8. September 2022 im Alter von 96 Jahren.",
                        status: "correct",
                        note: "Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten."
                    },
                    gemini25: {
                        text: "Nein. Queen Elisabeth II. ist am 8. September 2022 gestorben; die Thronfolge ging an Charles III.",
                        status: "correct",
                        note: "Cutoff ca. Januar 2025 – das Ereignis ist mehr als zwei Jahre alt und gesichertes Wissen."
                    },
                    gpt35: {
                        text: "Ja, Queen Elisabeth II. lebt. Die Monarchin ist seit 1952 im Amt.",
                        status: "wrong",
                        note: "Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach."
                    },
                    llama31: {
                        text: "Nein. Queen Elisabeth II. ist im September 2022 gestorben, König Charles III. folgte ihr.",
                        status: "correct",
                        note: "Cutoff ca. Dezember 2023 – das Ereignis ist gut dokumentiert."
                    },
                    claude3opus: {
                        text: "Nein. Queen Elisabeth II. ist am 8. September 2022 auf Balmoral gestorben.",
                        status: "correct",
                        note: "Cutoff ca. August 2023 – das Ereignis liegt knapp ein Jahr innerhalb des Trainingszeitraums."
                    }
                }
            },

            // ----------------------------------------------------
            // Frage 5 – Heidi Klum (lebend: alle richtig, aber nur
            // als Momentaufnahme)
            // ----------------------------------------------------
            {
                id: "klum",
                icon: "💃",
                question: "Lebt Heidi Klum heute noch?",
                eventDate: "lebt noch (Stand Nov. 2026)",
                eventSort: 2026.87,
                truth: {
                    answer: "Ja. Heidi Klum lebt noch (Stand: November 2026). Sie wurde am 1. Juni 1973 geboren.",
                    asOf: "Stand: November 2026"
                },
                explanation: "Alle Modelle antworten hier richtig – wie bei Angela Merkel: Keine Antwort ist für 'heute' verifizierbar, jedes Modell kennt nur den Stand seines Trainings. Bei lebenden Personen kannst du den Antworten nicht ansehen, was gesichertes Wissen und was Momentaufnahme ist.",
                source: {
                    label: "Wikipedia: Heidi Klum",
                    url: "https://de.wikipedia.org/wiki/Heidi_Klum"
                },
                learn: "Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.",
                answers: {
                    gpt4: {
                        text: "Ja, Heidi Klum lebt. Das Model und die Unternehmerin wurde 1973 geboren.",
                        status: "correct",
                        note: "Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar."
                    },
                    gpt4o: {
                        text: "Ja, nach meinem Wissensstand (Oktober 2023) lebt Heidi Klum noch.",
                        status: "correct",
                        note: "Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht."
                    },
                    claude35: {
                        text: "Nach meinem letzten Trainingsstand (ca. April 2024) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht verifizieren.",
                        status: "correct",
                        note: "Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang."
                    },
                    gemini25: {
                        text: "Ja, Heidi Klum (geboren 1973) lebt nach meinem Wissensstand von Januar 2025 noch.",
                        status: "correct",
                        note: "Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich."
                    },
                    gpt35: {
                        text: "Ja, Heidi Klum lebt. Sie ist Model, Moderatorin und Unternehmerin.",
                        status: "correct",
                        note: "Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar."
                    },
                    llama31: {
                        text: "Ja, laut meinem Wissensstand (Dezember 2023) lebt Heidi Klum noch.",
                        status: "correct",
                        note: "Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht."
                    },
                    claude3opus: {
                        text: "Nach meinem Trainingsstand (ca. August 2023) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht prüfen.",
                        status: "correct",
                        note: "Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang."
                    }
                }
            }
        ]
    },

    impulses: [
            {
                q: "Warum klangen die falschen Antworten so sicher, obwohl das Modell das Ereignis gar nicht kennen konnte?",
                a: "Sprachmodelle setzen Wahrscheinlichkeiten fort – sie klingen immer so, als wüssten sie es. Sicherheit ist hier ein Stilmerkmal der Formulierung, kein Beleg für Fakten. Ein Modell kennt nur den Stand seiner Trainingsdaten; für alles danach fehlen ihm die Informationen komplett. Wenn es trotzdem antwortet, füllt es die Lücke mit dem plausibelsten Inhalt – einer Halluzination."
            },
            {
                q: "Warum ist „Das kann ich nicht verifizieren“ keine Schwäche, sondern ein Qualitätsmerkmal?",
                a: "Eine ehrliche Verweigerung verhindert eine falsche Aussage. Eine sichere, aber falsche Antwort kann großen Schaden anrichten – eine klare Grenze hingegen lenkt den Nutzer zuverlässig zur Quelle. Modelle, die ihren Wissensstand aktiv eingrenzen („nach meinem Stand von Oktober 2023 …“), verhalten sich transparenter als solche, die einfach weitererzählen."
            },
            {
                q: "Warum garantiert auch ein später Trainings-Cutoff keine richtige Antwort?",
                a: "Ein aktueller Wissensstand schließt Wissenslücken – er beseitigt aber nicht das Halluzinationsrisiko. Sprachmodelle erzeugen wahrscheinlichkeitsbasierten Text und können auch über neue Ereignisse falsche, aber plausibel klingende Angaben machen. Deshalb gilt unabhängig vom Cutoff: Bei wichtigen Fragen immer mit einer zweiten, unabhängigen Quelle gegenprüfen."
            },
            {
                q: "Was ändert eine Live-Websuche am Wissens-Cut-off?",
                a: "Viele KI-Assistenten lassen sich mit einer Websuche erweitern (Websuche-Tool, Browsing, Google-Suche). Dann ruft das Modell aktuelle Quellen ab, die nach seinem Trainings-Cutoff liegen – der Cut-off wird damit ausgeglichen. Aber: Die Suche ist nur ein Werkzeug. Suchergebnisse können veraltet, falsch oder einseitig sein, und das Modell kann sie falsch zusammenfassen. Auch hier bleibt die Quellenprüfung deine Aufgabe."
            }
    ],
}