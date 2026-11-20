// ============================================================
// GAME 5 – Sequenz („Was kommt als Nächstes?“)
//
// Kernbereich 5 – Ersatzspiel für den Quiz-Fallback.
//
// Leitidee: Mit einem Sprachmodell kommunizieren heißt, ihm
// ein Szenario zu geben, das es aufnimmt und in einen
// Startzustand bringt (Initialisierung) – und das es dann
// Schritt für Schritt weiterspinnt. Der Spieler schlüpft in
// die Modellrolle: Er sieht Sequenzen (Zahlenfolge,
// Zeitreihenfolge, Bildgeschichte) und wählt aus mehreren
// Fortsetzungsoptionen jeweils die wahrscheinlichste –
// sichtbar gemacht durch Prozentwerte.
//
// ABLAUF (5 Screens):
// – Intro: Szenario → Initialisierung → Fortsetzung
// – Runde 1: Zahlenfolge fortsetzen (3 Schritte, %-Optionen)
// – Runde 2: Chronologische Reihenfolge bringen (Kanzler)
// – Runde 3: Bildgeschichte weiterspinnen (2 Emoji-Schritte)
// – Reflexion: „Das Wichtigste“ + Gedankenimpulse
//    → Abschließen meldet completeCurrentGame(5)
//      (Badge „Entdecker 5“ aus topics.js).
//
// DEMO-HINWEIS: Alle Prozentwerte sind vereinfachte
// Beispielwerte – keine echten Modell-Wahrscheinlichkeiten.
//
// Lernziel: Sprachmodelle antworten nicht aus Wissen, sondern
// schreiben ein Szenario fort – jedes Token ist die jeweils
// wahrscheinlichste Fortsetzung aus Mustern der Trainingsdaten.
// Die wahrscheinlichste Fortsetzung ist nicht die einzige
// mögliche – und Vorhersage ist nicht Verstehen.
// ============================================================

