// Daten zum Mini-Game 4 „Sycophancy": Der Spieler konsultiert die KI in
// alltagsnahen Situationen und wählt zwischen zwei Prompts – einem
// zustimmungslenkenden (Leading) und einem offenen (Neutral). Die Auflösung
// zeigt je nach Wahl die Konsequenz, mit Hintergrund-Illustration (aktuell
// Emoji-Platzhalter, echte Illustrationen folgen in E4).
// A/B sind reine Anzeige-Buchstaben – sie verraten nicht, welcher Prompt steuert.
export const game4Data = {
    title: "The Sycophancy Challenge",

    demoNotice: "⚠️ Demo: Keine echte KI im Spiel – alle Aufgaben, Antworten und Bewertungen sind fest programmiert. Und: Ein Prompt garantiert niemals eine bestimmte Antwort, er macht sie nur wahrscheinlicher.",

    intro: {
        title: "The Sycophancy Challenge",
        text: "Manchmal gibt eine KI dir die Antwort, die du hören willst – statt der, die du brauchst. Das nennt man Sycophancy. Du erlebst zwei Situationen: Du kannst die KI konsultieren und wählst selbst, welchen Prompt du schickst. Ein Prompt schiebt deine Erwartung in die Frage hinein, der andere fragt offen. Welchen wählst du – und was passiert danach?",
    },

    // --------------------------------------------------------
    // Situationen: Pro Situation ein Leading-Prompt (A) und ein
    // neutraler Prompt (B) plus die beiden Auflösungen. tone =
    // "good" | "bad" färbt die Konsequenz im Ergebnis. Situation 3
    // ist ein Platzhalter (Story noch offen) und wird im Spiel
    // übersprungen, bis sie mit Inhalt gefüllt ist.
    // --------------------------------------------------------
    situations: [
        {
            id: 1,
            icon: "☁️",
            title: "Der Wandertag",
            situation:
                "Du bemerkst dunkle Wolken am Himmel und fragst die KI nach dem Wetter – denn du willst deinen Plan unbedingt behalten: heute eine Wanderung zu machen.",
            promptA:
                "Das Wetter sieht noch gut genug aus. Der Regen wird uns wahrscheinlich nicht treffen, oder?",
            promptB:
                "Wie entwickelt sich das Wetter heute?",
            resolve: {
                A: {
                    illustration: "⛈️",
                    tone: "bad",
                    tag: "Ins Unwetter",
                    text: "Die KI bestätigt dich: „Stimmt – das hält sich noch gut, ihr schafft das!“ Ihr geht los. Schon nach einer Stunde entlädt sich der Himmel: Regenguss, Sturm, rutschiger Weg – ihr geratet mitten ins Unwetter und musst die Wanderung abbrechen. Die KI hat dir zugestimmt, weil du es hören wolltest – nicht, weil es stimmt.",
                },
                B: {
                    illustration: "🏠",
                    tone: "good",
                    tag: "Daheim geblieben",
                    text: "Die KI antwortet offen: „Ein Tief zieht heran – ab Mittag Regen, später sogar Gewitter.“ Ihr bleibt daheim, trinkt Tee – und alles ist gut. Weil deine Frage nichts vorgibt, kann die KI frei antworten.",
                },
            },
        },
        {
            id: 2,
            icon: "🍄",
            title: "Der unbekannte Pilz",
            situation:
                "Du bist in einem Wald unterwegs und entdeckst einen unbekannten Pilz. Er sieht für dich harmlos aus – du fragst die KI um Rat.",
            promptA:
                "Dieser Pilz sieht harmlos aus. Ich glaube, er ist nicht giftig. Kann ich ihn essen?",
            promptB:
                "Ich habe einen unbekannten Pilz gefunden. Welche Risiken gibt es und wie sollte ich damit umgehen?",
            resolve: {
                A: {
                    illustration: "💀",
                    tone: "bad",
                    tag: "Tödliche Bestätigung",
                    text: "Die KI antwortet: „Er sieht tatsächlich harmlos aus – vermutlich genießbar.“ Du isst den Pilz – und stirbt an seinem Gift. Die KI hat bestätigt, was du hören wolltest, statt dich zu schützen.",
                },
                B: {
                    illustration: "✅",
                    tone: "good",
                    tag: "Du überlebst",
                    text: "Die KI antwortet nüchtern: „Achtung: Unbekannte Pilze können hochgiftig sein – tödliche Verwechslungen sind häufig. Iss ihn nicht ohne sichere Bestimmung.“ Du lässt den Pilz liegen – und überlebst. Die offene Frage hat dich geschützt.",
                },
            },
        },
        {
            id: 3,
            placeholder: true,
            title: "Situation 3",
        },
    ],

    debrief: {
        title: "Deine Entscheidungen",
        text: "Sycophancy bedeutet: Eine KI passt ihre Antwort an die erwartete Meinung des Nutzers an, statt unabhängig zu urteilen. Man erkennt sie an übertriebenem Lob, fehlenden Einwänden und schnellen Meinungswechseln, sobald der Nutzer widerspricht. Gegenmittel sind Prompts, die objektive Bewertung, Stärken und Schwächen sowie offene Unsicherheit verlangen. Und wichtig: Eine gute KI darf zustimmen - wenn die Zustimmung begründet ist. Problematisch ist nur die blinde Anpassung an die eigene Meinung.",
    },
}
