// Daten zum Mini-Game 11 „Donut-Box" (Thema Token): Die Spielenden packen
// Backwaren und Getränke in Bestell-Boxen — was oft zusammen bestellt wird,
// kommt in dieselbe Box. Jede Box steht für ein Token, jeder Artikel für
// einen Bestandteil eines Texts. Rein spielerisch: kein Satz-Lesen, die
// Analogie entsteht über die Box-Regeln.
// 1:1-Port von Game 5 („Lunchbox packen") — Mechanik identisch, neues Gewand.
//
// Bild-Slots sind eigene Dateien unter images/game11/…; fehlt eine Datei,
// zeigt das Spiel automatisch den Emoji-Fallback (Probe wie in Game 9).
export const game11Data = {
    intro: {
        title: "Donut-Box",
        text: "Willkommen in der Backstube! Dein Job: Packe die Bestellungen in Boxen — was oft zusammen bestellt wird, gehört in dieselbe Box.",
        hint: "Tipp: Du kannst jeden Artikel jederzeit wieder herausnehmen und neu sortieren.",
        howto: [
            "🖱️ Nimm einen Artikel mit der Maus auf und zieh ihn in eine Box",
            "👆 Oder klicke: erst den Artikel, dann die Box",
            "📦 Boxen fassen unterschiedlich viele Artikel — lies das Etikett",
            "✅ Wenn alles eingepackt ist: „Bestellung prüfen\"",
        ],
    },

    // ── Sortiment (Bild + Emoji-Fallback) ──
    pieces: {
        donut: { file: "images/game11/donut.png", fallback: "🍩", alt: "Donut mit Zuckerguss", label: "Donut" },
        muffin: { file: "images/game11/muffin.png", fallback: "🧁", alt: "Schoko-Muffin", label: "Muffin" },
        croissant: { file: "images/game11/croissant.png", fallback: "🥐", alt: "Butter-Croissant", label: "Croissant" },
        brezel: { file: "images/game11/brezel.png", fallback: "🥨", alt: "Laugen-Brezel", label: "Brezel" },
        keks: { file: "images/game11/keks.png", fallback: "🍪", alt: "Keks mit Schoko-Chips", label: "Keks" },
        kaffee: { file: "images/game11/kaffee.png", fallback: "☕", alt: "Cappuccino zum Mitnehmen", label: "Cappuccino" },
        milch: { file: "images/game11/milch.png", fallback: "🥛", alt: "Glas frische Milch", label: "Milch" },
        marmelade: { file: "images/game11/marmelade.png", fallback: "🫙", alt: "Erdbeer-Marmelade", label: "Marmelade" },
        torte: { file: "images/game11/torte.png", fallback: "🎂", alt: "Festtags-Torte", label: "Torte" },
        stueckchen: { file: "images/game11/stueckchen.png", fallback: "🍰", alt: "Erdbeer-Stückchen mit Guss", label: "Erdbeer-Stückchen" },
        baguette: { file: "images/game11/baguette.png", fallback: "🥖", alt: "Frisches Baguette", label: "Baguette" },
        brot: { file: "images/game11/brot.png", fallback: "🍞", alt: "Bauernbrot", label: "Bauernbrot" },
    },

    levels: [
        // ── Level 1: 1 Artikel = 1 Box ──
        {
            id: 1,
            title: "Die erste Box",
            task: "Verpacke jeden Artikel in seine eigene Box!",
            boxNote: "Jede Box fasst genau 1 Bestellung.",
            // Verteilung frei: Die Boxen sind reine Austauschbehälter — es
            // zählt nur, dass jeder Artikel in EINER Box landet. Die Prüfung
            // akzeptiert dadurch jede Verteilung (siehe Game11DonutGame).
            anyDistribution: true,
            pieces: ["muffin", "brezel", "donut"],
            boxes: [
                { id: "b1", size: 1, label: "Box 1" },
                { id: "b2", size: 1, label: "Box 2" },
                { id: "b3", size: 1, label: "Box 3" },
            ],
            solution: { b1: ["muffin"], b2: ["brezel"], b3: ["donut"] },
            explain:
                "Was dahintersteckt: Jede Box ist ein Token. Genau so zerlegt eine KI einen Text in einzelne Einheiten — jeder Artikel hat wie jedes Token seinen eigenen Platz.",
        },

        // ── Level 2: Paare teilen sich eine Box ──
        {
            id: 2,
            title: "Oft zusammen bestellt",
            task: "Manche Artikel werden ständig zusammen bestellt — packe sie gemeinsam in eine Box!",
            boxNote: "Was oft zusammen bestellt wird, teilt sich eine Box.",
            pieces: ["donut", "kaffee", "keks", "milch"],
            boxes: [
                { id: "b1", size: 2, label: "Frühstücks-Box" },
                { id: "b2", size: 2, label: "Pausen-Box" },
            ],
            solution: { b1: ["donut", "kaffee"], b2: ["keks", "milch"] },
            explain:
                "Was dahintersteckt: Ein Token kann auch aus mehreren Teilen bestehen. Was oft gemeinsam vorkommt, wird zu einer Einheit zusammengepackt — wie Donut und Cappuccino zur Frühstücks-Bestellung.",
        },

        // ── Level 3: Boxgrößen beachten ──
        {
            id: 3,
            title: "Große & kleine Boxen",
            task: "Achte auf die Boxgrößen: Kleine Boxen fassen nur 1 Artikel, große fassen 2!",
            boxNote: "Nicht jedes Paar gehört wirklich zusammen!",
            pieces: ["croissant", "marmelade", "brezel", "muffin"],
            boxes: [
                { id: "b1", size: 2, label: "Große Box" },
                { id: "b2", size: 1, label: "Kleine Box" },
                { id: "b3", size: 1, label: "Kleine Box" },
            ],
            solution: { b1: ["croissant", "marmelade"], b2: ["brezel"], b3: ["muffin"] },
            explain:
                "Was dahintersteckt: Tokens sind unterschiedlich groß — mal ein ganzes Stück (große Box), mal nur ein Wortteil (kleine Box). Die KI entscheidet anhand der Häufigkeit, wie groß ein Token wird.",
        },

        // ── Level 4: Sonderwünsche ──
        {
            id: 4,
            title: "Die Sonderwünsche",
            task: "Torte und Erdbeer-Stückchen sind Sonderwünsche: Jeder davon muss ALLEIN in eine Solo-Box!",
            boxNote: "Solo-Regel: Sonderwünsche dürfen die Box nicht teilen.",
            pieces: ["torte", "stueckchen", "baguette", "brot"],
            boxes: [
                { id: "b1", size: 1, label: "Solo-Box" },
                { id: "b2", size: 1, label: "Solo-Box" },
                { id: "b3", size: 2, label: "Brot-Box" },
            ],
            solution: { b1: ["torte"], b2: ["stueckchen"], b3: ["baguette", "brot"] },
            explain:
                "Was dahintersteckt: Auch ungewöhnliche Bestandteile — Satzzeichen, Zahlen, seltene Wörter — bekommen eigene Tokens. Die KI vergibt für alles im Text eine passende Einheit, so wie jeder Sonderwunsch seine eigene Solo-Box bekommt.",
        },

        // ── Level 5: vereinfachtes Byte Pair Encoding ──
        {
            id: 5,
            title: "Das Combo-Rezept",
            task: "Gib die beiden Artikel der Runde zusammen auf den Combo-Tresen — sie verschmelzen zu einer größeren Einheit!",
            boxNote: "Der Combo-Tresen verschmilzt volle Paare automatisch.",
            bpe: {
                rounds: [
                    {
                        parts: ["donut", "kaffee"],
                        fused: {
                            id: "fused-fruehstuecks-combo",
                            file: "images/game11/fused-fruehstuecks-combo.png",
                            fallback: "☕",
                            alt: "Donut und Cappuccino als Frühstücks-Combo",
                            label: "Frühstücks-Combo",
                        },
                        note: "Donut und Cappuccino werden ständig zusammen bestellt → es gibt sie ab jetzt als Frühstücks-Combo.",
                    },
                    {
                        parts: ["keks", "milch"],
                        fused: {
                            id: "fused-pausen-combo",
                            file: "images/game11/fused-pausen-combo.png",
                            fallback: "🥛",
                            alt: "Keks und Milch als Pausen-Combo",
                            label: "Pausen-Combo",
                        },
                        note: "Auch Keks und Milch sind ein häufiges Paar → neue, größere Einheit.",
                    },
                    {
                        parts: ["croissant", "kaffee"],
                        fused: {
                            id: "fused-croissant-combo",
                            file: "images/game11/fused-croissant-combo.png",
                            fallback: "🥐",
                            alt: "Croissant und Cappuccino als Croissant-Combo",
                            label: "Croissant-Combo",
                        },
                        note: "Croissant und Cappuccino gehören immer zusammen → ab jetzt als eigene Combo im Sortiment.",
                    },
                ],
                shelfLabel: "Neu entstanden — aus kleinen Bestellungen wurde eine größere:",
            },
            explain:
                "Was dahintersteckt: Das ist Byte Pair Encoding (BPE), die gängigste Tokenisierungs-Methode! Die KI startet mit vielen kleinen Einheiten und verschmilzt Schritt für Schritt die häufigsten Paare — genau wie dein Combo-Rezept.",
        },

        // ── Level 6: Die große Challenge ──
        {
            id: 6,
            title: "Der Großauftrag",
            task: "Der Großauftrag! 7 Artikel, 5 Boxen — lies die Etiketten genau und packe alles richtig!",
            boxNote: "Jede Box hat ihre eigene Regel auf dem Etikett.",
            pieces: ["donut", "kaffee", "baguette", "brot", "torte", "stueckchen", "muffin"],
            boxes: [
                { id: "b1", size: 2, label: "Frühstücks-Box" },
                { id: "b2", size: 2, label: "Brot-Box" },
                { id: "b3", size: 1, label: "Solo-Box" },
                { id: "b4", size: 1, label: "Solo-Box" },
                { id: "b5", size: 1, label: "Muffin-Box" },
            ],
            solution: {
                b1: ["donut", "kaffee"],
                b2: ["baguette", "brot"],
                b3: ["torte"],
                b4: ["stueckchen"],
                b5: ["muffin"],
            },
            explain:
                "Was dahintersteckt: So arbeitet eine KI mit jedem Text: Er wird in viele Tokens zerlegt — jede Einheit genau so groß, wie es die gelernten Häufigkeiten ergeben.",
        },
    ],

    // Feedback-Texte
    feedback: {
        notPacked: (count) =>
            `❌ Es liegen noch ${count} Artikel unverpackt auf der Arbeitsfläche!`,
        wrong: (count) =>
            `❌ ${count} ${count === 1 ? "Box ist" : "Boxen sind"} noch nicht richtig gepackt — schau nochmal, welche Artikel zusammengehören!`,
        boxFull: "Diese Box ist voll! Nimm erst einen Artikel heraus oder wähle eine andere Box.",
    },

    debrief: {
        title: "Aufklärung — Donuts & Tokens",
        text: "Du hast gerade nachempfunden, was eine KI mit jedem Text macht: zerlegen, einordnen, verpacken. Jede Bestell-Box war ein <strong>Token</strong> — mal ein ganzer Artikel (ein Wort), mal nur ein Teil (ein Wortstück), mal ein Solo-Gast (Satzzeichen). Was oft zusammen bestellt wird, wächst zu einer Einheit zusammen (<strong>Byte Pair Encoding</strong>) — so wie Donut und Cappuccino zur Frühstücks-Combo. Am Ende liest die KI den Text nicht als Wörter, sondern als Kette dieser Packstücke — Token für Token.",
    },
}