const game5 = {
    title: "Was kommt als Nächstes?",

    demoNotice: "⚠️ Demo: Alle Prozentwerte sind vereinfachte Beispielwerte – keine echten Modell-Wahrscheinlichkeiten.",

    intro: {
        title: "Was kommt als Nächstes?",
        hint: "Ablauf: Zahlenfolge fortsetzen → Reihenfolge bringen → Bildgeschichte weiterspinnen → Reflexion."
    },

    // --------------------------------------------------------
    // RUNDE 1 – Zahlenfolge. sequence: Startfolge (Chips).
    // steps: pro Schritt die Optionen mit Prozentwerten
    // (Modell-Sicht). correct: Index der wahrscheinlichsten
    // Fortsetzung. explain: Auflösung nach dem Treffer.
    // --------------------------------------------------------
    numberRound: {
        sequence: ["1", "1", "2", "3", "5"],
        steps: [
            {
                options: [
                    { label: "7", pct: 15 },
                    { label: "8", pct: 70 },
                    { label: "9", pct: 8 },
                    { label: "6", pct: 7 }
                ],
                correct: 1,
                explain: "Fibonacci: Jede Zahl ist die Summe ihrer beiden Vorgänger – 3 + 5 = 8. Diese Folge kennt das Modell aus unzähligen Texten, deshalb ist 8 mit Abstand die wahrscheinlichste Fortsetzung."
            },
            {
                options: [
                    { label: "12", pct: 18 },
                    { label: "11", pct: 12 },
                    { label: "13", pct: 62 },
                    { label: "16", pct: 8 }
                ],
                correct: 2,
                explain: "Weiter im Muster: 5 + 8 = 13. Wie ein Modell stützt jeder Schritt die Vorhersage auf alles, was schon dasteht."
            },
            {
                options: [
                    { label: "21", pct: 58 },
                    { label: "24", pct: 20 },
                    { label: "18", pct: 14 },
                    { label: "34", pct: 8 }
                ],
                correct: 0,
                explain: "8 + 13 = 21. Fertig gesponnen: Aus fünf Startwerten wurde eine ganze Folge – Schritt für Schritt, immer die jeweils wahrscheinlichste Fortsetzung."
            }
        ]
    },

    // --------------------------------------------------------
    // RUNDE 2 – Chronologische Reihenfolge. Das Modell „kennt“
    // typische Abfolgen aus Millionen Texten. items ist bewusst
    // gemischt sortiert; correctOrder: erwartete Klickfolge
    // (Index in items: Adenauer, Schmidt, Kohl, Merkel).
    // --------------------------------------------------------
    timelineRound: {
        prompt: "Bring die Bundeskanzler in die richtige chronologische Reihenfolge (nach Amtsbeginn):",
        items: [
            { label: "Helmut Schmidt", years: "1974–1982" },
            { label: "Angela Merkel", years: "2005–2021" },
            { label: "Konrad Adenauer", years: "1949–1963" },
            { label: "Helmut Kohl", years: "1982–1998" }
        ],
        correctOrder: [2, 0, 3, 1],
        explain: "Kein Kalender steckt im Modell – nur die häufigste Abfolge aus Millionen Texten. Reihenfolgen wie diese sind gelernte Muster, genau wie die Wahrscheinlichkeit des nächsten Tokens.",
        wrongHint: "Die Reihenfolge stimmt noch nicht. Tipp: Wer führte die junge Bundesrepublik ab 1949 an – und wer trat erst 2005 an?"
    },

    // --------------------------------------------------------
    // RUNDE 3 – Bildgeschichte weiterspinnen (Emoji-Frames
    // statt Künstlerbildern, damit keine Bild-Assets nötig
    // sind). Der letzte Schritt zeigt: Die wahrscheinlichste
    // Fortsetzung ist nicht die einzige mögliche.
    // --------------------------------------------------------
    storyRound: {
        frames: ["🌱", "🌿", "🪴"],
        steps: [
            {
                options: [
                    { label: "🌵", pct: 14 },
                    { label: "🌳", pct: 68 },
                    { label: "💐", pct: 11 },
                    { label: "🍎", pct: 7 }
                ],
                correct: 1,
                explain: "Das Muster passt: Aus dem Setzling wächst ein Baum – 68 % machen 🌳 zur klar wahrscheinlichsten Fortsetzung der Geschichte."
            },
            {
                options: [
                    { label: "🪓", pct: 20 },
                    { label: "🌸", pct: 10 },
                    { label: "🌧️", pct: 15 },
                    { label: "🍎", pct: 55 }
                ],
                correct: 3,
                explain: "Ein reifer Baum trägt Früchte – 🍎 ist die wahrscheinlichste Fortsetzung. Aber Achtung: Sie ist nicht die einzige mögliche. Mit mehr „Kreativität“ (Temperatureinstellung) hätte das Modell auch anders weiterspinnen können."
            }
        ]
    },

    // --------------------------------------------------------
    // Reflexions-Impulse (Screen 5, aufklappbar).
    // --------------------------------------------------------
    impulses: [
        {
            title: "Was, wenn das Szenario neu ist?",
            text: "Auch dann wählt das Modell die wahrscheinlichste Fortsetzung – kombiniert aus ähnlichen Mustern der Trainingsdaten. Es kombiniert Bekanntes neu, statt wirklich Neues zu erfinden."
        },
        {
            title: "Sind die Prozente immer richtig?",
            text: "Nein. Führt das Muster der Trainingsdaten in die Irre, liegt das Modell zuversichtlich falsch – plausibel klingende Halluzinationen (siehe Game 1 und 2)."
        },
        {
            title: "Was heißt das fürs Prompten?",
            text: "Je klarer das Szenario – Kontext, Beispiele, gewünschtes Format – desto eindeutiger die Initialisierung und desto wahrscheinlicher eine nützliche Fortsetzung."
        }
    ],

    // --------------------------------------------------------
    // Zustand
    // --------------------------------------------------------
    numberStep: 0,
    numberChosen: [],
    timelinePicks: [],
    storyStep: 0,
    storyFrames: [],

    start() {
        this.restart();
    },

    restart() {
        this.numberStep = 0;
        this.numberChosen = [];
        this.timelinePicks = [];
        this.storyStep = 0;
        this.storyFrames = [];
        this.showIntro();
    },

    // --------------------------------------------------------
    // Screen 1: Intro.
    // --------------------------------------------------------
    showIntro() {
        const container = document.getElementById("game5-container");
        if (!container) return;

        container.innerHTML = `
            <div class="game-screen game5-intro">
                <div class="game-icon">🔮</div>
                <h2>${this.intro.title}</h2>

                <div class="seq-demo-notice">${this.demoNotice}</div>

                <p class="game5-intro-text">
                    Mit einem Sprachmodell reden heißt: ihm ein Szenario geben,
                    das es aufnimmt und in einen Startzustand bringt – und das
                    es dann Stück für Stück weiterspinnt. Heute bist du das
                    Modell: Wähle in jeder Runde die wahrscheinlichste
                    Fortsetzung.
                </p>

                <p class="game5-intro-hint">${this.intro.hint}</p>

                <button class="game-button" type="button"
                    onclick="game5.showNumberRound()">Sequenzen starten</button>
            </div>
        `;
    },

    // Kleine Hilfe: Kopfzeile mit Fortschritt + Zurück-Knopf.
    headerRow(label, backLabel, backMethod) {
        return `
                <div class="seq-header-row">
                    <span class="game-progress">${label}</span>
                    <button class="seq-back-button" type="button"
                        onclick="game5.${backMethod}">${backLabel}</button>
                </div>
        `;
    },

    // --------------------------------------------------------
    // Screen 2: Zahlenfolge fortsetzen (3 Schritte).
    // --------------------------------------------------------
    showNumberRound() {
        const container = document.getElementById("game5-container");
        if (!container) return;

        const round = this.numberRound;
        const step = round.steps[this.numberStep];
        const chips = [...round.sequence, ...this.numberChosen];

        const chipsHtml = chips.map(value => `
                    <span class="seq-chip">${value}</span>`).join("") + `
                    <span class="seq-chip placeholder">❓</span>`;

        const optionsHtml = step.options.map((option, index) => `
                    <button class="seq-option" type="button" id="seq-num-opt-${index}"
                        onclick="game5.pickNumber(${index})">
                        <span class="seq-option-label">${option.label}</span>
                        <span class="seq-pct">${option.pct}&nbsp;%</span>
                    </button>`).join("");

        container.innerHTML = `
            <div class="game-screen game5-numbers">
                ${this.headerRow("Screen 2 von 5 · Runde 1: Zahlenfolge", "← Intro", "showIntro()")}

                <div class="game-icon">🔢</div>
                <h2>Zahlenfolge fortsetzen</h2>

                <p class="game5-intro-hint">
                    Schritt ${this.numberStep + 1} von ${round.steps.length}:
                    Was ist die wahrscheinlichste nächste Zahl?
                </p>

                <div class="seq-sequence-strip">${chipsHtml}</div>
                <div class="seq-initialize-label">📋 Sequenz gelesen – Modell initialisiert.</div>

                <div class="seq-options" id="seq-number-options">${optionsHtml}</div>

                <div class="seq-feedback" id="seq-number-feedback"></div>
            </div>
        `;
    },

    pickNumber(index) {
        const round = this.numberRound;
        const step = round.steps[this.numberStep];
        const feedback = document.getElementById("seq-number-feedback");

        if (index !== step.correct) {
            const option = document.getElementById("seq-num-opt-" + index);
            if (option) {
                option.disabled = true;
                option.classList.add("wrong");
            }
            if (feedback) {
                feedback.innerHTML = `<p class="seq-hint-line">Nicht die wahrscheinlichste Fortsetzung. Tipp: Suche das Muster in den Unterschieden der Zahlen.</p>`;
            }
            return;
        }

        const correctOption = document.getElementById("seq-num-opt-" + index);
        if (correctOption) correctOption.classList.add("correct");

        this.numberChosen.push(step.options[step.correct].label);

        const optionsBox = document.getElementById("seq-number-options");
        if (optionsBox) {
            optionsBox.querySelectorAll(".seq-option").forEach(button => {
                button.disabled = true;
            });
        }

        const strip = document.querySelector("#game5-container .seq-sequence-strip");
        if (strip) {
            const chips = [...round.sequence, ...this.numberChosen];
            strip.innerHTML = chips.map(value => `
                    <span class="seq-chip">${value}</span>`).join("") + `
                    <span class="seq-chip placeholder">❓</span>`;
        }

        if (feedback) {
            const isLast = this.numberStep === round.steps.length - 1;
            const option = step.options[step.correct];
            feedback.innerHTML = `
                <div class="seq-resolution">
                    <strong>✅ ${option.label} – ${option.pct}&nbsp;%</strong>
                    ${step.explain}
                </div>
                <button class="game-button" type="button"
                    onclick="game5.nextNumberStep()">${isLast ? "Zur nächsten Runde" : "Nächster Schritt"}</button>
            `;
        }
    },

    nextNumberStep() {
        if (this.numberStep < this.numberRound.steps.length - 1) {
            this.numberStep += 1;
            this.showNumberRound();
        } else {
            this.showTimelineRound();
        }
    },

    // --------------------------------------------------------
    // Screen 3: Chronologische Reihenfolge bringen.
    // --------------------------------------------------------
    showTimelineRound() {
        const container = document.getElementById("game5-container");
        if (!container) return;

        container.innerHTML = `
            <div class="game-screen game5-timeline">
                ${this.headerRow("Screen 3 von 5 · Runde 2: Reihenfolge", "← Zahlenfolge", "showNumberRound()")}

                <div class="game-icon">📜</div>
                <h2>Die richtige Reihenfolge</h2>

                <p class="game5-intro-hint">${this.timelineRound.prompt}</p>

                <div class="seq-order-pool" id="seq-timeline-pool"></div>

                <div class="seq-initialize-label">Deine Reihenfolge:</div>
                <div class="seq-sequence-strip" id="seq-timeline-strip"></div>

                <div class="seq-feedback" id="seq-timeline-feedback"></div>
            </div>
        `;

        this.renderTimelineState();
    },

    renderTimelineState() {
        const round = this.timelineRound;
        const feedback = document.getElementById("seq-timeline-feedback");

        const poolHtml = round.items.map((item, index) => {
            const picked = this.timelinePicks.includes(index);
            return `
                <button class="seq-order-chip" type="button"
                    ${picked ? "disabled" : ""}
                    onclick="game5.pickTimeline(${index})">${item.label}</button>`;
        }).join("");

        const slotsHtml = this.timelinePicks.map(index => `
                <span class="seq-chip">${round.items[index].label}</span>`).join("");
        const emptySlots = Math.max(round.items.length - this.timelinePicks.length, 0);
        const slotPlaceholders = Array.from({ length: emptySlots }, (_, i) => `
                <span class="seq-chip placeholder">${i + 1}.</span>`).join("");

        const pool = document.getElementById("seq-timeline-pool");
        if (pool) pool.innerHTML = poolHtml;

        const strip = document.getElementById("seq-timeline-strip");
        if (strip) strip.innerHTML = slotsHtml + slotPlaceholders;

        if (feedback) {
            if (this.timelinePicks.length > 0 &&
                this.timelinePicks.length < round.items.length) {
                feedback.innerHTML = `
                    <button class="seq-mini-button" type="button"
                        onclick="game5.undoTimeline()">↩︎ Rückgängig</button>
                `;
            } else {
                feedback.innerHTML = "";
            }
        }
    },

    pickTimeline(index) {
        const round = this.timelineRound;
        if (this.timelinePicks.includes(index)) return;

        this.timelinePicks.push(index);
        this.renderTimelineState();

        if (this.timelinePicks.length === round.items.length) {
            this.checkTimeline();
        }
    },

    undoTimeline() {
        this.timelinePicks.pop();
        this.renderTimelineState();
    },

    resetTimeline() {
        this.timelinePicks = [];
        this.renderTimelineState();
    },

    checkTimeline() {
        const round = this.timelineRound;
        const feedback = document.getElementById("seq-timeline-feedback");
        if (!feedback) return;

        const isCorrect = round.correctOrder.every((expectedIndex, position) =>
            this.timelinePicks[position] === expectedIndex
        );

        if (!isCorrect) {
            feedback.innerHTML = `
                <div class="seq-hint-box">${round.wrongHint}</div>
                <button class="game-button" type="button"
                    onclick="game5.resetTimeline()">Erneut versuchen</button>
            `;
            return;
        }

        feedback.innerHTML = `
            <div class="seq-resolution">
                <strong>✅ Genau richtig!</strong>
                ${round.explain}
            </div>
            <button class="game-button" type="button"
                onclick="game5.showStoryRound()">Zur nächsten Runde</button>
        `;
    },

    // --------------------------------------------------------
    // Screen 4: Bildgeschichte weiterspinnen (2 Schritte).
    // --------------------------------------------------------
    showStoryRound() {
        const container = document.getElementById("game5-container");
        if (!container) return;

        const round = this.storyRound;
        const frames = this.storyFrames.length > 0
            ? this.storyFrames
            : round.frames;
        const step = round.steps[this.storyStep];

        const framesHtml = frames.map(frame => `
                    <span class="seq-chip seq-frame">${frame}</span>`).join("") + `
                    <span class="seq-chip placeholder seq-frame">❓</span>`;

        const optionsHtml = step.options.map((option, index) => `
                    <button class="seq-option" type="button" id="seq-story-opt-${index}"
                        onclick="game5.pickStory(${index})">
                        <span class="seq-option-label seq-frame">${option.label}</span>
                        <span class="seq-pct">${option.pct}&nbsp;%</span>
                    </button>`).join("");

        container.innerHTML = `
            <div class="game-screen game5-story">
                ${this.headerRow("Screen 4 von 5 · Runde 3: Bildgeschichte", "← Reihenfolge", "showTimelineRound()")}

                <div class="game-icon">📖</div>
                <h2>Bildgeschichte weiterspinnen</h2>

                <p class="game5-intro-hint">
                    Schritt ${this.storyStep + 1} von ${round.steps.length}:
                    Wie geht die Geschichte am wahrscheinlichsten weiter?
                </p>

                <div class="seq-sequence-strip">${framesHtml}</div>
                <div class="seq-initialize-label">📋 Geschichte gelesen – Modell initialisiert.</div>

                <div class="seq-options" id="seq-story-options">${optionsHtml}</div>

                <div class="seq-feedback" id="seq-story-feedback"></div>
            </div>
        `;
    },

    pickStory(index) {
        const round = this.storyRound;
        const step = round.steps[this.storyStep];
        const feedback = document.getElementById("seq-story-feedback");

        if (index !== step.correct) {
            const option = document.getElementById("seq-story-opt-" + index);
            if (option) {
                option.disabled = true;
                option.classList.add("wrong");
            }
            if (feedback) {
                feedback.innerHTML = `<p class="seq-hint-line">Nicht die wahrscheinlichste Fortsetzung. Tipp: Welche Option setzt die Geschichte am natürlichsten fort?</p>`;
            }
            return;
        }

        const correctOption = document.getElementById("seq-story-opt-" + index);
        if (correctOption) correctOption.classList.add("correct");

        const framesBefore = this.storyFrames.length > 0
            ? this.storyFrames
            : round.frames;
        this.storyFrames = [...framesBefore, step.options[step.correct].label];

        const optionsBox = document.getElementById("seq-story-options");
        if (optionsBox) {
            optionsBox.querySelectorAll(".seq-option").forEach(button => {
                button.disabled = true;
            });
        }

        const strip = document.querySelector("#game5-container .seq-sequence-strip");
        if (strip) {
            const framesHtml = this.storyFrames.map(frame => `
                    <span class="seq-chip seq-frame">${frame}</span>`).join("") + `
                    <span class="seq-chip placeholder seq-frame">❓</span>`;
            strip.innerHTML = framesHtml;
        }

        if (feedback) {
            const isLast = this.storyStep === round.steps.length - 1;
            const option = step.options[step.correct];
            feedback.innerHTML = `
                <div class="seq-resolution">
                    <strong>✅ ${option.label} – ${option.pct}&nbsp;%</strong>
                    ${step.explain}
                </div>
                <button class="game-button" type="button"
                    onclick="game5.nextStoryStep()">${isLast ? "Zur Reflexion" : "Nächster Schritt"}</button>
            `;
        }
    },

    nextStoryStep() {
        if (this.storyStep < this.storyRound.steps.length - 1) {
            this.storyStep += 1;
            this.showStoryRound();
        } else {
            this.showReflection();
        }
    },

    // --------------------------------------------------------
    // Screen 5: Reflexion – „Das Wichtigste“ + Impulse +
    // Abschluss (Badge „Entdecker 5“).
    // --------------------------------------------------------
    showReflection() {
        const container = document.getElementById("game5-container");
        if (!container) return;

        const impulsesHtml = this.impulses.map((impulse, index) => `
                <details class="seq-impulse" id="seq-impulse-${index}">
                    <summary>${impulse.title}</summary>
                    <p>${impulse.text}</p>
                </details>`).join("");

        container.innerHTML = `
            <div class="game-screen game5-reflection">
                ${this.headerRow("Screen 5 von 5 · Reflexion", "← Bildgeschichte", "showStoryRound()")}

                <div class="game-icon">💡</div>
                <h2>Reflexion</h2>

                <div class="token-learn-box warn">
                    <strong>⚠️ Das Wichtigste</strong>
                    Mit einem Sprachmodell reden heißt: ihm ein Szenario geben,
                    das es aufnimmt und in einen Startzustand bringt – und das
                    es dann Stück für Stück weiterspinnt. Jedes Token ist die
                    jeweils wahrscheinlichste Fortsetzung aus Mustern der
                    Trainingsdaten. Die Antwort entsteht durch Vorhersage –
                    nicht durch Nachschlagen oder Verstehen.
                </div>

                <div class="seq-impulses">${impulsesHtml}</div>

                <div class="seq-actions">
                    <button class="game-button" type="button"
                        onclick="game5.restart()">Nochmal spielen</button>
                    <button class="game-button" type="button"
                        onclick="game5.finish()">Abschließen ✅</button>
                </div>
            </div>
        `;
    },

    finish() {
        if (typeof completeCurrentGame === "function") {
            completeCurrentGame(5);
        }
    }
};
