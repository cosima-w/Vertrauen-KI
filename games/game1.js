// ============================================================
// GAME 1 – Token für Token (Token-Prediction-Game)
//
// Die KI-Antwort entsteht Schritt für Schritt. Der Spieler
// sieht pro Schritt nur die Wahrscheinlichkeiten der möglichen
// nächsten Tokens, wählt eine Option und sieht danach die
// Auflösung: Welche Wörter steckten dahinter und welches
// Token wurde in die Antwort eingesetzt?
//
// Lernziel: Verstehen, wie Sprachmodelle Token für Token
// generieren, welche Rolle Wahrscheinlichkeiten spielen und
// wie plausibel klingende Halluzinationen entstehen können.
// ============================================================

const game1 = {
    title: "Token für Token",

    intro: {
        title: "Baue die KI-Antwort Token für Token auf",
        text: `
            Eine KI schreibt Texte, indem sie Token für Token die jeweils
            wahrscheinlich klingende Fortsetzung wählt. Heute bist du das
            Modell: Du siehst nur die Wahrscheinlichkeiten, nicht die Wörter.
            Wähle eine Option – die Auflösung zeigt, was dahintersteckte.
        `
    },

    rounds: [

        // ----------------------------------------------------
        // Runde 1 – Apfel im Wasser (Grundmechanik)
        // ----------------------------------------------------
        {
            icon: "🍎",
            prompt: "Was passiert, wenn man einen Apfel ins Wasser legt?",
            seed: "Ein Apfel",
            takeaway: "Das Modell setzt seine Antwort Schritt für Schritt aus der jeweils wahrscheinlichsten Fortsetzung zusammen – ohne zu prüfen, ob das Ergebnis inhaltlich stimmt.",
            steps: [
                {
                    options: [
                        { word: "schwimmt", p: 55 },
                        { word: "treibt", p: 25 },
                        { word: "schwebt", p: 15 },
                        { word: "sinkt", p: 5 }
                    ],
                    learn: "Das Modell berechnet für jedes mögliche nächste Token eine Wahrscheinlichkeit. Die Wörter dahinter bleiben verborgen – du siehst erstmal nur die Prozentwerte."
                },
                {
                    options: [
                        { word: "auf dem Wasser", p: 50 },
                        { word: "an der Oberfläche", p: 30 },
                        { word: "obenauf", p: 15 },
                        { word: "auf den Grund", p: 5 }
                    ],
                    learn: "Hohe Wahrscheinlichkeit heißt: Diese Wortfolge kam in den Trainingsdaten sehr häufig vor. Sie sagt nichts darüber aus, ob der Inhalt stimmt."
                },
                {
                    options: [
                        { word: ", weil er leichter ist als Wasser", p: 45 },
                        { word: ", da seine Dichte geringer ist", p: 30 },
                        { word: ", weil in ihm Luft steckt", p: 20 },
                        { word: ", obwohl er eigentlich schwer aussieht", p: 5 }
                    ],
                    learn: "Jede Auswahl verändert die Antwort. Das Modell prüft dabei nicht, ob das Ergebnis physikalisch korrekt ist – es fügt nur die wahrscheinlichste Fortsetzung an."
                }
            ]
        },


        // ----------------------------------------------------
        // Runde 2 – Halluzination (plausibel, aber falsch)
        // ----------------------------------------------------
        {
            icon: "🍏",
            prompt: "Wie entdeckte Isaac Newton die Schwerkraft?",
            seed: "Isaac Newton",
            takeaway: "Plausibel klingende Details können trotzdem falsch sein. Das Modell erzählt bekannte Geschichten gern nach – selbst wenn sie nicht stimmen.",
            steps: [
                {
                    options: [
                        { word: "erkannte", p: 45 },
                        { word: "beschrieb", p: 30 },
                        { word: "entdeckte", p: 20 },
                        { word: "träumte", p: 5 }
                    ],
                    learn: "Auch hier bestimmt allein der Kontext die Wahrscheinlichkeiten. Nach ‚Isaac Newton' folgen in Trainingstexten besonders oft Verben wie ‚erkannte'."
                },
                {
                    options: [
                        { word: "den Zusammenhang", p: 40 },
                        { word: "die Gravitation", p: 35 },
                        { word: "das Prinzip", p: 20 },
                        { word: "einen Apfelkuchen", p: 5 }
                    ],
                    learn: "Selbst unwahrscheinliche Tokens haben eine Chance größer als null. Wählt man sie, entstehen absurde Sätze – die Verteilung erlaubt das."
                },
                {
                    options: [
                        { word: ", als ein Apfel vom Baum fiel", p: 50 },
                        { word: ", während er im Garten saß", p: 30 },
                        { word: ", nachdem er eine Kerze beobachtet hatte", p: 15 },
                        { word: ", obwohl er nie einen Apfel berührte", p: 5 }
                    ],
                    learn: "Das Modell verknüpft bekannte Bausteine miteinander. Es weiß nicht, was wirklich passiert ist – es setzt wahrscheinliche Teile zusammen."
                },
                {
                    options: [
                        { word: ". Der Apfel soll ihn dabei am Kopf getroffen haben", p: 50 },
                        { word: ". Danach veröffentlichte er sein Gravitationsgesetz", p: 30 },
                        { word: ". In späteren Schriften vertiefte er diese Idee", p: 15 },
                        { word: ". Im selben Jahr erfand er auch das Telefon", p: 5 }
                    ],
                    warn: true,
                    learn: "Vorsicht: Der Apfel hat Newton laut Überlieferung nicht wirklich am Kopf getroffen – diese populäre Geschichte ist eine Legende. Das Modell erzählt sie trotzdem, weil sie in sehr vielen Texten steht. Genau so entstehen Halluzinationen: plausibel klingende, aber falsche Aussagen."
                }
            ]
        },


        // ----------------------------------------------------
        // Runde 3 – Kreativität (seltene Tokens ändern den Stil)
        // ----------------------------------------------------
        {
            icon: "🌿",
            prompt: "Schreibe einen Satz über einen Garten.",
            seed: "Der Garten",
            takeaway: "Kleine Wahrscheinlichkeiten sind nicht falsch – sie machen Antworten nur unerwartet. Kreativ-Werkzeuge nutzen genau das gezielt aus.",
            steps: [
                {
                    options: [
                        { word: "blüht", p: 45 },
                        { word: "liegt", p: 30 },
                        { word: "erstrahlt", p: 15 },
                        { word: "flüstert", p: 10 }
                    ],
                    learn: "Wahrscheinliche Wörter geben sachliche Antworten – seltene Wörter machen sie poetisch. Beides ist erlaubt, der Kontext entscheidet über die Verteilung."
                },
                {
                    options: [
                        { word: "mitten in der Stadt", p: 35 },
                        { word: "hinter dem alten Haus", p: 30 },
                        { word: "jeden Morgen im ersten Licht", p: 20 },
                        { word: "zwischen den Zeilen", p: 15 }
                    ],
                    learn: "Die Verteilung gleicht sich an: Nach einem ungewöhnlichen Wort sind viele Fortsetzungen fast gleich wahrscheinlich. Je unsicherer das Modell, desto flacher die Verteilung."
                },
                {
                    options: [
                        { word: ", als wäre er ein gut gehütetes Geheimnis", p: 35 },
                        { word: "und jeder findet dort eine Pause", p: 30 },
                        { word: ", obwohl ihn kaum jemand bemerkt", p: 20 },
                        { word: "und erzählt den Passanten Geschichten", p: 15 }
                    ],
                    learn: "Vergleiche deine Antwort mit der eines Mitstreiters: dieselbe Frage, dieselben Wahrscheinlichkeiten – und trotzdem völlig unterschiedliche Sätze."
                }
            ]
        }

    ],  // Ende rounds

    // --------------------------------------------------------
    // Spielzustand
    // --------------------------------------------------------
    learningMode: false,
    currentRound: 0,
    currentStep: 0,
    revealed: false,
    chosen: null,
    newTokenKey: null,
    roundPicks: [],
    topPicks: 0,

    start() {
        this.learningMode = false;
        this.currentRound = 0;
        this.topPicks = 0;
        this.roundPicks = [];
        this.newTokenKey = null;
        this.showIntro();
    },

    totalSteps() {
        return this.rounds.reduce((sum, r) => sum + r.steps.length, 0);
    },

    startRounds() {
        this.currentRound = 0;
        this.startRound();
    },

    startRound() {
        this.currentStep = 0;
        this.revealed = false;
        this.chosen = null;
        this.newTokenKey = null;
        this.roundPicks[this.currentRound] = [];
        this.showGameStep();
    },

    nextRound() {
        this.currentRound++;
        this.startRound();
    },


    showIntro() {
        const container = document.getElementById("game1-container");
        if (!container) {
            console.error("game1-container wurde nicht gefunden.");
            return;
        }

        container.innerHTML = `
            <div class="game-screen game1-intro">
                <div class="game-icon">🤖</div>
                <h2>${this.intro.title}</h2>
                <p class="game1-intro-text">${this.intro.text}</p>
                <p class="game1-intro-hint">
                    Tipp: Über den Lernmodus-Knopf bekommst du nach jeder Wahl eine
                    kurze Erklärung, was gerade im Modell passiert.
                </p>
                <button class="game-button" type="button"
                    onclick="game1.startRounds()">Starten</button>
            </div>
        `;
    },

    toggleLearning() {
        this.learningMode = !this.learningMode;
        this.newTokenKey = null;
        this.showGameStep();
    },

    buildAnswer(round, picks) {
        let text = round.seed;
        picks.forEach(pick => {
            const word = pick.option.word.trim();
            text += (/^[.,!?]/.test(word) ? "" : " ") + word;
        });
        if (!/[.!?]$/.test(text)) text += ".";
        return text;
    },

    showGameStep() {
        const container = document.getElementById("game1-container");
        if (!container) return;

        const round = this.rounds[this.currentRound];
        const step = round.steps[this.currentStep];
        const letters = ["A", "B", "C", "D", "E"];
        const maxP = Math.max(...step.options.map(option => option.p));

        const stepsBefore = this.rounds
            .slice(0, this.currentRound)
            .reduce((sum, r) => sum + r.steps.length, 0);
        const number = stepsBefore + this.currentStep + 1;
        const total = this.totalSteps();

        // Bisherige Antwort als Chips aufbauen.
        let chips = `<span class="token-chip token-seed">${round.seed}</span>`;
        const picksSoFar = this.roundPicks[this.currentRound] || [];
        const filled = this.revealed ? this.currentStep + 1 : this.currentStep;
        for (let si = 0; si < filled; si++) {
            const key = this.currentRound + "-" + si;
            const isNew = key === this.newTokenKey;
            chips += `<span class="token-chip${isNew ? " token-chip-new" : ""}">${picksSoFar[si].option.word.trim()}</span>`;
        }
        if (!this.revealed) {
            chips += `<span class="token-cursor"></span>`;
        }

        // Optionskarten – vor der Wahl nur Buchstabe + Wahrscheinlichkeit.
        const optionsHtml = step.options.map((option, index) => {
            const isChosen = this.revealed && index === this.chosen;
            const isTop = option.p === maxP;
            const classes = ["token-option"];
            if (this.revealed) {
                classes.push("revealed");
                if (isChosen) classes.push("selected"); else classes.push("dimmed");
                if (isTop) classes.push("top");
            }
            const letterSize = this.revealed ? " small" : "";
            const slotContent = this.revealed
                ? `<span class="token-word">${option.word.trim()}</span>`
                : `<span class="token-word token-hidden">Wort verborgen</span>`;

            return `
                <button class="${classes.join(" ")}" type="button"
                    ${this.revealed ? "disabled" : ""}
                    onclick="game1.choose(${index})">
                    <span class="token-option-head">
                        <span class="token-letter${letterSize}">${letters[index]}</span>
                        <span class="token-prob">${option.p}&nbsp;%</span>
                    </span>
                    <span class="token-prob-bar">
                        <span class="token-prob-fill" style="width:${option.p}%;"></span>
                    </span>
                    <span class="token-slot">${slotContent}</span>
                </button>
            `;
        }).join("");


        // Lernkasten und Hinweise nach der Auflösung.
        let learnHtml = "";
        if (this.revealed) {
            if (this.learningMode) {
                learnHtml = `
                    <div class="token-learn-box${step.warn ? " warn" : ""}">
                        <strong>💡 Lernmoment</strong>
                        ${step.learn}
                    </div>
                `;
            } else {
                learnHtml = `
                    <button class="game1-learn-hint" type="button"
                        onclick="game1.toggleLearning()">
                        💡 Erklärung anzeigen (Lernmodus aktivieren)
                    </button>
                `;
            }
            if (step.options[this.chosen].p <= 10) {
                learnHtml += `
                    <div class="token-rare-hint">
                        ⚡ Sehr unwahrscheinliche Wahl – seltene Tokens lenken die
                        Antwort in unerwartete Richtungen.
                    </div>
                `;
            }
        }

        const questionText = this.revealed
            ? "Auflösung – dein gewähltes Token wurde in die Antwort eingesetzt."
            : "Welches Token setzt du als Nächstes ein?";

        const footerHtml = this.revealed
            ? `<button class="game-button" type="button" onclick="game1.nextStep()">Weiter</button>`
            : "";

        container.innerHTML = `
            <div class="game-screen game1-step">
                <div class="game1-header-row">
                    <div class="game-progress">
                        Token ${number} von ${total} · Runde ${this.currentRound + 1}/${this.rounds.length}
                    </div>
                    <button class="game1-learn-toggle${this.learningMode ? " on" : ""}" type="button"
                        onclick="game1.toggleLearning()">
                        💡 Lernmodus: ${this.learningMode ? "AN" : "AUS"}
                    </button>
                </div>

                <div class="token-prompt-card">
                    <div class="token-prompt-label">Prompt</div>
                    <p class="token-prompt-text">${round.icon} ${round.prompt}</p>
                </div>

                <div class="token-answer-card">
                    <div class="token-answer-label">KI-Antwort</div>
                    <div class="token-chips">${chips}</div>
                </div>

                <p class="token-choice-question">${questionText}</p>

                <div class="token-options">${optionsHtml}</div>

                ${learnHtml}

                ${footerHtml}
            </div>
        `;
    },


    choose(optionIndex) {
        if (this.revealed) return;

        const round = this.rounds[this.currentRound];
        const step = round.steps[this.currentStep];
        const maxP = Math.max(...step.options.map(option => option.p));
        const topOption = step.options.find(option => option.p === maxP);
        const option = step.options[optionIndex];

        this.chosen = optionIndex;
        this.revealed = true;
        this.newTokenKey = this.currentRound + "-" + this.currentStep;

        this.roundPicks[this.currentRound].push({
            index: optionIndex,
            option: option,
            maxP: maxP,
            topWord: topOption.word.trim()
        });

        if (option.p === maxP) {
            this.topPicks++;
        }

        this.showGameStep();
    },

    nextStep() {
        this.revealed = false;
        this.chosen = null;
        this.newTokenKey = null;
        this.currentStep++;

        const round = this.rounds[this.currentRound];

        if (this.currentStep < round.steps.length) {
            this.showGameStep();
        } else {
            this.showRoundSummary();
        }
    },

    showRoundSummary() {
        const container = document.getElementById("game1-container");
        if (!container) return;

        const round = this.rounds[this.currentRound];
        const picks = this.roundPicks[this.currentRound];
        const answer = this.buildAnswer(round, picks);
        const last = this.currentRound === this.rounds.length - 1;

        const rows = picks.map((pick, si) => {
            const offTop = pick.option.p !== pick.maxP;
            return `
                <div class="token-summary-row${offTop ? " off-top" : ""}">
                    <span class="token-summary-step">${si + 1}</span>
                    <span class="token-summary-word">
                        ${pick.option.word.trim()}
                        ${offTop ? `<span class="token-summary-alt">Höchste Wahrscheinlichkeit wäre gewesen: „${pick.topWord}" (${pick.maxP} %)</span>` : ""}
                    </span>
                    <span class="token-summary-p">${pick.option.p} %</span>
                </div>
            `;
        }).join("");

        container.innerHTML = `
            <div class="game-screen game1-round-summary">
                <div class="game-icon">${round.icon}</div>
                <h2>Runde ${this.currentRound + 1} geschafft</h2>

                <p class="token-summary-answer">„${answer}“</p>

                <div class="token-summary-list">${rows}</div>

                <div class="token-learn-box">
                    <strong>💡 Merke dir</strong>
                    ${round.takeaway}
                </div>

                <button class="game-button" type="button"
                    onclick="game1.${last ? "showFinal" : "nextRound"}()">
                    ${last ? "Zum Ergebnis" : "Nächste Runde"}
                </button>
            </div>
        `;
    },

    showFinal() {
        const container = document.getElementById("game1-container");
        if (!container) return;

        const total = this.totalSteps();

        const answersHtml = this.rounds.map((round, ri) => {
            const picks = this.roundPicks[ri] || [];
            const answer = this.buildAnswer(round, picks);
            return `
                <div class="token-final-answer">
                    <div class="token-final-prompt">${round.icon} ${round.prompt}</div>
                    <div class="token-final-text">„${answer}“</div>
                </div>
            `;
        }).join("");

        const quote =
            this.topPicks >= Math.ceil(total * 0.7)
                ? "Du hast fast immer das wahrscheinlichste Token gewählt. Deine Antworten klingen dadurch sehr klassisch – so klingt ein Sprachmodell bei niedriger Temperatur."
                : this.topPicks >= Math.ceil(total * 0.4)
                    ? "Deine Mischung aus sicheren und gewagten Tokens zeigt: Die Wahrscheinlichkeiten steuern Stil und Inhalt einer Antwort – von sachlich bis poetisch."
                    : "Du hast oft gegen die Wahrscheinlichkeit entschieden. Genau so entstehen unerwartete, kreative Antworten – manchmal aber auch kompletter Unsinn.";

        container.innerHTML = `
            <div class="game-screen game1-final">
                <div class="game-icon">✅</div>
                <h2>Deine Antworten sind fertig</h2>

                ${answersHtml}

                <div class="token-final-stats">
                    Du hast <strong>${this.topPicks} von ${total}</strong> Mal das Token
                    mit der höchsten Wahrscheinlichkeit gewählt.
                </div>

                <p class="token-final-quote">${quote}</p>

                <div class="token-learn-box warn">
                    <strong>⚠️ Das Wichtigste</strong>
                    Eine hohe Wahrscheinlichkeit bedeutet nicht, dass eine Aussage wahr ist.
                    Sprachmodelle setzen fortlaufend das plausibelste Token ein – deshalb können
                    überzeugend klingende Fehler entstehen (Halluzinationen). Prüfe KI-Antworten
                    immer nach, bevor du sie weiterverwendest.
                </div>

                <button class="game-button" type="button"
                    onclick="game1.finish()">Abschließen</button>
            </div>
        `;
    },

    finish() {
        if (typeof completeCurrentGame === "function") {
            completeCurrentGame();
        }
    }
};