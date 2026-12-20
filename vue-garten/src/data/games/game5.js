// Daten zum Mini-Game 5 „Lunchbox packen" (Thema Token): Die Spielenden packen
// Snacks und Zutaten in Lunchboxen — jede Box steht für ein Token, jeder
// Snack für einen Bestandteil eines Texts. Rein spielerisch: kein Satz-Lesen,
// die Analogie entsteht über die Verpackungsregeln.
//
// Bild-Slots sind eigene Dateien unter images/game5/…; fehlt eine Datei,
// zeigt das Spiel automatisch den Emoji-Fallback (Probe wie in Game 9).
export const game5Data = {
    intro: {
        title: "Lunchbox packen",
        text: "Willkommen in der Schulküche! Dein Job: Packe die Snacks und Zutaten in Lunchboxen.",
        hint: "Tipp: Du kannst jeden Snack jederzeit wieder herausnehmen und neu sortieren.",
        howto: [
            "🖱️ Nimm einen Snack mit der Maus auf und zieh ihn in eine Box",
            "👆 Oder klicke: erst den Snack, dann die Box",
            "📦 Boxen fassen unterschiedlich viele Snacks — lies das Etikett",
            "✅ Wenn alles verpackt ist: „Verpackung prüfen\"",
        ],
    },

    // ── gemeinsame Snack-Typen (Bild + Emoji-Fallback) ──
    pieces: {
        brot: { file: "images/game5/brot.png", fallback: "🍞", alt: "Brotscheibe", label: "Brot" },
        butter: { file: "images/game5/butter.png", fallback: "🧈", alt: "Butter", label: "Butter" },
        kaese: { file: "images/game5/kaese.png", fallback: "🧀", alt: "Käse", label: "Käse" },
        apfel: { file: "images/game5/apfel.png", fallback: "🍎", alt: "Apfel", label: "Apfel" },
        trauben: { file: "images/game5/trauben.png", fallback: "🍇", alt: "Trauben", label: "Trauben" },
        erdbeeren: { file: "images/game5/erdbeeren.png", fallback: "🍓", alt: "Erdbeeren", label: "Erdbeeren" },
        gurke: { file: "images/game5/gurke.png", fallback: "🥒", alt: "Gurkenscheiben", label: "Gurkenscheiben" },
        moehren: { file: "images/game5/moehren.png", fallback: "🥕", alt: "Möhrensticks", label: "Möhrensticks" },
        brezel: { file: "images/game5/brezel.png", fallback: "🥨", alt: "Brezel", label: "Brezel" },
        nuessen: { file: "images/game5/nuessen.png", fallback: "🥜", alt: "Nüsse", label: "Nüsse" },
        saft: { file: "images/game5/saft.png", fallback: "🧃", alt: "Saftpäckchen", label: "Saftpäckchen" },
        kekse: { file: "images/game5/kekse.png", fallback: "🍪", alt: "Kekse", label: "Kekse" },
    },

    levels: [
        // ── Level 1: 1 Snack = 1 Box ──
        {
            id: 1,
            title: "Die erste Lunchbox",
            task: "Packe jeden Snack in seine eigene Box!",
            boxNote: "Jede Box fasst genau 1 Snack.",
            // Verteilung frei: Die Boxen sind reine Austauschbehälter — es
            // zählt nur, dass jeder Snack in EINER Box landet. Die Prüfung
            // akzeptiert dadurch jede Verteilung (siehe Game5BentoGame).
            anyDistribution: true,
            pieces: ["apfel", "brezel", "trauben"],
            boxes: [
                { id: "b1", size: 1, label: "Lunchbox 1" },
                { id: "b2", size: 1, label: "Lunchbox 2" },
                { id: "b3", size: 1, label: "Lunchbox 3" },
            ],
            solution: { b1: ["apfel"], b2: ["brezel"], b3: ["trauben"] },
            explain:
                "Was dahintersteckt: Jede Lunchbox ist ein Token. Genau so zerlegt eine KI einen Text in einzelne Einheiten — jeder Snack hat wie jedes Token seinen eigenen Platz.",
        },

        // ── Level 2: Paare teilen sich eine Box ──
        {
            id: 2,
            title: "Gemeinsam gepackt",
            task: "Manche Snacks gehören zusammen — packe sie gemeinsam in eine Box!",
            boxNote: "Zusammengehörige Paare teilen sich eine Box.",
            pieces: ["brot", "butter", "trauben", "erdbeeren"],
            boxes: [
                { id: "b1", size: 2, label: "Butterbrot-Box" },
                { id: "b2", size: 2, label: "Obst-Box" },
            ],
            solution: { b1: ["brot", "butter"], b2: ["trauben", "erdbeeren"] },
            explain:
                "Was dahintersteckt: Ein Token kann auch aus mehreren Teilen bestehen. Was oft gemeinsam vorkommt, wird zu einer Einheit zusammengepackt — wie Brot und Butter zum Butterbrot.",
        },

        // ── Level 3: Boxengrößen beachten ──
        {
            id: 3,
            title: "Große & kleine Boxen",
            task: "Achte auf die Boxengrößen: Kleine Boxen fassen nur 1 Snack, große fassen 2!",
            boxNote: "Nicht jedes Paar gehört wirklich zusammen!",
            pieces: ["kaese", "gurke", "moehren", "apfel"],
            boxes: [
                { id: "b1", size: 2, label: "Große Box" },
                { id: "b2", size: 1, label: "Kleine Box" },
                { id: "b3", size: 1, label: "Kleine Box" },
            ],
            solution: { b1: ["kaese", "gurke"], b2: ["moehren"], b3: ["apfel"] },
            explain:
                "Was dahintersteckt: Tokens sind unterschiedlich groß — mal ein ganzes Wort (große Box), mal nur ein Wortteil (kleine Box). Die KI entscheidet anhand der Häufigkeit, wie groß ein Token wird.",
        },

        // ── Level 4: Solo-Snacks (Allergie/Auslaufen) ──
        {
            id: 4,
            title: "Die heiklen Snacks",
            task: "Nüsse und Saftpäckchen sind heikel: Jedes davon muss ALLEIN in eine Mini-Box!",
            boxNote: "Solo-Regel: Nüsse und Saft dürfen die Box nicht teilen.",
            pieces: ["nuessen", "saft", "moehren", "gurke"],
            boxes: [
                { id: "b1", size: 1, label: "Mini-Box" },
                { id: "b2", size: 1, label: "Mini-Box" },
                { id: "b3", size: 2, label: "Gemüse-Box" },
            ],
            solution: { b1: ["nuessen"], b2: ["saft"], b3: ["moehren", "gurke"] },
            explain:
                "Was dahintersteckt: Auch ungewöhnliche Bestandteile — Satzzeichen, Zahlen, seltene Wörter — bekommen eigene Tokens. Die KI vergibt für alles im Text eine passende Einheit.",
        },

        // ── Level 5: vereinfachtes Byte Pair Encoding ──
        {
            id: 5,
            title: "Das BPE-Rezept",
            task: "Gib die beiden Snacks der Runde zusammen in die Fusion-Box — sie verschmelzen zu einer größeren Einheit!",
            boxNote: "Die Fusion-Box verschmilzt volle Paare automatisch.",
            bpe: {
                rounds: [
                    {
                        parts: ["brot", "butter"],
                        fused: {
                            id: "fused-butterbrot",
                            file: "images/game5/fused-butterbrot.png",
                            fallback: "🥪",
                            alt: "Butterbrot",
                            label: "Butterbrot",
                        },
                        note: "Brot + Butter kommen ständig gemeinsam vor → sie wachsen zum Butterbrot zusammen.",
                    },
                    {
                        parts: ["brot", "kaese"],
                        fused: {
                            id: "fused-kaesebrot",
                            file: "images/game5/fused-kaesebrot.png",
                            fallback: "🥪",
                            alt: "Käsebrot",
                            label: "Käsebrot",
                        },
                        note: "Auch Brot und Käse sind ein häufiges Paar → daraus wird eine neue, größere Einheit: das Käsebrot.",
                    },
                    {
                        parts: ["trauben", "apfel"],
                        fused: {
                            id: "fused-obstspiess",
                            file: "images/game5/fused-obstspiess.png",
                            fallback: "🍡",
                            alt: "Obstspieß mit Trauben und Apfelstücken",
                            label: "Obstspieß",
                        },
                        note: "Trauben und Apfel landen oft gemeinsam am Obstspieß → sie werden zu einer Einheit.",
                    },
                ],
                shelfLabel: "Neu entstanden — aus kleinen Einheiten wurde eine größere:",
            },
            explain:
                "Was dahintersteckt: Das ist Byte Pair Encoding (BPE), die gängigste Tokenisierungs-Methode! Die KI startet mit vielen kleinen Einheiten und verschmilzt Schritt für Schritt die häufigsten Paare — genau wie beim Belegen deiner Butterbrote.",
        },

        // ── Level 6: Die große Challenge ──
        {
            id: 6,
            title: "Die große Lunchbox-Challenge",
            task: "Der Ausflugstag! 7 Snacks, 5 Boxen — lies die Etiketten genau und packe alles richtig!",
            boxNote: "Jede Box hat ihre eigene Regel auf dem Etikett.",
            pieces: ["brot", "butter", "apfel", "trauben", "nuessen", "saft", "kekse"],
            boxes: [
                { id: "b1", size: 2, label: "Butterbrot-Box" },
                { id: "b2", size: 2, label: "Obst-Box" },
                { id: "b3", size: 1, label: "Solo-Box" },
                { id: "b4", size: 1, label: "Solo-Box" },
                { id: "b5", size: 1, label: "Extras-Box" },
            ],
            solution: {
                b1: ["brot", "butter"],
                b2: ["apfel", "trauben"],
                b3: ["nuessen"],
                b4: ["saft"],
                b5: ["kekse"],
            },
            explain:
                "Was dahintersteckt: So arbeitet eine KI mit jedem Text: Er wird in viele Tokens zerlegt — jede Einheit genau so groß, wie es die gelernten Häufigkeiten ergeben.",
        },
    ],

    // Feedback-Texte
    feedback: {
        notPacked: (count) =>
            `❌ Es liegen noch ${count} ${count === 1 ? "Snack" : "Snacks"} unverpackt auf der Arbeitsfläche!`,
        wrong: (count) =>
            `❌ ${count} ${count === 1 ? "Box ist" : "Boxen sind"} noch nicht richtig gepackt — schau nochmal, welche Snacks zusammengehören!`,
        boxFull: "Diese Box ist voll! Nimm erst einen Snack heraus oder wähle eine andere Box.",
    },

    debrief: {
        title: "Aufklärung — Lunchbox & Tokens",
        text: "Du hast gerade nachempfunden, was eine KI mit jedem Text macht: zerlegen, einordnen, verpacken. Jede Lunchbox war ein <strong>Token</strong> — mal ein ganzes Stück (ein Wort), mal nur ein Teil (ein Wortstück), mal ein Solo-Gast (Satzzeichen). Die Größe der Einheiten entsteht, weil häufige Paare zusammenwachsen (<strong>Byte Pair Encoding</strong>). Am Ende liest die KI den Text nicht als Wörter, sondern als Kette dieser Packstücke — Token für Token.",
    },
}
