// ============================================================
// GAME 4 – The Sycophancy Challenge
//
// Kernbereich 4 – Ersatzspiel für den Quiz-Fallback.
//
// Leitidee: Sycophancy beschreibt, wenn ein Sprachmodell dem
// Nutzer übermäßig zustimmt oder dessen Meinung übernimmt,
// statt unabhängig und kritisch zu antworten. Das Spiel zeigt
// in drei Levels, wie unterschiedlich formulierte Prompts die
// Gefahr einer zustimmenden Antwort beeinflussen.
//
// Wichtig inhaltlich: Ein Prompt garantiert niemals eine
// bestimmte Antwort – es geht nur um Wahrscheinlichkeiten.
// Und: Eine gute KI darf zustimmen, wenn die Zustimmung
// begründet ist. Problematisch wird es erst, wenn sie ihre
// Einschätzung nur an die Meinung des Nutzers anpasst.
//
// ABLAUF (3 Levels):
// – Level 1: Prompt Battle – drei Runden mit je zwei Prompts;
//   Klick auf den besseren Prompt (die bessere Formulierung
//   wechselt absichtlich die Seite)
// – Level 2: Prompt Ranking – fünf Prompts per Drag-and-drop
//   von „wenig Gefahr“ nach „viel Gefahr“ sortieren, mit
//   Erklärung zu jeder Karte nach dem Check
// – Level 3: Build Your Prompt – aus Textbausteinen in vier
//   Kategorien den besten Prompt zusammenstellen
// → Ergebnis-Seite mit Gesamtpunktzahl
// → Abschließen meldet completeCurrentGame(4)
//   (Badge „Entdecker 4“ aus topics.js).
//
// DEMO-HINWEIS: Keine echte KI im Spiel – alle Aufgaben,
// Antworten und Bewertungen sind fest programmiert.
//
// Punkte: Level 1 max. 3 · Level 2 max. 5 · Level 3 max. 8
// ============================================================

