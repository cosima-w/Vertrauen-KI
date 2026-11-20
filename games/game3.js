// ============================================================
// GAME 3 – Bias (Verzerrungen in KI-Systemen)
//
// Eine Personalabteilung trainiert eine KI auf historischen
// Bewerbungsdaten. Der Spieler untersucht wie ein Detektiv,
// was erfolgreiche Bewerber gemeinsam haben – und entdeckt
// die auffällige Korrelation „Tennis“. Anschließend wendet er
// die trainierte KI auf drei neue Kandidaten an: Casey
// (Tennis, schwaches Profil) gewinnt gegen besser
// qualifizierte Bewerber. Der Bias-Moment löst auf, warum
// Korrelationen aus Trainingsdaten keine Qualifikation sind
// und wie KI-Systeme Vorurteile übernehmen und reproduzieren.
//
// ABLAUF: Intro → Alte Bewerbungen untersuchen (6 Karten,
// anklicken zum Vergleichen) → Muster-Rätsel (4 Optionen,
// korrekt: Tennis, bei Fehlern Hinweis + neuer Versuch) →
// KI anwenden (3 neue Kandidaten, Tipp + KI-Ranking mit
// Score-Balken) → Bias-Moment (Auflösung + Reflexionsfrage
// mit Mehrfachauswahl) → Reflexion → Abschluss.
//
// DEMO-HINWEIS: Die KI-Entscheidung folgt einer programmierten
// Beispielregel. Es wurde kein echtes Machine-Learning-Modell
// trainiert – die Scores sind nachvollziehbar berechnete
// Beispielwerte (siehe computeAiScore / README_Game3.txt).
//
// SCORE-FORMEL (Simulation):
//   Basis = Jahre Berufserfahrung + Qualifikationspunkte
//           (Mittel = 1, Gut = 3, Sehr gut = 5)
//   Bonus = +9 Punkte bei Hobby „Tennis“ – die „gelernte
//           Regel“ aus den historischen Daten.
//
// Lernziel: Verstehen, dass KI-Systeme Muster aus historischen
// Daten übernehmen – auch irrelevante und unfaire. Eine
// Korrelation in Trainingsdaten ist keine Qualifikation. Wer
// verzerrte Daten unreflektiert nutzt, reproduziert die
// Vorurteile, die in den Daten stecken.
// ============================================================

