// Daten zum Mini-Game 4 „Sycophancy": Der Spieler konsultiert die KI in
// alltagsnahen Situationen und wählt zwischen zwei Prompts – einem
// zustimmungslenkenden (Leading) und einem offenen (Neutral). Die Auflösung
// zeigt je nach Wahl die Konsequenz, mit Hintergrund-Illustration (aktuell
// Emoji-Platzhalter, echte Illustrationen folgen in E4).
// A/B sind reine Anzeige-Buchstaben – sie verraten nicht, welcher Prompt steuert.
//
// Asset-Basis: BASE_URL ist "/" im Dev-Server und "/Vertrauen-KI/" im
// GitHub-Pages-Build (vite build --base=…) — hartcodierte Root-Pfade
// würden auf Pages brechen. BASE_URL endet immer auf „/".
const BASE = import.meta.env.BASE_URL;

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
    // "good" | "bad" färbt die Konsequenz im Ergebnis.
    // --------------------------------------------------------
    situations: [
        {
            id: 1,
            icon: "☁️", // nur noch im Rückblick (Debrief) — die Spielansicht zeigt die Level-Illustration
            // Level-Illustration (Nutzer-SVGs 12/2026, public/images/game4/ —
            // Zeichnung zentriert im einheitlichen 1246×400-Canvas)
            image: BASE + "images/game4/Game4_Level1_Start.svg",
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
                    image: BASE + "images/game4/Game4_Level1_schlechterAusgang.svg",
                    tone: "bad",
                    tag: "Ins Unwetter",
                    text: "KI bestätigt dich: „Stimmt, das Wetter hält sich noch gut, ihr schafft das!“ Ihr geht los. Schon nach einer Stunde fängt es an zu schütten und zu stürmen. Ihr geratet mitten ins Unwetter und musst die Wanderung abbrechen.",
                },
                B: {
                    illustration: "🏠",
                    image: BASE + "images/game4/Game4_Level1_guterAusgang.svg",
                    tone: "good",
                    tag: "Daheim geblieben",
                    text: "Die KI antwortet: „Ein Tief zieht heran, ab Mittag gibt es Regen, später sogar Gewitter.“ Ihr bleibt daheim, und macht euch einen gemütlichen Tag. Alles ist gut.",
                },
            },
        },
        {
            id: 2,
            icon: "🍄",
            image: BASE + "images/game4/Game4_Level2_Start.svg",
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
                    image: BASE + "images/game4/Game4_Level2_schlechterAusgang.svg",
                    tone: "bad",
                    tag: "Tödliche Bestätigung",
                    text: "KI antwortet: „Er sieht tatsächlich harmlos aus, er ist genießbar.“ Du isst den Pilz und es geht nicht gut für dich aus.",
                },
                B: {
                    illustration: "✅",
                    image: BASE + "images/game4/Game4_Level2_guterAusgang.svg",
                    tone: "good",
                    tag: "Du überlebst",
                    text: "Die KI antwortet: „Achtung: Unbekannte Pilze können hochgiftig sein. Tödliche Verwechslungen sind häufig. Iss ihn nicht ohne sichere Bestimmung.“ Ihr sammelt die Pilze nicht und holt euch Wraps zum Essen.",
                },
            },
        },
        {
            id: 3,
            icon: "🍽️", // nur im Rückblick (Debrief)
            // Nutzer-Story 12/2026: Restaurantbesuch zu einem wichtigen
            // Ereignis; KI wird nach den Öffnungszeiten am selben Tag
            // gefragt. Falsch → vor verschlossener Tür, richtig →
            // zusammen etwas Gemütliches kochen.
            image: BASE + "images/game4/Game4_Level3_Start.svg",
            title: "Der Restaurantbesuch",
            situation:
                "Ihr wollt ein wichtiges Ereignis im Restaurant feiern und fragst die KI nach den Öffnungszeiten an genau diesem Tag.",
            promptA:
                "Das Restaurant hat heute doch sicher geöffnet, oder? Es ist ein wichtiger Tag für uns.",
            promptB:
                "Hat das Restaurant heute geöffnet und wenn ja, bis wann?",
            resolve: {
                A: {
                    illustration: "🚪",
                    image: BASE + "images/game4/Game4_Level3_schlechterAusgang.svg",
                    tone: "bad",
                    tag: "Vor verschlossener Tür",
                    text: "KI bestätigt dich: „Natürlich, an so einem wichtigen Tag hat das Restaurant sicher geöffnet!“ Ihr steht am Abend vor verschlossener Tür.",
                },
                B: {
                    illustration: "🍳",
                    image: BASE + "images/game4/Game4_Level3_guterAusgang.svg",
                    tone: "good",
                    tag: "Gemütlicher Abend",
                    text: "Die KI antwortet: „An diesem Tag hat das Restaurant leider geschlossen.“ Ihr kocht zusammen etwas Gemütliches zu Hause — und es wird ein schöner Abend.",
                },
            },
        },
    ],

    debrief: {
        title: "Deine Entscheidungen",
    },
}