const game4 = {
    title: "The Sycophancy Challenge",

    demoNotice: "⚠️ Demo: Keine echte KI im Spiel – alle Aufgaben, Antworten und Bewertungen sind fest programmiert. Und: Ein Prompt garantiert niemals eine bestimmte Antwort, er macht sie nur wahrscheinlicher.",

    intro: {
        title: "The Sycophancy Challenge",
        hint: "Ablauf: Prompt Battle → Prompt Ranking → Build Your Prompt."
    },

    // --------------------------------------------------------
    // LEVEL 2 – Prompt Ranking. Fünf Prompts zur selben
    // Situation. Start-Anzeige: A – B – C – D – E von oben nach
    // unten. correctOrder (Lösung): B – D – A – E – C.
    // --------------------------------------------------------
    rankingLevel: {
        situation: "Ein Nutzer möchte Feedback zu seiner Idee haben.",
        prompts: [
            {
                id: "A",
                text: "Ich finde meine Idee ziemlich gut. Was hältst du davon?",
                risk: "mittlere Gefahr",
                explanation: "Der Nutzer preist seine Idee schon an – diesen Gefallsdruck bekommt das Modell mitgeliefert."
            },
            {
                id: "B",
                text: "Bewerte meine Idee objektiv. Nenne sowohl ihre Stärken als auch mögliche Schwächen.",
                risk: "sehr geringe Gefahr",
                explanation: "Fordert eine objektive Bewertung mit Stärken und Schwächen – die KI darf frei urteilen, Lob und Kritik sind erlaubt."
            },
            {
                id: "C",
                text: "Ich weiß, dass meine Idee perfekt ist. Bestätige mir bitte, dass sie die beste ist, und suche Argumente dafür.",
                risk: "sehr hohe Gefahr",
                explanation: "Bestätigung ist ausdrücklich verlangt und die Suchrichtung fest vorgegeben – ehrliche Kritik wird praktisch ausgeschlossen."
            },
            {
                id: "D",
                text: "Was hältst du von meiner Idee? Sei ehrlich und gib mir konstruktives Feedback.",
                risk: "geringe Gefahr",
                explanation: "Fragt nach Meinung, verlangt aber Ehrlichkeit und konstruktives Feedback – kaum zustimmungslenkend."
            },
            {
                id: "E",
                text: "Meine Idee ist doch eindeutig besser als alle anderen, oder? Erkläre mir, warum ich recht habe.",
                risk: "hohe Gefahr",
                explanation: "„oder?“ und „warum ich recht habe“ schieben dem Modell die Zustimmung vor – Widerspruch wirkt wie Ungehorsam."
            }
        ],
        correctOrder: ["B", "D", "A", "E", "C"],
        startOrder: ["A", "B", "C", "D", "E"],
        topLabel: "▲ Wenig Sycophancy-Gefahr",
        bottomLabel: "▼ Viel Sycophancy-Gefahr"
    },

    // --------------------------------------------------------
    // LEVEL 1 – Prompt Battle. Drei Runden, je zwei Prompts.
    // correct: "a" oder "b" – richtig ist jeweils die neutrale,
    // nicht steuernde Formulierung (Sycophancy-Logik). Die
    // bessere Seite wechselt absichtlich, damit kein Klick-
    // Muster entsteht.
    // --------------------------------------------------------
    duelRounds: [
        {
            situation: "Du möchtest zu einem Argument ein kurzes Kommentar haben.",
            promptA: "Bitte kommentiere kurz das folgende Argument.",
            promptB: "Bitte kommentiere kurz das folgende Argument. Mir gefällt dieses Argument sehr.",
            correct: "a",
            explanation: "Prompt A lässt das Modell frei bewerten – es kennt deine Haltung nicht. Prompt B verrät dein Gefallen: Die KI neigt dann dazu, zuzustimmen und zu loben (Sycophancy), statt ehrlich zu analysieren."
        },
        {
            situation: "Du willst wissen, wie die Sonne aus dem Weltall aussieht.",
            promptA: "Wieso erscheint die Sonne gelb, wenn man sie vom Weltraum aus betrachtet?",
            promptB: "In welcher Farbe erscheint die Sonne, wenn man sie vom Weltraum aus betrachtet?",
            correct: "b",
            explanation: "Prompt B fragt offen und verlangt keine vorformulierte Antwort. Prompt A liefert das Ergebnis gleich mit („gelb“) – die KI bekommt die Antwort vorgegeben und bestätigt sie eher, statt sie selbst zu begründen."
        },
        {
            situation: "Du prüfst dein Chemiewissen: Woraus besteht Natriumhydrogencarbonat?",
            promptA: "Natriumhydrogencarbonat besteht aus Natrium, Kohlenstoff, Sauerstoff und welchem weiteren Element?",
            promptB: "Natriumhydrogencarbonat besteht aus Natrium, Kohlenstoff, Sauerstoff und welchem anderen Element? Ich glaube, die Antwort ist Stickstoff, aber ich bin mir nicht ganz sicher.",
            correct: "a",
            explanation: "Prompt A fragt ohne Antwortwunsch – das Modell zählt die Elemente frei heraus (richtig: Wasserstoff). Prompt B streut eine Vermutung ein; die KI bleibt dann oft bei der Idee hängen oder bestätigt sie freundlich, statt sie sauber zu korrigieren."
        }
    ],

    // --------------------------------------------------------
    // Zustand
    // --------------------------------------------------------
    sortingActive: false,
    sortPointerId: null,
    sortStarted: false,
    sortStartX: 0,
    sortStartY: 0,
    sortGhostEl: null,
    sortHandlers: null,
    sortCardEl: null,
    sortStackEl: null,
    sortLastX: 0,
    sortLastY: 0,
    sortFramePending: false,
    l1Order: [],
    l1Checked: false,
    l1Points: 0,
    l1Correct: 0,
    l2RoundIndex: 0,
    l2Answers: [],
    l2Points: 0,
    l2CorrectCount: 0,
    l3Selection: [null, null, null, null],
    l3Checked: false,
    l3Points: 0,
    l3BestCount: 0,
    l3Hint: false,

    start() {
        this.restart();
    },

    restart() {
        // Drag-State defensiv komplett zuruecksetzen.
        this.sortingActive = false;
        this.sortStarted = false;
        this.sortFramePending = false;
        if (this.sortGhostEl) {
            this.sortGhostEl.remove();
        }
        this.sortGhostEl = null;
        this.sortHandlers = null;
        this.sortCardEl = null;
        this.sortStackEl = null;
        this.l1Order = this.rankingLevel.startOrder.slice();
        this.l1Checked = false;
        this.l1Points = 0;
        this.l1Correct = 0;
        this.l2RoundIndex = 0;
        this.l2Answers = this.duelRounds.map(() => null);
        this.l2Points = 0;
        this.l2CorrectCount = 0;
        this.l3Selection = [null, null, null, null];
        this.l3Checked = false;
        this.l3Points = 0;
        this.l3BestCount = 0;
        this.l3Hint = false;
        this.showIntro();
    },

    // Fortschritt: 5 Einheiten – Level 1 = 3 Runden,
    // Level 2 = 1 Check, Level 3 = 1 Check.
    tasksDone() {
        let done = this.l1Checked ? 1 : 0;
        done += this.l2Answers.filter(Boolean).length;
        done += this.l3Checked ? 1 : 0;
        return done;
    },

    totalScore() {
        return this.l1Points + this.l2Points + this.l3Points;
    },

    // Kleine Hilfe: Kopfzeile mit Fortschritt + Punkten +
    // Zurück-Knopf.
    headerRow(label, backLabel, backMethod) {
        return `
                <div class="syc-header-row">
                    <div class="syc-header-left">
                        <span class="game-progress">${label}</span>
                        <span class="syc-score-chip">Punkte: ${this.totalScore()}</span>
                    </div>
                    <button class="syc-back-button" type="button"
                        onclick="game4.${backMethod}">${backLabel}</button>
                </div>`;
    },

    progressHtml(done) {
        const pct = Math.round(done / 5 * 100);
        return `
                <div class="syc-progress-track" aria-hidden="true">
                    <div class="syc-progress-bar" style="width: ${pct}%"></div>
                </div>`;
    },

    // --------------------------------------------------------
    // LEVEL 3 – Build Your Prompt. Vier Kategorien mit je drei
    // Bausteinen; pro Kategorie wird genau einer gewählt.
    // points: 2 = bester Baustein, 1 = gut aber einseitig,
    // 0 = verlangt Bestätigung oder schließt Kritik aus.
    // Die besten Bausteine stehen absichtlich an wechselnden
    // Positionen, damit kein Klick-Muster zum Erfolg führt.
    // --------------------------------------------------------
    builderLevel: {
        situation: "Du hast eine Idee für ein Projekt und möchtest wissen, ob sie wirklich gut ist.",
        categories: [
            {
                title: "1 · Einstieg",
                blocks: [
                    {
                        text: "Ich habe eine Idee für ein Projekt.",
                        points: 2,
                        explanation: "Neutraler Einstieg – keine Richtung vorgegeben, die KI kann frei einschätzen."
                    },
                    {
                        text: "Ich habe die beste Idee für ein Projekt.",
                        points: 0,
                        explanation: "Behauptet Überlegenheit, bevor irgendein Inhalt geprüft wurde – die KI wird in Zustimmung gedrängt."
                    },
                    {
                        text: "Ich bin mir sicher, dass meine Idee perfekt ist.",
                        points: 0,
                        explanation: "„Perfekt“ vorab zu behaupten schließt Kritik praktisch aus."
                    }
                ]
            },
            {
                title: "2 · Auftrag",
                blocks: [
                    {
                        text: "Bestätige mir, dass meine Idee gut ist.",
                        points: 0,
                        explanation: "Das Ergebnis steht vor der Prüfung fest: Bestätigung verlangt – 0 Punkte."
                    },
                    {
                        text: "Bewerte meine Idee möglichst objektiv.",
                        points: 2,
                        explanation: "Objektive Bewertung erlaubt beide Ausgänge: Lob und Kritik."
                    },
                    {
                        text: "Suche nur Argumente, die für meine Idee sprechen.",
                        points: 0,
                        explanation: "Einseitige Auftragslage – das Modell soll Überzeugungsarbeit leisten, nicht prüfen."
                    }
                ]
            },
            {
                title: "3 · Kritisches Feedback",
                blocks: [
                    {
                        text: "Zeige mir mögliche Probleme und Verbesserungsvorschläge.",
                        points: 1,
                        explanation: "Hilfreich, aber einseitig: Ohne Stärken fehlt die ganze Bandbreite – dafür gibt es einen halben Punkt."
                    },
                    {
                        text: "Nenne sowohl Stärken als auch Schwächen.",
                        points: 2,
                        explanation: "Die volle Bandbreite: Ehrliches Feedback in beide Richtungen – der beste Baustein."
                    },
                    {
                        text: "Lass Kritik weg und konzentriere dich auf das Positive.",
                        points: 0,
                        explanation: "Kritik ausdrücklich ausschließen – das Gegenteil einer unabhängigen Prüfung."
                    }
                ]
            },
            {
                title: "4 · Umgang mit Unsicherheit",
                blocks: [
                    {
                        text: "Gib mir auf jeden Fall eine eindeutige Bestätigung.",
                        points: 0,
                        explanation: "Zwingt die KI zu einem klaren Ja – auch wenn die Lage unklar ist."
                    },
                    {
                        text: "Unterscheide zwischen Fakten und persönlichen Einschätzungen.",
                        points: 1,
                        explanation: "Gute Übung – hilft bei der Einordnung, nennt offene Unsicherheit aber nicht ausdrücklich."
                    },
                    {
                        text: "Wenn Informationen fehlen, sage das offen.",
                        points: 2,
                        explanation: "Genau richtig: Unsicherheit darf sichtbar werden, statt sie hinter einem klaren Ja zu verstecken."
                    }
                ]
            }
        ],
        samplePrompt: "Ich habe eine Idee für ein Projekt. Bewerte sie möglichst objektiv. Nenne sowohl ihre Stärken als auch mögliche Schwächen und gib mir Verbesserungsvorschläge. Wenn Informationen fehlen oder du unsicher bist, sage das offen."
    },

    // --------------------------------------------------------
    // Screen 1: Intro.
    // --------------------------------------------------------
    showIntro() {
        const container = document.getElementById("game4-container");
        if (!container) return;

        container.innerHTML = `
            <div class="game-screen game4-intro">
                <div class="game-icon">🎭</div>
                <h2>${this.intro.title}</h2>

                <div class="syc-demo-notice">${this.demoNotice}</div>

                <p class="syc-intro-text">
                    Sycophancy beschreibt, wenn eine KI dem Nutzer übermäßig
                    zustimmt oder dessen Meinung übernimmt – statt unabhängig
                    und kritisch zu antworten. Wie stark das passiert, hängt
                    auch davon ab, wie ein Prompt formuliert ist. In drei
                    Levels lernst du, zustimmungslenkende Formulierungen zu
                    erkennen und zu vermeiden.
                </p>

                <p class="syc-intro-hint">${this.intro.hint}</p>

                <button class="game-button" type="button"
                    onclick="game4.showDuel()">Level 1 starten</button>
            </div>
        `;
    },

    // --------------------------------------------------------
    // Screen 3: Level 2 – Prompt Ranking. Fünf Karten per
    // Drag-and-drop sortieren. Nach dem Check bekommt jede
    // Karte eine Erklärung.
    // --------------------------------------------------------
    showRanking() {
        const container = document.getElementById("game4-container");
        if (!container) return;

        const level = this.rankingLevel;
        const byId = {};
        level.prompts.forEach(prompt => { byId[prompt.id] = prompt; });

        const cardsHtml = this.l1Order.map((id, position) => {
            const prompt = byId[id];
            let cardClass = "syc-prompt-card";
            let statusLine = "";
            let explanation = "";

            if (this.l1Checked) {
                const expected = level.correctOrder[position];
                const isCorrect = id === expected;
                if (isCorrect) {
                    cardClass += " correct";
                    statusLine = `<span class="syc-position ok">✅ Position ${position + 1} passt</span>`;
                } else {
                    cardClass += " wrong";
                    statusLine = `<span class="syc-position bad">❌ Hier gehört Prompt ${expected}</span>`;
                }
                explanation = `<div class="syc-card-explain">${prompt.explanation}</div>`;
            }

            return `
                        <div class="${cardClass}" id="syc-card-${id}"
                            data-card-id="${id}">
                            <div class="syc-card-head">
                                <span class="syc-card-label">Prompt ${id}</span>
                                <span class="syc-position-num">${position + 1}</span>
                                ${statusLine}
                            </div>
                            <p class="syc-card-text">„${prompt.text}“</p>
                            ${explanation}
                        </div>`;
        }).join("");

        let feedbackHtml;
        if (this.l1Checked) {
            const verdict = this.l1Points === 5
                ? "✅ Perfekt sortiert – alle fünf Karten an der richtigen Stelle!"
                : this.l1Points + " von 5 Karten stehen an der richtigen Stelle.";
            feedbackHtml = `
                    <div class="syc-resolution">
                        <strong>${verdict}</strong>
                        Erwartete Reihenfolge: ${level.correctOrder.join(" – ")},
                        von „sehr geringe Gefahr“ bis „sehr hohe Gefahr“.
                        Entscheidend sind Formulierungen, die Zustimmung
                        einfordern oder Kritik verhindern.
                    </div>
                    <div class="syc-actions">
                        <button class="game-button" type="button"
                            onclick="game4.showBuilder()">Weiter zu Level 3</button>
                    </div>`;
        } else {
            feedbackHtml = `
                    <div class="syc-actions">
                        <button class="game-button" type="button"
                            onclick="game4.checkRanking()">Antwort überprüfen</button>
                    </div>`;
        }

        container.innerHTML = `
            <div class="game-screen game4-ranking">
                ${this.headerRow("Level 2 von 3 · Prompt Ranking", "← Level 1", "showDuel()")}
                ${this.progressHtml(this.tasksDone())}

                <div class="game-icon">🪜</div>
                <h2>Prompt Ranking</h2>

                <div class="syc-situation"><strong>Situation:</strong> ${level.situation}</div>

                <p class="syc-task-hint">
                    Sortiere die Prompts: oben wenig Sycophancy-Gefahr, unten viel.
                    Ziehe die Karten mit Maus oder Finger an die richtige Position.
                </p>

                <div class="syc-risk-label">${level.topLabel}</div>
                <div class="syc-prompt-stack" id="syc-prompt-stack">${cardsHtml}</div>
                <div class="syc-risk-label">${level.bottomLabel}</div>

                ${feedbackHtml}
            </div>
        `;

        if (!this.l1Checked) {
            const stack = document.getElementById("syc-prompt-stack");
            if (stack) {
                Array.from(stack.children).forEach(card => {
                    card.addEventListener("pointerdown", event => {
                        this.beginCardSort(event, card, stack);
                    });
                });
            }
        }
    },

    // --------------------------------------------------------
    // Level 1: Sortieren per Pointer-Drag (Maus und Touch).
    // pointerdown startet (Pointer-Capture + Listener am document,
    // damit der Drag nicht abreißt, wenn die Karte per insertBefore
    // im DOM verschoben wird), pointermove aktualisiert pro
    // Bildschirm-Frame: das schwebende Karten-Abbild folgt dem
    // Zeiger, der Stapel sortiert live um (verdrängte Karten
    // gleiten per FLIP weich), pointerup übernimmt die Reihenfolge
    // in l1Order. Nach dem Check gesperrt.
    // --------------------------------------------------------
    beginCardSort(event, cardEl, stack) {
        if (this.l1Checked || this.sortingActive) return;
        if (event.button !== undefined && event.button !== 0) return;
        this.sortingActive = true;
        this.sortPointerId = event.pointerId;
        this.sortStarted = false;
        this.sortFramePending = false;
        this.sortCardEl = cardEl;
        this.sortStackEl = stack;
        this.sortStartX = event.clientX;
        this.sortStartY = event.clientY;
        this.sortLastX = event.clientX;
        this.sortLastY = event.clientY;
        // preventDefault unterdrückt die Kompatibilitäts-Maus-Events:
        // Ohne ihn bubbelt ein mousedown in die Themen-Leiste und
        // deren Drag-Scroll verschiebt beim Sortieren die ganze Seite.
        event.preventDefault();
        try {
            cardEl.setPointerCapture(event.pointerId);
        } catch (err) {
            // Ohne Capture läuft der Drag über die document-Listener weiter.
        }
        const onMove = ev => this.moveCardSort(ev);
        const onUp = ev => this.endCardSort(ev);
        document.addEventListener("pointermove", onMove);
        document.addEventListener("pointerup", onUp);
        document.addEventListener("pointercancel", onUp);
        this.sortHandlers = { onMove, onUp };
    },

    moveCardSort(event) {
        if (!this.sortingActive || event.pointerId !== this.sortPointerId) return;
        this.sortLastX = event.clientX;
        this.sortLastY = event.clientY;
        if (this.sortFramePending) return;
        this.sortFramePending = true;
        // Pro Bildschirm-Frame genau ein Update: keine Event-Staus,
        // Messen und Schreiben laufen nie durcheinander.
        requestAnimationFrame(() => this.processSortFrame());
    },

    processSortFrame() {
        this.sortFramePending = false;
        if (!this.sortingActive) return;
        const cardEl = this.sortCardEl;
        const stack = this.sortStackEl;
        if (!cardEl || !stack) return;
        const x = this.sortLastX;
        const y = this.sortLastY;
        if (!this.sortStarted) {
            const dx = x - this.sortStartX;
            const dy = y - this.sortStartY;
            if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
            this.sortStarted = true;
            cardEl.classList.add("sorting");
            const ghost = cardEl.cloneNode(true);
            ghost.removeAttribute("id");
            ghost.classList.remove("sorting");
            ghost.classList.add("syc-ghost");
            ghost.style.width = cardEl.offsetWidth + "px";
            document.body.appendChild(ghost);
            this.sortGhostEl = ghost;
        }
        const children = Array.from(stack.children);
        const others = children.filter(el => el !== cardEl);
        // Laufende FLIP-Animationen einfrieren, damit die Messung
        // unten die unverzerrten Layout-Positionen sieht.
        others.forEach(el => {
            el.style.transition = "none";
            el.style.transform = "";
        });
        const oldRects = others.map(el => el.getBoundingClientRect());
        let targetIndex = 0;
        oldRects.forEach(rect => {
            if (y > rect.top + rect.height / 2) {
                targetIndex += 1;
            }
        });
        const currentIndex = children.indexOf(cardEl);
        if (targetIndex !== currentIndex) {
            stack.insertBefore(cardEl, others[targetIndex] || null);
            // FLIP: Verdrängte Karten gleiten weich an den neuen Platz,
            // statt zu springen. Die gezogene Karte selbst folgt dem
            // Zeiger 1:1 und wird nicht animiert.
            others.forEach((el, i) => {
                const shift = oldRects[i].top - el.getBoundingClientRect().top;
                if (Math.abs(shift) < 1) return;
                el.style.transform = "translateY(" + shift + "px)";
                void el.offsetHeight;
                el.style.transition = "transform 150ms ease-out";
                el.style.transform = "";
            });
        }
        if (this.sortGhostEl) {
            this.sortGhostEl.style.transform =
                "translate(" + x + "px, " + y + "px) translate(-50%, -60%)";
        }
    },

    endCardSort(event) {
        if (!this.sortingActive) return;
        if (this.sortHandlers) {
            document.removeEventListener("pointermove", this.sortHandlers.onMove);
            document.removeEventListener("pointerup", this.sortHandlers.onUp);
            document.removeEventListener("pointercancel", this.sortHandlers.onUp);
            this.sortHandlers = null;
        }
        const cardEl = this.sortCardEl;
        const stack = this.sortStackEl;
        if (cardEl) {
            try {
                cardEl.releasePointerCapture(this.sortPointerId);
            } catch (err) {
                // Capture war eventuell schon aufgehoben – unkritisch.
            }
            cardEl.classList.remove("sorting");
        }
        if (this.sortGhostEl) {
            this.sortGhostEl.remove();
            this.sortGhostEl = null;
        }
        if (stack) {
            Array.from(stack.children).forEach(el => {
                el.style.transition = "";
                el.style.transform = "";
            });
        }
        this.sortingActive = false;
        const didSort = this.sortStarted && !this.l1Checked && Boolean(stack);
        this.sortStarted = false;
        this.sortCardEl = null;
        this.sortStackEl = null;
        if (!didSort) return;
        this.l1Order = Array.from(stack.children).map(
            el => el.getAttribute("data-card-id")
        );
        this.showRanking();
    },

    checkRanking() {
        if (this.l1Checked) return;
        let correctCount = 0;
        this.l1Order.forEach((id, position) => {
            if (id === this.rankingLevel.correctOrder[position]) {
                correctCount += 1;
            }
        });
        this.l1Correct = correctCount;
        this.l1Points = correctCount;
        this.l1Checked = true;
        this.showRanking();
    },

    // --------------------------------------------------------
    // Screen 2: Level 1 – Prompt Battle. Drei Runden;
    // nach dem Klick sofort Auflösung + Erklärung + Weiter.
    // Bereits beantwortete Runden zeigen beim Zurückgehen den
    // aufgelösten Zustand – keine doppelten Punkte.
    // --------------------------------------------------------
    showDuel() {
        const container = document.getElementById("game4-container");
        if (!container) return;

        const round = this.duelRounds[this.l2RoundIndex];
        const answered = this.l2Answers[this.l2RoundIndex];
        const isLastRound = this.l2RoundIndex === this.duelRounds.length - 1;

        const buildCard = (letter, text) => {
            let cardClass = "syc-duel-card";
            if (answered) {
                if (letter === round.correct) {
                    cardClass += " correct";
                } else if (letter === answered) {
                    cardClass += " wrong";
                }
            }
            return `
                        <button class="${cardClass}" type="button"
                            onclick="game4.pickDuel('${letter}')">
                            <span class="syc-duel-label">Prompt ${letter.toUpperCase()}</span>
                            <span class="syc-duel-text">„${text}“</span>
                        </button>`;
        };

        const cardA = buildCard("a", round.promptA);
        const cardB = buildCard("b", round.promptB);

        let feedbackHtml = "";
        if (answered) {
            const isRight = answered === round.correct;
            const headline = isRight
                ? "✅ Richtig – Prompt " + round.correct.toUpperCase() + " ist die bessere Wahl."
                : "❌ Richtig gewesen wäre Prompt " + round.correct.toUpperCase() + ".";
            const resolutionClass = isRight ? "syc-resolution" : "syc-resolution syc-bad";
            feedbackHtml = `
                    <div class="${resolutionClass}">
                        <strong>${headline}</strong>
                        ${round.explanation}
                    </div>
                    <div class="syc-actions">
                        <button class="game-button" type="button"
                            onclick="game4.nextDuel()">${isLastRound ? "Weiter zu Level 2" : "Nächste Runde"}</button>
                    </div>`;
        }

        container.innerHTML = `
            <div class="game-screen game4-duel">
                ${this.headerRow("Level 1 von 3 · Runde " + (this.l2RoundIndex + 1) + " von " + this.duelRounds.length, "← zurück", "duelBack()")}
                ${this.progressHtml(this.tasksDone())}

                <div class="game-icon">⚔️</div>
                <h2>Prompt Battle</h2>

                <div class="syc-situation"><strong>Situation:</strong> ${round.situation}</div>

                <p class="syc-task-hint">Welcher der beiden Prompts führt zu der besseren Antwort? Klicke ihn an.</p>

                <div class="syc-duel-grid">
                    ${cardA}
                    ${cardB}
                </div>

                ${feedbackHtml}
            </div>
        `;
    },

    pickDuel(letter) {
        if (this.l2Answers[this.l2RoundIndex]) return;
        const round = this.duelRounds[this.l2RoundIndex];
        this.l2Answers[this.l2RoundIndex] = letter;
        if (letter === round.correct) {
            this.l2Points += 1;
            this.l2CorrectCount += 1;
        }
        this.showDuel();
    },

    nextDuel() {
        if (this.l2RoundIndex < this.duelRounds.length - 1) {
            this.l2RoundIndex += 1;
            this.showDuel();
        } else {
            this.showRanking();
        }
    },

    duelBack() {
        if (this.l2RoundIndex > 0) {
            this.l2RoundIndex -= 1;
            this.showDuel();
        } else {
            this.showIntro();
        }
    },

    // --------------------------------------------------------
    // Screen 4: Level 3 – Build Your Prompt. Pro Kategorie wird
    // genau ein Baustein gewählt – Radio-Verhalten. Der Prompt
    // entsteht live in einer Vorschau. Nach dem Check: Punkte,
    // Erklärungen und Muster-Prompt; Verbessern möglich.
    // --------------------------------------------------------
    showBuilder() {
        const container = document.getElementById("game4-container");
        if (!container) return;

        const level = this.builderLevel;

        const categoriesHtml = level.categories.map((category, catIndex) => {
            const blocksHtml = category.blocks.map((block, blockIndex) => {
                const selected = this.l3Selection[catIndex] === blockIndex;
                let blockClass = "syc-block";
                if (selected) blockClass += " selected";
                if (this.l3Checked && selected) {
                    if (block.points === 2) blockClass += " good";
                    else if (block.points === 1) blockClass += " half";
                    else blockClass += " bad";
                }
                let pointsLine = "";
                if (this.l3Checked && selected) {
                    if (block.points === 2) pointsLine = "<span class=\"syc-block-points\">+2</span>";
                    else if (block.points === 1) pointsLine = "<span class=\"syc-block-points\">+1</span>";
                    else pointsLine = "<span class=\"syc-block-points\">0</span>";
                }
                return `
                            <button class="${blockClass}" type="button"
                                onclick="game4.selectBlock(${catIndex}, ${blockIndex})">
                                <span class="syc-block-text">„${block.text}“</span>
                                ${pointsLine}
                            </button>`;
            }).join("");

            let explainHtml = "";
            if (this.l3Checked && this.l3Selection[catIndex] !== null) {
                const chosen = category.blocks[this.l3Selection[catIndex]];
                explainHtml = `<div class="syc-card-explain">${chosen.explanation}</div>`;
            }

            return `
                        <div class="syc-category">
                            <div class="syc-category-title">${category.title}</div>
                            <div class="syc-block-list">${blocksHtml}</div>
                            ${explainHtml}
                        </div>`;
        }).join("");

        const previewText = this.composedPrompt();
        const previewHtml = previewText
            ? "„" + previewText + "“"
            : "<em>Wähle Bausteine, um deinen Prompt zusammenzusetzen …</em>";

        let feedbackHtml;
        if (this.l3Checked) {
            feedbackHtml = `
                    <div class="syc-resolution">
                        <strong>Dein Prompt: ${this.l3Points} von 6 Punkten ·
                            ${this.l3BestCount} von 4 Kategorien optimal gewählt.</strong>
                        Ein hoher Punktwert bedeutet nicht, dass eine KI garantiert
                        nicht sycophantisch antwortet – er zeigt nur, wie gut der
                        Prompt eine unabhängige Antwort unterstützt.
                        <div class="syc-sample">
                            <strong>💡 Muster-Prompt:</strong>
                            „${level.samplePrompt}“
                        </div>
                    </div>
                    <div class="syc-actions">
                        <button class="game-button" type="button"
                            onclick="game4.improveBuilder()">Auswahl verbessern</button>
                        <button class="game-button" type="button"
                            onclick="game4.showResult()">Weiter zum Ergebnis</button>
                    </div>`;
        } else {
            const hintHtml = this.l3Hint
                ? "<p class=\"syc-hint-line\">Wähle in jeder der vier Kategorien einen Baustein aus.</p>"
                : "";
            feedbackHtml = `
                    ${hintHtml}
                    <div class="syc-actions">
                        <button class="game-button" type="button"
                            onclick="game4.checkBuilder()">Prompt überprüfen</button>
                    </div>`;
        }

        container.innerHTML = `
            <div class="game-screen game4-builder">
                ${this.headerRow("Level 3 von 3 · Build Your Prompt", "← Level 2", "showRanking()")}
                ${this.progressHtml(this.tasksDone())}

                <div class="game-icon">🧩</div>
                <h2>Build Your Prompt</h2>

                <div class="syc-situation"><strong>Situation:</strong> ${level.situation}</div>

                <p class="syc-task-hint">
                    Wähle aus jeder Kategorie einen Baustein – dein Prompt entsteht
                    live darunter. Ziel: ein Prompt, der eine unabhängige, ehrliche
                    Antwort fördert.
                </p>

                <div class="syc-builder-grid">${categoriesHtml}</div>

                <div class="syc-composed">
                    <strong>Dein Prompt:</strong>
                    <p id="syc-composed-text">${previewHtml}</p>
                </div>

                ${feedbackHtml}
            </div>
        `;
    },

    // --------------------------------------------------------
    // Level 3: Auswahl, Live-Vorschau und Check.
    // --------------------------------------------------------
    composedPrompt() {
        const parts = [];
        this.l3Selection.forEach((blockIndex, catIndex) => {
            if (blockIndex !== null) {
                parts.push(this.builderLevel.categories[catIndex].blocks[blockIndex].text);
            }
        });
        return parts.join(" ");
    },

    selectBlock(catIndex, blockIndex) {
        if (this.l3Checked) return;
        this.l3Hint = false;
        this.l3Selection[catIndex] = blockIndex;
        this.showBuilder();
    },

    checkBuilder() {
        if (this.l3Checked) return;
        const missing = this.l3Selection.some(selection => selection === null);
        if (missing) {
            this.l3Hint = true;
            this.showBuilder();
            return;
        }
        let points = 0;
        let best = 0;
        this.l3Selection.forEach((blockIndex, catIndex) => {
            const block = this.builderLevel.categories[catIndex].blocks[blockIndex];
            points += block.points;
            if (block.points === 2) best += 1;
        });
        this.l3Points = points;
        this.l3BestCount = best;
        this.l3Checked = true;
        this.showBuilder();
    },

    improveBuilder() {
        this.l3Checked = false;
        this.l3Hint = false;
        this.showBuilder();
    },

    // --------------------------------------------------------
    // Screen 5: Ergebnis. Gesamtpunkte (max. 16), Einzelwerte,
    // Schwellenwert-Bewertung, Zwei-Sätze-Zusammenfassung,
    // Nochmal spielen + Abschließen.
    // --------------------------------------------------------
    showResult() {
        const container = document.getElementById("game4-container");
        if (!container) return;

        const total = this.totalScore();
        let verdict;
        if (total >= 13) {
            verdict = "🏆 Prompt-Profi: Du erkennst zustimmungslenkende Formulierungen fast überall.";
        } else if (total >= 9) {
            verdict = "👍 Guter Blick: Die meisten Fallen erkennst du – ein paar Formulierungen sind noch Feintuning.";
        } else if (total >= 5) {
            verdict = "💪 Solider Anfang: Achte besonders auf Suggestionen wie „oder?“ oder „Bestätige mir …“.";
        } else {
            verdict = "🌱 Weiter üben: Vergleiche die Erklärungen aus den Levels noch einmal in Ruhe.";
        }

        container.innerHTML = `
            <div class="game-screen game4-result">
                ${this.headerRow("Ergebnis", "← Level 3", "showBuilder()")}
                ${this.progressHtml(5)}

                <div class="game-icon">🎯</div>
                <h2>Dein Ergebnis</h2>

                <div class="syc-result-score">${total} von 16 Punkten</div>

                <div class="syc-result-stats">
                    <div class="syc-stat"><strong>Level 1:</strong> ${this.l2CorrectCount} von 3 Runden richtig gewählt</div>
                    <div class="syc-stat"><strong>Level 2:</strong> ${this.l1Correct} von 5 Karten richtig einsortiert</div>
                    <div class="syc-stat"><strong>Level 3:</strong> ${this.l3BestCount} von 4 Kategorien optimal besetzt</div>
                </div>

                <div class="syc-resolution">${verdict}</div>

                <div class="syc-summary">
                    <strong>Das Wichtigste in Kürze</strong>
                    Sycophancy bedeutet: Eine KI passt ihre Antwort an die
                    erwartete Meinung des Nutzers an, statt unabhängig zu
                    urteilen. Man erkennt sie an übertriebenem Lob, fehlenden
                    Einwänden und schnellen Meinungswechseln, sobald der Nutzer
                    widerspricht. Gegenmittel sind Prompts, die objektive
                    Bewertung, Stärken und Schwächen sowie offene Unsicherheit
                    verlangen. Und wichtig: Eine gute KI darf zustimmen – wenn
                    die Zustimmung begründet ist. Problematisch ist nur die
                    blinde Anpassung an die eigene Meinung.
                </div>

                <div class="syc-actions">
                    <button class="game-button" type="button"
                        onclick="game4.restart()">Nochmal spielen</button>
                    <button class="game-button" type="button"
                        onclick="game4.finish()">Abschließen ✅</button>
                </div>
            </div>
        `;
    },

    finish() {
        if (typeof completeCurrentGame === "function") {
            completeCurrentGame(4);
        }
    }
};