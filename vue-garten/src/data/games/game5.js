// Daten zum Mini-Game 5 „Sushi-Bento" (Thema Token): Die Spielenden packen
// Sushi-Stücke und Zutaten in Bento-Verpackungen — jede Verpackung steht für
// ein Token, jedes Stück für einen Bestandteil eines Texts. Rein spielerisch:
// kein Satz-Lesen, die Analogie entsteht über die Verpackungsregeln.
//
// Bild-Slots sind eigene Dateien unter images/game5/…; fehlt eine Datei,
// zeigt das Spiel automatisch den Emoji-Fallback (Probe wie in Game 9).
export const game5Data = {
    intro: {
        title: "Sushi-Bento",
        text: "Willkommen in der Sushi-Küche! Dein Job: Verpacke die Sushi-Stücke und Zutaten in Bento-Boxen.",
        hint: "Tipp: Du kannst jedes Stück jederzeit wieder herausnehmen und neu sortieren.",
        howto: [
            "🖱️ Nimm ein Stück mit der Maus auf und zieh es in eine Box",
            "👆 Oder klicke: erst das Stück, dann die Box",
            "📦 Boxen fassen unterschiedlich viele Stücke — lies das Etikett",
            "✅ Wenn alles verpackt ist: „Verpackung prüfen\"",
        ],
    },
    STORAGE_KEY: "game5-bento-progress",

    // ── gemeinsame Stück-Typen (Bild + Emoji-Fallback) ──
    pieces: {
        lachs: { file: "images/game5/sushi-lachs.png", fallback: "🍣", alt: "Sushi mit Lachs", label: "Lachs-Sushi" },
        reis: { file: "images/game5/sushi-reis.png", fallback: "🍚", alt: "Sushireis", label: "Reis" },
        onigiri: { file: "images/game5/onigiri.png", fallback: "🍙", alt: "Onigiri", label: "Onigiri" },
        maki: { file: "images/game5/maki.png", fallback: "🍥", alt: "Maki-Rolle", label: "Maki" },
        tamago: { file: "images/game5/sushi-tamago.png", fallback: "🥚", alt: "Tamago-Omelett", label: "Tamago" },
        nori: { file: "images/game5/nori.png", fallback: "🌿", alt: "Nori-Algenblatt", label: "Nori-Blatt" },
        gurke: { file: "images/game5/sushi-gurke.png", fallback: "🥒", alt: "Gurken-Sushi", label: "Gurke" },
        thunfisch: { file: "images/game5/sushi-thunfisch.png", fallback: "🐟", alt: "Thunfisch", label: "Thunfisch" },
        tempura: { file: "images/game5/tempura.png", fallback: "🍤", alt: "Tempura", label: "Tempura" },
        wasabi: { file: "images/game5/wasabi.png", fallback: "🟢", alt: "Wasabi-Bällchen", label: "Wasabi" },
        ingwer: { file: "images/game5/ingwer.png", fallback: "🫚", alt: "Eingelegter Ingwer", label: "Ingwer" },
        soja: { file: "images/game5/soja.png", fallback: "🥣", alt: "Sojasauce-Schälchen", label: "Sojasauce" },
    },

    levels: [
        // ── Level 1: 1 Stück = 1 Box ──
        {
            id: 1,
            title: "Das erste Bento",
            task: "Verpacke jedes Sushi-Stück in seine eigene Box!",
            boxNote: "Jede Box fasst genau 1 Stück.",
            // Verteilung frei: Die Boxen sind reine Austauschbehälter — es
            // zählt nur, dass jedes Stück in EINER Box landet. Die Prüfung
            // akzeptiert dadurch jede Verteilung (siehe Game5BentoGame).
            anyDistribution: true,
            pieces: ["lachs", "onigiri", "maki"],
            boxes: [
                { id: "b1", size: 1, label: "Bento 1" },
                { id: "b2", size: 1, label: "Bento 2" },
                { id: "b3", size: 1, label: "Bento 3" },
            ],
            solution: { b1: ["lachs"], b2: ["onigiri"], b3: ["maki"] },
            explain:
                "Was dahintersteckt: Jede Verpackung ist ein Token. Genau so zerlegt eine KI einen Text in einzelne Einheiten — jedes Sushi-Stück hat wie jedes Token seinen eigenen Platz.",
        },

        // ── Level 2: Paare teilen sich eine Box ──
        {
            id: 2,
            title: "Gemeinsam verpackt",
            task: "Manche Zutaten gehören zusammen auf einen Bissen — verpacke sie gemeinsam!",
            boxNote: "Zusammengehörige Paare teilen sich eine Box.",
            pieces: ["lachs", "reis", "tamago", "nori"],
            boxes: [
                { id: "b1", size: 2, label: "Nigiri-Box" },
                { id: "b2", size: 2, label: "Maki-Box" },
            ],
            solution: { b1: ["lachs", "reis"], b2: ["tamago", "nori"] },
            explain:
                "Was dahintersteckt: Ein Token kann auch aus mehreren Teilen bestehen. Was oft gemeinsam vorkommt, wird zu einer Einheit zusammengepackt — wie Lachs und Reis zum Nigiri.",
        },

        // ── Level 3: Boxengrößen beachten ──
        {
            id: 3,
            title: "Große & kleine Fächer",
            task: "Achte auf die Fächergrößen: Kleine Boxen fassen nur 1 Stück, große fassen 2!",
            boxNote: "Nicht jedes Paar gehört wirklich zusammen!",
            pieces: ["tempura", "thunfisch", "gurke", "onigiri"],
            boxes: [
                { id: "b1", size: 2, label: "Große Box" },
                { id: "b2", size: 1, label: "Kleine Box" },
                { id: "b3", size: 1, label: "Kleine Box" },
            ],
            solution: { b1: ["tempura", "thunfisch"], b2: ["gurke"], b3: ["onigiri"] },
            explain:
                "Was dahintersteckt: Tokens sind unterschiedlich groß — mal ein ganzes Wort (große Box), mal nur ein Wortteil (kleine Box). Die KI entscheidet anhand der Häufigkeit, wie groß ein Token wird.",
        },

        // ── Level 4: Spezialregeln für ungewöhnliche Zutaten ──
        {
            id: 4,
            title: "Die schwierigen Zutaten",
            task: "Wasabi und Ingwer sind Spezialisten: Jedes davon muss ALLEIN in eine Mini-Box!",
            boxNote: "Solo-Regel: Wasabi und Ingwer dürfen die Box nicht teilen.",
            pieces: ["wasabi", "ingwer", "soja", "nori"],
            boxes: [
                { id: "b1", size: 1, label: "Mini-Box" },
                { id: "b2", size: 1, label: "Mini-Box" },
                { id: "b3", size: 2, label: "Beilagen-Box" },
            ],
            solution: { b1: ["wasabi"], b2: ["ingwer"], b3: ["soja", "nori"] },
            explain:
                "Was dahintersteckt: Auch ungewöhnliche Bestandteile — Satzzeichen, Zahlen, seltene Wörter — bekommen eigene Tokens. Die KI vergibt für alles im Text eine passende Einheit.",
        },

        // ── Level 5: vereinfachtes Byte Pair Encoding ──
        {
            id: 5,
            title: "Das BPE-Rezept",
            task: "Gib die beiden Zutaten der Runde zusammen in die Fusion-Box — sie verschmelzen zu einer größeren Einheit!",
            boxNote: "Die Fusion-Box verschmilzt volle Paare automatisch.",
            bpe: {
                rounds: [
                    {
                        parts: ["reis", "lachs"],
                        fused: {
                            id: "fused-nigiri",
                            file: "images/game5/fused-nigiri.png",
                            fallback: "🍣",
                            alt: "Nigiri Lachs mit Reis",
                            label: "Nigiri Lachs",
                        },
                        note: "Reis + Lachs kommen ständig gemeinsam vor → sie wachsen zu einem Nigiri zusammen.",
                    },
                    {
                        parts: ["tamago", "reis"],
                        fused: {
                            id: "fused-tamago-nigiri",
                            file: "images/game5/fused-tamago-nigiri.png",
                            fallback: "🍙",
                            alt: "Nigiri Tamago mit Reis",
                            label: "Nigiri Tamago",
                        },
                        note: "Auch Tamago und Reis sind ein häufiges Paar → neue, größere Einheit.",
                    },
                    {
                        parts: ["nori", "maki"],
                        fused: {
                            id: "fused-maki-roll",
                            file: "images/game5/fused-maki-roll.png",
                            fallback: "🍥",
                            alt: "Gewickelte Maki-Rolle",
                            label: "Maki-Rolle",
                        },
                        note: "Nori und Maki gehören immer zusammen → die Rolle wird zur eigenen Einheit.",
                    },
                ],
                shelfLabel: "Neu entstanden — aus kleinen Einheiten wurde eine größere:",
            },
            explain:
                "Was dahintersteckt: Das ist Byte Pair Encoding (BPE), die gängigste Tokenisierungs-Methode! Die KI startet mit vielen kleinen Einheiten und verschmilzt Schritt für Schritt die häufigsten Paare — genau wie dein Sushi-Rezept.",
        },

        // ── Level 6: Die große Challenge ──
        {
            id: 6,
            title: "Die große Sushi-Challenge",
            task: "Der Großauftrag! 7 Zutaten, 5 Boxen — lies die Etiketten genau und packe alles richtig!",
            boxNote: "Jede Box hat ihre eigene Regel auf dem Etikett.",
            pieces: ["lachs", "reis", "tamago", "gurke", "wasabi", "ingwer", "maki"],
            boxes: [
                { id: "b1", size: 2, label: "Nigiri-Box" },
                { id: "b2", size: 2, label: "Beilagen-Box" },
                { id: "b3", size: 1, label: "Solo-Box" },
                { id: "b4", size: 1, label: "Solo-Box" },
                { id: "b5", size: 1, label: "Rollen-Box" },
            ],
            solution: {
                b1: ["lachs", "reis"],
                b2: ["tamago", "gurke"],
                b3: ["wasabi"],
                b4: ["ingwer"],
                b5: ["maki"],
            },
            explain:
                "Was dahintersteckt: So arbeitet eine KI mit jedem Text: Er wird in viele Tokens zerlegt — jede Einheit genau so groß, wie es die gelernten Häufigkeiten ergeben.",
        },
    ],

    // Feedback-Texte
    feedback: {
        notPacked: (count) =>
            `❌ Es liegen noch ${count} ${count === 1 ? "Stück" : "Stücke"} unverpackt auf der Arbeitsfläche!`,
        wrong: (count) =>
            `❌ ${count} ${count === 1 ? "Box ist" : "Boxen sind"} noch nicht richtig gepackt — schau nochmal, welche Teile zusammengehören!`,
        boxFull: "Diese Box ist voll! Nimm erst ein Stück heraus oder wähle eine andere Box.",
    },

    debrief: {
        title: "Aufklärung — Sushi, Bento & Tokens",
        text: "Du hast gerade nachempfunden, was eine KI mit jedem Text macht: zerlegen, einordnen, verpacken. Jede Bento-Box war ein <strong>Token</strong> — mal ein ganzes Stück (ein Wort), mal nur ein Teil (ein Wortstück), mal ein Solo-Gast (Satzzeichen). Die Größe der Einheiten entsteht, weil häufige Paare zusammenwachsen (<strong>Byte Pair Encoding</strong>). Am Ende liest die KI den Text nicht als Wörter, sondern als Kette dieser Packstücke — Token für Token.",
    },
}