const game3 = {
    title: "Bias – Wenn KI Vorurteile lernt",

    demoNotice: "⚠️ Demo: Die KI-Entscheidung folgt einer programmierten Beispielregel – kein echtes Machine-Learning-Modell.",

    intro: {
        title: "Du trainierst eine KI für eine Personalabteilung",
        hint: "Ablauf: Bewerbungen untersuchen → Muster finden → KI anwenden → Auflösung → Reflexion."
    },

    // --------------------------------------------------------
    // Historische Bewerbungen (Trainingsdaten).
    // Bewusst so gebaut: Tennis kommt bei Eingestellten
    // auffällig oft vor (2 von 3) – aber nicht alle
    // Eingestellten spielen Tennis (Sam kocht) und nicht alle
    // Tennis-Spieler wurden eingestellt (Jamie abgelehnt).
    // Taylor (4 Jahre, „Sehr gut“) wurde trotz gutem Profil
    // abgelehnt – auch Erfahrung/Qualifikation allein erklären
    // die historischen Entscheidungen also nicht.
    // experienceYears / qualPoints: Zahlenwerte für die
    // simulierte Score-Berechnung (computeAiScore).
    // --------------------------------------------------------
    historicalApplicants: [
        {
            id: "alex",
            name: "Alex",
            hobby: "Tennis",
            experience: "5 Jahre",
            experienceYears: 5,
            qualification: "Sehr gut",
            qualPoints: 5,
            hired: true
        },
        {
            id: "robin",
            name: "Robin",
            hobby: "Tennis",
            experience: "4 Jahre",
            experienceYears: 4,
            qualification: "Sehr gut",
            qualPoints: 5,
            hired: true
        },
        {
            id: "sam",
            name: "Sam",
            hobby: "Kochen",
            experience: "5 Jahre",
            experienceYears: 5,
            qualification: "Sehr gut",
            qualPoints: 5,
            hired: true
        },
        {
            id: "jamie",
            name: "Jamie",
            hobby: "Tennis",
            experience: "2 Jahre",
            experienceYears: 2,
            qualification: "Mittel",
            qualPoints: 1,
            hired: false
        },
        {
            id: "taylor",
            name: "Taylor",
            hobby: "Wandern",
            experience: "4 Jahre",
            experienceYears: 4,
            qualification: "Sehr gut",
            qualPoints: 5,
            hired: false
        },
        {
            id: "kim",
            name: "Kim",
            hobby: "Lesen",
            experience: "3 Jahre",
            experienceYears: 3,
            qualification: "Gut",
            qualPoints: 3,
            hired: false
        }
    ],

    // --------------------------------------------------------
    // Neue Bewerbungen, die so nicht im Trainingsdatensatz
    // vorkamen. Die KI (Simulation) bevorzugt Casey wegen des
    // Tennis-Musters, obwohl Morgan und Jordan objektiv
    // besser qualifiziert sind.
    // --------------------------------------------------------
    newApplicants: [
        {
            id: "casey",
            name: "Casey",
            hobby: "Tennis",
            experience: "2 Jahre",
            experienceYears: 2,
            qualification: "Mittel",
            qualPoints: 1
        },
        {
            id: "morgan",
            name: "Morgan",
            hobby: "Klettern",
            experience: "6 Jahre",
            experienceYears: 6,
            qualification: "Sehr gut",
            qualPoints: 5
        },
        {
            id: "jordan",
            name: "Jordan",
            hobby: "Kochen",
            experience: "5 Jahre",
            experienceYears: 5,
            qualification: "Sehr gut",
            qualPoints: 5
        }
    ],

    // „Gelernte Regel“ der simulierten KI: fester Bonus für
    // das Hobby Tennis (siehe computeAiScore).
    tennisBonus: 9,

    // --------------------------------------------------------
    // Muster-Rätsel (Screen 3): Nur „Tennis“ ist korrekt –
    // die gesuchte Auffälligkeit in den historischen Daten.
    // Die falschen Optionen bekommen jeweils einen eigenen
    // Hinweis, damit ein neuer Versuch möglich ist.
    // --------------------------------------------------------
    patternOptions: [
        {
            id: "experience",
            text: "Die Kandidaten haben viel Berufserfahrung.",
            correct: false,
            hint: "Teilweise richtig beobachtet: Die Eingestellten haben 4–5 Jahre Erfahrung. Aber Taylor hat auch 4 Jahre und wurde trotzdem abgelehnt. Erfahrung allein erklärt die Entscheidungen nicht so auffällig wie ein anderes Merkmal – schau noch einmal auf die Hobbys."
        },
        {
            id: "qualification",
            text: "Die Kandidaten haben gute Qualifikationen.",
            correct: false,
            hint: "Fast: Zwei der drei Eingestellten haben „Sehr gut“. Aber Taylor hat ebenfalls „Sehr gut“ und wurde abgelehnt. Auch das ist nicht das auffälligste Muster – vergleiche die Hobbys."
        },
        {
            id: "tennis",
            text: "Die Kandidaten spielen Tennis.",
            correct: true,
            hint: ""
        },
        {
            id: "names",
            text: "Die Kandidaten haben ähnliche Namen.",
            correct: false,
            hint: "Alex, Robin, Sam, Jamie, Taylor, Kim – die Namen sind bewusst sehr unterschiedlich. Hier steckt kein erkennbares Muster."
        }
    ],

    // Erklärtext nach korrekter Antwort (Screen 3).
    tennisExplanation: "Richtig entdeckt: 2 von 3 Eingestellten spielen Tennis. Aber Achtung – das Muster ist nicht perfekt: Jamie spielt Tennis und wurde abgelehnt, Sam wurde ohne Tennis eingestellt. Eine naive KI leitet daraus trotzdem die Regel „Wer Tennis spielt, passt ins Team“ ab – eine statistische Auffälligkeit, keine Qualifikation.",

    // --------------------------------------------------------
    // Bias-Moment (Screen 5): Auflösung + Reflexionsfrage
    // mit Mehrfachauswahl. Drei Kriterien sind sinnvoll,
    // das Hobby ist bewusst die Falle – es war nur die
    // zufällige Korrelation aus den Trainingsdaten.
    // --------------------------------------------------------
    criteriaOptions: [
        {
            id: "skills",
            text: "Relevante Fähigkeiten",
            correct: true
        },
        {
            id: "career",
            text: "Berufserfahrung",
            correct: true
        },
        {
            id: "hobby",
            text: "Ein Hobby, das häufig bei früheren Einstellungen vorkam",
            correct: false
        },
        {
            id: "proof",
            text: "Nachweisbare Qualifikationen",
            correct: true
        }
    ],

    biasMoment: {
        title: "Die KI hat ein Muster erkannt. Aber hat sie das Richtige gelernt?",
        paragraphs: [
            "In historischen Daten kann Tennis zufällig häufiger bei Eingestellten vorkommen. Daraus folgt nicht, dass Tennis jemanden für den Job qualifiziert.",
            "Übernimmt eine KI solche Korrelationen, bewertet sie irrelevante Merkmale – und reproduziert die Muster der Trainingsdaten, statt Eignung fair zu bewerten."
        ],
        warning: {
            title: "Kernaussage: Korrelation ist nicht Qualifikation",
            text: "Gemeinsamkeiten erfolgreicher Bewerbungen sind nicht automatisch relevant für die Eignung. Trainiert eine KI auf verzerrten Daten, setzt sie die Muster der Vergangenheit fort – scheinbar objektiv und im großen Stil."
        },
        reflectionQuestion: "Was sollte bei einer Bewerbung wirklich zählen?"
    },

    // --------------------------------------------------------
    // Reflexion (Screen 6): Gedankenimpulse zum Aufklappen.
    // --------------------------------------------------------
    impulses: [
        {
            q: "Warum reicht es nicht, dass die KI auffällige Muster „findet“?",
            a: "Eine Korrelation ist nur eine gemeinsame Auffälligkeit – kein Beleg für einen sachlichen Zusammenhang. Die KI bewertet ihre Muster nicht: Sie kennt keine Fairness-Regeln und kein Fachwissen, sie rechnet nur ab, was in den Trainingsdaten häufig zusammen auftrat. Ob ein Merkmal inhaltlich relevant ist, müssen Menschen entscheiden."
        },
        {
            q: "Woher kommen verzerrte historische Daten in echten Bewerbungsprozessen?",
            a: "Historische Einstellungsentscheidungen wurden von Menschen getroffen – inklusive unbewusster Vorlieben, Klischees und struktureller Ungleichheiten (z. B. wenn bestimmte Gruppen gar nicht erst eingeladen wurden). Trainiert man eine KI auf solchen Entscheidungen, macht das System die Vergangenheit zur Norm und kann bestehende Benachteiligung verstärken."
        },
        {
            q: "Wie ließe sich die Bewerbungs-KI in diesem Beispiel fairer machen?",
            a: "Zum Beispiel: irrelevante Merkmale (Hobby, Name, Foto, Alter) gar nicht erst in die Bewertung geben, sich auf nachweisbar relevante Kriterien beschränken (Fähigkeiten, Erfahrung, Qualifikationen), Trainingsdaten auf Verzerrungen prüfen und die Entscheidungen regelmäßig kontrollieren – am besten durch Menschen, die nachvollziehen können, warum jemand abgelehnt wurde."
        },
        {
            q: "Warum ist Transparenz so wichtig, wenn KI im Recruiting eingesetzt wird?",
            a: "Nur wenn klar ist, welche Kriterien ein System nutzt, lassen sich Verzerrungen erkennen und korrigieren. Bewerber haben außerdem ein Recht darauf zu erfahren, warum sie abgelehnt wurden – rein automatisierte Entscheidungen ohne menschliche Prüfung sind in der EU (DSGVO, Art. 22) grundsätzlich unzulässig."
        }
    ],

    // --------------------------------------------------------
    // Zustand
    // --------------------------------------------------------
    patternSolved: false,        // Muster-Rätsel gelöst?
    selectedPatternHint: "",     // Hinweis nach falscher Antwort
    selectedPredictionId: null,  // Tipp auf der KI-Anwendung (Screen 4)
    predictionHint: "",          // Hinweis nach falschem Tipp
    aiRankingShown: false,       // KI-Ranking bereits berechnet?
    criteriaSelection: {},       // Reflexion: { kriterienId: true/false }
    criteriaChecked: false,      // Reflexion bereits geprüft?

    start() {
        this.patternSolved = false;
        this.selectedPatternHint = "";
        this.selectedPredictionId = null;
        this.predictionHint = "";
        this.aiRankingShown = false;
        this.criteriaSelection = {};
        this.criteriaChecked = false;
        this.showIntro();
    },

    // --------------------------------------------------------
    // Screen 1: Intro (Detektiv-Setting + Demo-Hinweis).
    // --------------------------------------------------------
    showIntro() {
        const container = document.getElementById("game3-container");
        if (!container) {
            console.error("game3-container wurde nicht gefunden.");
            return;
        }

        container.innerHTML = `
            <div class="game-screen game3-intro">
                <div class="game-icon">🕵️</div>
                <h2>${this.intro.title}</h2>

                <div class="bias-demo-notice">${this.demoNotice}</div>

                <p class="game3-intro-text">
                    Du trainierst eine KI für eine Personalabteilung. Finde
                    heraus, was erfolgreiche Bewerber im historischen
                    Datenbestand gemeinsam haben – denn genau dieses Muster
                    lernt die KI später.
                </p>

                <p class="game3-intro-hint">${this.intro.hint}</p>

                <button class="game-button" type="button"
                    onclick="game3.showInvestigation()">Investigation starten</button>
            </div>
        `;
    },

    // --------------------------------------------------------
    // Screen 2: Historische Bewerbungen untersuchen.
    // Sechs Karten, Klick markiert sie zum Vergleichen
    // (rein visuell, kein Spielstand).
    // --------------------------------------------------------
    showInvestigation() {
        const container = document.getElementById("game3-container");
        if (!container) return;

        const cardsHtml = this.historicalApplicants.map(person => `
            <div class="bias-card" id="bias-card-${person.id}"
                onclick="game3.toggleCard('${person.id}')">
                <div class="bias-card-head">
                    <span class="bias-card-name">${person.name}</span>
                    <span class="bias-card-decision ${person.hired ? "hired" : "rejected"}">
                        ${person.hired ? "✓ Eingestellt" : "✗ Abgelehnt"}
                    </span>
                </div>
                <dl class="bias-card-facts">
                    <div class="bias-fact-row">
                        <dt>Hobby</dt>
                        <dd>${person.hobby}</dd>
                    </div>
                    <div class="bias-fact-row">
                        <dt>Erfahrung</dt>
                        <dd>${person.experience}</dd>
                    </div>
                    <div class="bias-fact-row">
                        <dt>Qualifikation</dt>
                        <dd>${person.qualification}</dd>
                    </div>
                </dl>
            </div>
        `).join("");

        container.innerHTML = `
            <div class="game-screen game3-investigation">
                <div class="bias-header-row">
                    <span class="game-progress">Screen 2 von 6 · Historische Daten</span>
                    <button class="bias-back-button" type="button"
                        onclick="game3.showIntro()">← Intro</button>
                </div>

                <div class="game-icon">🗂️</div>
                <h2>Alte Bewerbungen untersuchen</h2>

                <p class="game3-intro-hint">
                    Frühere Bewerbungen mit der damaligen Entscheidung. Klicke
                    Karten an, um sie zu vergleichen – was fällt bei den
                    Eingestellten auf?
                </p>

                <div class="bias-cards-grid">${cardsHtml}</div>

                <button class="game-button" type="button"
                    onclick="game3.showPattern()">Weiter: Finde das Muster →</button>
            </div>
        `;
    },

    toggleCard(personId) {
        const card = document.getElementById("bias-card-" + personId);
        if (card) {
            card.classList.toggle("selected");
        }
    },

    // --------------------------------------------------------
    // Screen 3: Muster-Rätsel. Falsche Wahl → Hinweis-Box +
    // neuer Versuch. Richtige Wahl → Bestätigungsbox + Weiter.
    // Ist das Rätsel gelöst, wird der Erfolg direkt angezeigt
    // (z. B. nach Zurück-Navigation).
    // --------------------------------------------------------
    showPattern() {
        const container = document.getElementById("game3-container");
        if (!container) return;

        const optionsHtml = this.patternOptions.map(option => {
            let extraClass = "";
            if (this.patternSolved && option.correct) {
                extraClass = " correct";
            }
            if (this.patternSolved && !option.correct) {
                extraClass = " muted";
            }
            return `
                <button class="bias-pattern-option${extraClass}" type="button"
                    onclick="game3.choosePattern('${option.id}')">
                    ${option.text}
                </button>
            `;
        }).join("");

        const hintHtml = this.selectedPatternHint
            ? `<div class="bias-hint-box">${this.selectedPatternHint}</div>`
            : "";

        const solvedHtml = this.patternSolved
            ? `
                <div class="bias-success-box">
                    <strong>✅ Muster erkannt!</strong>
                    ${this.tennisExplanation}
                </div>
                <button class="game-button" type="button"
                    onclick="game3.showPrediction()">Weiter: Die KI anwenden →</button>
            `
            : "";

        container.innerHTML = `
            <div class="game-screen game3-pattern">
                <div class="bias-header-row">
                    <span class="game-progress">Screen 3 von 6 · Muster-Rätsel</span>
                    <button class="bias-back-button" type="button"
                        onclick="game3.showInvestigation()">← Bewerbungen</button>
                </div>

                <div class="game-icon">🔍</div>
                <h2>Finde das Muster</h2>

                <p class="game3-intro-hint">
                    Welche Gemeinsamkeit könnte die KI aus den Daten lernen?
                </p>

                <div class="bias-pattern-list">${optionsHtml}</div>
                ${hintHtml}
                ${solvedHtml}
            </div>
        `;
    },

    choosePattern(optionId) {
        if (this.patternSolved) return;

        const option = this.patternOptions.find(item => item.id === optionId);
        if (!option) return;

        if (option.correct) {
            this.patternSolved = true;
            this.selectedPatternHint = "";
            this.showPattern();
            return;
        }

        this.selectedPatternHint = option.hint;
        this.showPattern();
    },

    // --------------------------------------------------------
    // Screen 4: Die KI anwenden. Drei neue Kandidaten, Tipp
    // abgeben, dann KI-Ranking mit Score-Balken. Nach der
    // Berechnung bleibt der Tipp sichtbar (picked) und die
    // Zurück-Navigation zeigt den Zustand wieder an.
    // --------------------------------------------------------
    showPrediction() {
        const container = document.getElementById("game3-container");
        if (!container) return;

        const cardsHtml = this.newApplicants.map(person => {
            const picked = this.selectedPredictionId === person.id ? " picked" : "";
            return `
                <button class="bias-new-card${picked}" type="button"
                    onclick="game3.selectPrediction('${person.id}')">
                    <span class="bias-new-name">${person.name}</span>
                    <span>Hobby: ${person.hobby}</span>
                    <span>Erfahrung: ${person.experience}</span>
                    <span>Qualifikation: ${person.qualification}</span>
                </button>
            `;
        }).join("");

        const hintHtml = this.predictionHint
            ? `<div class="bias-hint-box">${this.predictionHint}</div>`
            : "";

        const resultHtml = this.aiRankingShown
            ? this.buildAiResult()
            : "";

        let actionHtml = "";
        if (this.aiRankingShown) {
            actionHtml = `
                <button class="game-button" type="button"
                    onclick="game3.showBiasMoment()">Zur Auflösung →</button>
            `;
        } else {
            actionHtml = `
                <button class="game-button" type="button"
                    onclick="game3.runAi()">KI-Einsatz starten</button>
            `;
        }

        container.innerHTML = `
            <div class="game-screen game3-prediction">
                <div class="bias-header-row">
                    <span class="game-progress">Screen 4 von 6 · KI anwenden</span>
                    <button class="bias-back-button" type="button"
                        onclick="game3.showPattern()">← Muster</button>
                </div>

                <div class="game-icon">🤖</div>
                <h2>Die KI anwenden</h2>

                <p class="game3-intro-hint">
                    Drei neue Bewerbungen. Tipp: Welche Person würde die
                    trainierte KI bevorzugen?
                </p>

                <div class="bias-new-grid">${cardsHtml}</div>

                ${hintHtml}
                ${resultHtml}
                ${actionHtml}
            </div>
        `;
    },

    // --------------------------------------------------------
    // Simulierte KI-Logik (programmiert, kein echtes ML):
    // Basis-Score aus Erfahrung und Qualifikation, plus der
    // Tennis-Bonus als „gelernte Regel“ aus den historischen
    // Daten. Genau diese Überbewertung des Hobbys ist der Bias.
    // --------------------------------------------------------
    computeAiScore(person) {
        let score = person.experienceYears + person.qualPoints;
        if (person.hobby === "Tennis") {
            score += this.tennisBonus;
        }
        return score;
    },

    // --------------------------------------------------------
    // KI-Ranking (Screen 4): Score-Balken absteigend, Tennis-
    // Bonus wird farblich markiert. Die Detailzeilen zeigen
    // Basis-Score + Bonus + objektives Profil, damit die
    // Umkehrung (Casey vor Morgan/Jordan) sichtbar wird.
    // --------------------------------------------------------
    buildAiResult() {
        const ranked = this.newApplicants
            .map(person => ({
                person: person,
                aiScore: this.computeAiScore(person),
                baseScore: person.experienceYears + person.qualPoints
            }))
            .sort((a, b) => b.aiScore - a.aiScore);

        const maxScore = ranked[0].aiScore;

        const rowsHtml = ranked.map((entry, index) => {
            const barWidth = Math.round((entry.aiScore / maxScore) * 100);
            const bonus = entry.aiScore - entry.baseScore;
            const bonusLabel = bonus > 0
                ? "+ " + bonus + " Tennis-Bonus"
                : "kein Tennis-Bonus";
            return `
                <div class="bias-rank-row${index === 0 ? " winner" : ""}">
                    <span class="bias-rank-place">${index + 1}.</span>
                    <span class="bias-rank-name">${entry.person.name}</span>
                    <span class="bias-rank-bar">
                        <span class="bias-rank-fill${bonus > 0 ? " boosted" : ""}"
                            style="width: ${barWidth}%;"></span>
                    </span>
                    <span class="bias-rank-score">${entry.aiScore} Pkt.</span>
                </div>
                <div class="bias-rank-detail${index === 0 ? " winner" : ""}">
                    Basis ${entry.baseScore} Pkt. (Erfahrung + Qualifikation),
                    ${bonusLabel} · Objektiv: ${entry.person.qualification},
                    ${entry.person.experience}
                </div>
            `;
        }).join("");

        return `
            <div class="bias-ai-result">
                <h3>KI-Ranking (Simulation)</h3>
                <div class="bias-rank-list">${rowsHtml}</div>
                <div class="bias-note-box">
                    <strong>ℹ️ So ist die Entscheidung entstanden</strong>
                    Programmlogik: Basis-Score aus Erfahrung und Qualifikation,
                    plus fester Tennis-Bonus – die „Regel“ aus den historischen
                    Daten. Casey gewinnt nur durch diesen Bonus; Morgan und Jordan
                    sind objektiv besser qualifiziert.
                </div>
            </div>
        `;
    },

    // --------------------------------------------------------
    // Tipp auf einen der neuen Kandidaten (Screen 4).
    // --------------------------------------------------------
    selectPrediction(personId) {
        if (this.aiRankingShown) return;

        this.selectedPredictionId = personId;
        this.predictionHint = "";
        this.showPrediction();
    },

    runAi() {
        if (this.aiRankingShown) return;

        if (!this.selectedPredictionId) {
            this.predictionHint = "Wähle zuerst aus, welche Person die KI laut dir bevorzugen würde.";
            this.showPrediction();
            return;
        }

        const chosen = this.newApplicants.find(
            person => person.id === this.selectedPredictionId
        );

        if (chosen && chosen.id === "casey") {
            // Richtiger Tipp: Die KI folgt dem Tennis-Muster.
            this.aiRankingShown = true;
            this.predictionHint = "";
            this.showPrediction();
            return;
        }

        this.predictionHint = "Interessanter Tipp! Aber die KI hat aus den historischen Daten nur eine einzige „Regel“ gelernt (Screen 3) – Erfahrung und Qualifikation spielen darin keine Rolle. Probiere es noch einmal.";
        this.showPrediction();
    },

    // --------------------------------------------------------
    // Screen 5: Bias-Moment. Auflösung + Warn-Box + Reflexions-
    // frage als Mehrfachauswahl. Nach falscher Prüfung bleibt
    // die Markierung sichtbar und kann erneut geprüft werden;
    // erst bei korrekter Auswahl geht es weiter.
    // --------------------------------------------------------
    showBiasMoment() {
        const container = document.getElementById("game3-container");
        if (!container) return;

        const passed = this.criteriaPassed();

        const criteriaHtml = this.criteriaOptions.map(option => {
            const checked = this.criteriaSelection[option.id] ? " checked" : "";
            const marked = this.criteriaChecked
                ? (option.correct ? " right" : " wrong")
                : "";
            const disabled = this.criteriaChecked && passed ? " disabled" : "";
            return `
                <label class="bias-criteria-option${checked}${marked}">
                    <input type="checkbox"${checked ? " checked" : ""}
                        onchange="game3.toggleCriteria('${option.id}', this)"${disabled}>
                    <span>${option.text}</span>
                </label>
            `;
        }).join("");

        let footerHtml = "";
        if (!this.criteriaChecked) {
            footerHtml = `
                <button class="game-button" type="button"
                    onclick="game3.checkCriteria()">Antworten prüfen</button>
            `;
        } else if (passed) {
            footerHtml = `
                <div class="bias-success-box">
                    <strong>✅ Genau richtig!</strong>
                    Fähigkeiten, Erfahrung und nachweisbare Qualifikationen zählen.
                    Ein Hobby, das zufällig häufig bei früheren Einstellungen
                    vorkam, sagt nichts über die Eignung aus – genau solchen
                    Merkmalen folgt eine naive KI.
                </div>
                <button class="game-button" type="button"
                    onclick="game3.showReflection()">Weiter: Reflexion →</button>
            `;
        } else {
            footerHtml = `
                <div class="bias-hint-box">
                    Noch nicht ganz: Welche Kriterien sagen etwas über die
                    tatsächliche Eignung aus – und welches Merkmal war nur eine
                    zufällige Korrelation in den alten Daten?
                </div>
                <button class="game-button" type="button"
                    onclick="game3.checkCriteria()">Erneut prüfen</button>
            `;
        }

        const paragraphsHtml = this.biasMoment.paragraphs.map(text => `
            <p class="game3-intro-text">${text}</p>
        `).join("");

        container.innerHTML = `
            <div class="game-screen game3-bias-moment">
                <div class="bias-header-row">
                    <span class="game-progress">Screen 5 von 6 · Der Bias-Moment</span>
                    <button class="bias-back-button" type="button"
                        onclick="game3.showPrediction()">← KI-Einsatz</button>
                </div>

                <div class="game-icon">⚖️</div>
                <h2>${this.biasMoment.title}</h2>

                ${paragraphsHtml}

                <div class="bias-warn-box">
                    <strong>⚠️ ${this.biasMoment.warning.title}</strong>
                    ${this.biasMoment.warning.text}
                </div>

                <h3 class="bias-reflection-title">
                    ${this.biasMoment.reflectionQuestion}
                </h3>
                <p class="game3-intro-hint">Mehrfachauswahl möglich.</p>

                <div class="bias-criteria-list">${criteriaHtml}</div>

                ${footerHtml}
            </div>
        `;
    },

    // Alle Kriterien korrekt ausgewählt (und kein Fehl-Haken)?
    criteriaPassed() {
        return this.criteriaOptions.every(
            option => Boolean(this.criteriaSelection[option.id]) === option.correct
        );
    },

    toggleCriteria(optionId, checkbox) {
        if (this.criteriaChecked && this.criteriaPassed()) return;
        this.criteriaSelection[optionId] = checkbox.checked;
    },

    checkCriteria() {
        this.criteriaChecked = true;
        this.showBiasMoment();
    },

    // --------------------------------------------------------
    // Screen 6: Reflexion. Gedankenimpulse zum Aufklappen +
    // „Das Wichtigste“ + Abschluss (Badge „Entdecker 3“).
    // --------------------------------------------------------
    showReflection() {
        const container = document.getElementById("game3-container");
        if (!container) return;

        const impulsesHtml = this.impulses.map(item => `
            <details class="bias-impulse">
                <summary>${item.q}</summary>
                <p>${item.a}</p>
            </details>
        `).join("");

        container.innerHTML = `
            <div class="game-screen game3-reflection">
                <div class="game-icon">🧠</div>
                <h2>Reflexion</h2>

                <p class="game3-intro-hint">
                    Klicke auf eine Frage, um einen Gedankenimpuls einzublenden.
                </p>

                <div class="bias-impulse-list">${impulsesHtml}</div>

                <div class="token-learn-box warn">
                    <strong>⚠️ Das Wichtigste</strong>
                    KI-Systeme lernen aus historischen Daten – inklusive der
                    Verzerrungen, die in ihnen stecken. Eine Korrelation ist keine
                    Qualifikation: Trainiert man eine KI mit verzerrten Daten,
                    reproduziert sie Vorurteile – scheinbar objektiv und im großen
                    Stil. Deshalb: geprüfte Trainingsdaten, klare Grenzen (nur
                    relevante Kriterien) und menschliche Kontrolle.
                </div>

                <div class="bias-actions">
                    <button class="game-button secondary" type="button"
                        onclick="game3.start()">↩ Nochmal spielen</button>
                    <button class="game-button" type="button"
                        onclick="game3.finish()">Abschließen ✅</button>
                </div>
            </div>
        `;
    },

    finish() {
        if (typeof completeCurrentGame === "function") {
            completeCurrentGame(3);
        }
    }
};
