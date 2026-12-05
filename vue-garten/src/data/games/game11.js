// Daten zum Mini-Game 11 „Pralinen-Manufaktur" (Thema Token): Die Spielenden
// packen Pralinen und Zutaten in Präsent-Schachteln — jedes Fach steht für
// ein Token, jede Praline/Zutat für einen Bestandteil eines Texts. Rein
// spielerisch: kein Satz-Lesen, die Analogie entsteht über die Fach-Regeln.
// 1:1-Port von Game 5 (Sushi-Bento) — Mechanik identisch, neues Gewand.
//
// Bild-Slots sind eigene Dateien unter images/game11/…; fehlt eine Datei,
// zeigt das Spiel automatisch den Emoji-Fallback (Probe wie in Game 9).
export const game11Data = {
    intro: {
        title: "Pralinen-Manufaktur",
        text: "Willkommen in der Pralinen-Manufaktur! Dein Job: Verpacke die Pralinen und Zutaten in Präsent-Schachteln.",
        hint: "Tipp: Du kannst jede Praline jederzeit wieder herausnehmen und neu sortieren.",
        howto: [
            "🖱️ Nimm eine Praline mit der Maus auf und zieh sie in ein Fach",
            "👆 Oder klicke: erst die Praline, dann das Fach",
            "📦 Fächer fassen unterschiedlich viele Pralinen — lies das Etikett",
            "✅ Wenn alles verpackt ist: „Verpackung prüfen\"",
        ],
    },

    // ── gemeinsame Stück-Typen (Bild + Emoji-Fallback) ──
    pieces: {
        schoko: { file: "images/game11/schoko.png", fallback: "🍫", alt: "Schokoladenkern", label: "Schokoladenkern" },
        trueffel: { file: "images/game11/trueffel.png", fallback: "🟤", alt: "Schoko-Trüffel", label: "Schoko-Trüffel" },
        nougat: { file: "images/game11/nougat.png", fallback: "🟫", alt: "Nougat-Würfel", label: "Nougat-Würfel" },
        marzipan: { file: "images/game11/marzipan.png", fallback: "🟨", alt: "Marzipan-Raute", label: "Marzipan-Raute" },
        krokant: { file: "images/game11/krokant.png", fallback: "🌰", alt: "Haselnuss-Krokant", label: "Haselnuss-Krokant" },
        erdbeere: { file: "images/game11/erdbeere.png", fallback: "🍓", alt: "Erdbeer-Creme", label: "Erdbeer-Creme" },
        karamell: { file: "images/game11/karamell.png", fallback: "🟠", alt: "Karamellkern", label: "Karamellkern" },
        kokos: { file: "images/game11/kokos.png", fallback: "⚪", alt: "Kokoskugel", label: "Kokoskugel" },
        likoer: { file: "images/game11/likoer.png", fallback: "🍒", alt: "Likörkugel", label: "Likörkugel" },
        guss: { file: "images/game11/guss.png", fallback: "🥣", alt: "Schoko-Guss-Schälchen", label: "Schoko-Guss" },
        zuckerrose: { file: "images/game11/zuckerrose.png", fallback: "🌸", alt: "Zuckerröschen", label: "Zuckerröschen" },
        silber: { file: "images/game11/silberperlen.png", fallback: "✨", alt: "Silber-Dragées", label: "Silber-Dragées" },
    },

    levels: [
        // ── Level 1: 1 Praline = 1 Fach ──
        {
            id: 1,
            title: "Die erste Schachtel",
            task: "Verpacke jede Praline in ihr eigenes Fach!",
            boxNote: "Jedes Fach fasst genau 1 Praline.",
            // Verteilung frei: Die Fächer sind reine Austauschbehälter — es
            // zählt nur, dass jede Praline in EINEM Fach landet. Die Prüfung
            // akzeptiert dadurch jede Verteilung (siehe Game11KonfektGame).
            anyDistribution: true,
            pieces: ["trueffel", "kokos", "likoer"],
            boxes: [
                { id: "b1", size: 1, label: "Fach 1" },
                { id: "b2", size: 1, label: "Fach 2" },
                { id: "b3", size: 1, label: "Fach 3" },
            ],
            solution: { b1: ["trueffel"], b2: ["kokos"], b3: ["likoer"] },
            explain:
                "Was dahintersteckt: Jedes Fach ist ein Token. Genau so zerlegt eine KI einen Text in einzelne Einheiten — jede Praline hat wie jedes Token ihren eigenen Platz.",
        },

        // ── Level 2: Paare teilen sich ein Fach ──
        {
            id: 2,
            title: "Gemeinsam verpackt",
            task: "Manche Zutaten gehören zusammen in eine Praline — verpacke sie gemeinsam!",
            boxNote: "Zusammengehörige Paare teilen sich ein Fach.",
            pieces: ["erdbeere", "schoko", "krokant", "guss"],
            boxes: [
                { id: "b1", size: 2, label: "Erdbeer-Fach" },
                { id: "b2", size: 2, label: "Krokant-Fach" },
            ],
            solution: { b1: ["erdbeere", "schoko"], b2: ["krokant", "guss"] },
            explain:
                "Was dahintersteckt: Ein Token kann auch aus mehreren Teilen bestehen. Was oft gemeinsam vorkommt, wird zu einer Einheit zusammengepackt — wie Erdbeer-Creme und Schokolade zur Erdbeer-Praline.",
        },

        // ── Level 3: Fachgrößen beachten ──
        {
            id: 3,
            title: "Große & kleine Fächer",
            task: "Achte auf die Fachgrößen: Kleine Fächer fassen nur 1 Praline, große fassen 2!",
            boxNote: "Nicht jedes Paar gehört wirklich zusammen!",
            pieces: ["nougat", "schoko", "marzipan", "kokos"],
            boxes: [
                { id: "b1", size: 2, label: "Großes Fach" },
                { id: "b2", size: 1, label: "Kleines Fach" },
                { id: "b3", size: 1, label: "Kleines Fach" },
            ],
            solution: { b1: ["nougat", "schoko"], b2: ["marzipan"], b3: ["kokos"] },
            explain:
                "Was dahintersteckt: Tokens sind unterschiedlich groß — mal ein ganzes Stück (großes Fach), mal nur ein Wortteil (kleines Fach). Die KI entscheidet anhand der Häufigkeit, wie groß ein Token wird.",
        },

        // ── Level 4: Spezialregeln für Deko ──
        {
            id: 4,
            title: "Die schwierigen Zutaten",
            task: "Zuckerröschen und Silber-Dragées sind Deko: Jedes davon muss ALLEIN in ein Mini-Fach!",
            boxNote: "Solo-Regel: Zuckerröschen und Silber-Dragées dürfen das Fach nicht teilen.",
            pieces: ["zuckerrose", "silber", "kokos", "likoer"],
            boxes: [
                { id: "b1", size: 1, label: "Mini-Fach" },
                { id: "b2", size: 1, label: "Mini-Fach" },
                { id: "b3", size: 2, label: "Kugel-Fach" },
            ],
            solution: { b1: ["zuckerrose"], b2: ["silber"], b3: ["kokos", "likoer"] },
            explain:
                "Was dahintersteckt: Auch ungewöhnliche Bestandteile — Satzzeichen, Zahlen, seltene Wörter — bekommen eigene Tokens. Die KI vergibt für alles im Text eine passende Einheit, so wie die Deko ihr eigenes Mini-Fach bekommt.",
        },

        // ── Level 5: vereinfachtes Byte Pair Encoding ──
        {
            id: 5,
            title: "Das Konfekt-Rezept",
            task: "Gib die beiden Zutaten der Runde zusammen in die Fusion-Wanne — sie verschmelzen zu einer größeren Einheit!",
            boxNote: "Die Fusion-Wanne verschmilzt volle Paare automatisch.",
            bpe: {
                rounds: [
                    {
                        parts: ["erdbeere", "schoko"],
                        fused: {
                            id: "fused-erdbeer-praline",
                            file: "images/game11/fused-erdbeer-praline.png",
                            fallback: "🍓",
                            alt: "Erdbeer-Praline mit Schokoladenüberzug",
                            label: "Erdbeer-Praline",
                        },
                        note: "Erdbeer-Creme und Schokolade kommen ständig gemeinsam vor → sie wachsen zur Erdbeer-Praline zusammen.",
                    },
                    {
                        parts: ["krokant", "guss"],
                        fused: {
                            id: "fused-krokant-ecke",
                            file: "images/game11/fused-krokant-ecke.png",
                            fallback: "🌰",
                            alt: "Krokant-Ecke mit Schoko-Guss",
                            label: "Krokant-Ecke",
                        },
                        note: "Auch Haselnuss-Krokant und Schoko-Guss sind ein häufiges Paar → neue, größere Einheit.",
                    },
                    {
                        parts: ["marzipan", "schoko"],
                        fused: {
                            id: "fused-marzipan-brot",
                            file: "images/game11/fused-marzipan-brot.png",
                            fallback: "🟨",
                            alt: "Marzipan-Brot mit Schokoladenhülle",
                            label: "Marzipan-Brot",
                        },
                        note: "Marzipan und Schokolade gehören immer zusammen → das Marzipan-Brot wird zur eigenen Einheit.",
                    },
                ],
                shelfLabel: "Neu entstanden — aus kleinen Einheiten wurde eine größere:",
            },
            explain:
                "Was dahintersteckt: Das ist Byte Pair Encoding (BPE), die gängigste Tokenisierungs-Methode! Die KI startet mit vielen kleinen Einheiten und verschmilzt Schritt für Schritt die häufigsten Paare — genau wie dein Konfekt-Rezept.",
        },

        // ── Level 6: Die große Challenge ──
        {
            id: 6,
            title: "Die große Konfekt-Challenge",
            task: "Der Großauftrag! 7 Zutaten, 5 Fächer — lies die Etiketten genau und packe alles richtig!",
            boxNote: "Jedes Fach hat seine eigene Regel auf dem Etikett.",
            pieces: ["erdbeere", "schoko", "kokos", "likoer", "zuckerrose", "silber", "nougat"],
            boxes: [
                { id: "b1", size: 2, label: "Erdbeer-Fach" },
                { id: "b2", size: 2, label: "Kugel-Fach" },
                { id: "b3", size: 1, label: "Solo-Fach" },
                { id: "b4", size: 1, label: "Solo-Fach" },
                { id: "b5", size: 1, label: "Nougat-Fach" },
            ],
            solution: {
                b1: ["erdbeere", "schoko"],
                b2: ["kokos", "likoer"],
                b3: ["zuckerrose"],
                b4: ["silber"],
                b5: ["nougat"],
            },
            explain:
                "Was dahintersteckt: So arbeitet eine KI mit jedem Text: Er wird in viele Tokens zerlegt — jede Einheit genau so groß, wie es die gelernten Häufigkeiten ergeben.",
        },
    ],

    // Feedback-Texte
    feedback: {
        notPacked: (count) =>
            `❌ Es liegen noch ${count} ${count === 1 ? "Praline" : "Pralinen"} unverpackt auf der Arbeitsfläche!`,
        wrong: (count) =>
            `❌ ${count} ${count === 1 ? "Fach ist" : "Fächer sind"} noch nicht richtig gepackt — schau nochmal, welche Teile zusammengehören!`,
        boxFull: "Dieses Fach ist voll! Nimm erst eine Praline heraus oder wähle ein anderes Fach.",
    },

    debrief: {
        title: "Aufklärung — Pralinen & Tokens",
        text: "Du hast gerade nachempfunden, was eine KI mit jedem Text macht: zerlegen, einordnen, verpacken. Jedes Pralinen-Fach war ein <strong>Token</strong> — mal eine ganze Praline (ein Wort), mal nur ein Teil (ein Wortstück), mal ein Solo-Gast (Satzzeichen). Die Größe der Einheiten entsteht, weil häufige Paare zusammenwachsen (<strong>Byte Pair Encoding</strong>). Am Ende liest die KI den Text nicht als Wörter, sondern als Kette dieser Packstücke — Token für Token.",
    },
}
