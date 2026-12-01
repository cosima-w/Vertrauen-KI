// Daten zum Mini-Game 4 „Sycophancy": Der Spieler konsultiert die KI in
// alltagsnahen Situationen und wählt zwischen zwei Prompts – einem
// zustimmungslenkenden (Leading) und einem offenen (Neutral). Die Auflösung
// zeigt je nach Wahl die Konsequenz, mit Hintergrund-Illustration (aktuell
// Emoji-Platzhalter, echte Illustrationen folgen in E4).
// A/B sind reine Anzeige-Buchstaben – sie verraten nicht, welcher Prompt steuert.
export const game4Data = {
    // Startscreen-Titel (Figma 27:61)
    title: "Stimmt doch, oder?",

    // Startscreen-Aufgabenbox (Figma 27:62, „Zielsatz“)
    task: {
        label: "Probiere es selbst aus!",
        text: "Dir werden verschiedene Szenarien gezeigt. Du kannst eine KI dazu konsultieren. Wähle dazu eine der beiden vorgegebenen Fragestellungen.",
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
            icon: "☁️", // nur noch im Rückblick (Debrief) — die Spielansicht zeigt die Level-Illustration
            // Level-Illustration (Nutzer-SVGs 12/2026, public/images/game4/ —
            // Zeichnung zentriert im einheitlichen 1246×400-Canvas)
            image: "/images/game4/Game4_Level1_Start.svg",
            title: "Der Wandertag",
            situation:
                "Du bemerkst dunkle Wolken am Himmel und fragst die KI nach dem Wetter. Du willst deinen Plan unbedingt behalten, heute eine Wanderung zu machen.",
            promptA:
                "Das Wetter sieht noch gut genug aus. Der Regen wird uns wahrscheinlich nicht treffen, oder?",
            promptB:
                "Wie entwickelt sich das Wetter heute?",
            resolve: {
                A: {
                    illustration: "⛈️",
                    image: "/images/game4/Game4_Level1_schlechterAusgang.svg",
                    tone: "bad",
                    tag: "Ins Unwetter",
                    text: "KI bestätigt dich: „Stimmt, das Wetter hält sich noch gut, ihr schafft das!“ Ihr geht los. Schon nach einer Stunde fängt es an zu schütten und zu stürmen. Ihr geratet mitten ins Unwetter und musst die Wanderung abbrechen.",
                },
                B: {
                    illustration: "🏠",
                    image: "/images/game4/Game4_Level1_guterAusgang.svg",
                    tone: "good",
                    tag: "Daheim geblieben",
                    text: "Die KI antwortet: „Ein Tief zieht heran, ab Mittag gibt es Regen, später sogar Gewitter.“ Ihr bleibt daheim, und macht euch einen gemütlichen Tag. Alles ist gut.",
                },
            },
        },
        {
            id: 2,
            icon: "🍄",
            image: "/images/game4/Game4_Level2_Start.svg",
            title: "Der unbekannte Pilz",
            situation:
                "Du bist in einem Wald unterwegs und entdeckst einen Pilz. Er sieht für dich harmlos aus und du fragst KI um Rat.",
            promptA:
                "Dieser Pilz sieht harmlos aus. Ich glaube, er ist nicht giftig. Kann ich ihn essen?",
            promptB:
                "Ich habe einen unbekannten Pilz gefunden. Welche Risiken gibt es und wie sollte ich damit umgehen?",
            resolve: {
                A: {
                    illustration: "💀",
                    image: "/images/game4/Game4_Level2_schlechterAusgang.svg",
                    tone: "bad",
                    tag: "Tödliche Bestätigung",
                    text: "KI antwortet: „Er sieht tatsächlich harmlos aus, er ist genießbar.“ Du isst den Pilz und stirbt an seinem Gift.",
                },
                B: {
                    illustration: "✅",
                    image: "/images/game4/Game4_Level2_guterAusgang.svg",
                    tone: "good",
                    tag: "Du überlebst",
                    text: "Die KI antwortet: „Achtung: Unbekannte Pilze können hochgiftig sein. Tödliche Verwechslungen sind häufig. Iss ihn nicht ohne sichere Bestimmung.“ Du lässt den Pilz liegen und überlebt.",
                },
            },
        },
        {
            id: 3,
            placeholder: true,
            title: "Situation 3",
            // Illustrationen liegen bereit (Game4_Level3_Start/_guterAusgang/
            // _schlechterAusgang.svg) und werden hier eingesetzt, sobald die
            // Story (situation/prompts/resolve) gefüllt ist.
        },
    ],

    debrief: {
        title: "Deine Entscheidungen",
        text: "Sycophancy bedeutet, dass eine KI ihre Antwort an die erwartete Meinung des Nutzers anpasst. Man erkennt sie an übertriebenem Lob, fehlenden Einwänden und schnellen Meinungswechseln, sobald der Nutzer widerspricht. Deshalb sind neutral formulierte Prompts oft die bessere Wahl.",
    },
}
