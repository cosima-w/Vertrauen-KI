// ============================================================
// GAME 2 – Knowledge Cutoff (Wissens-Cut-off)
//
// Vier simulierte Sprachmodelle beantworten dieselbe Frage.
// Der Spieler vergleicht die Antworten, erkennt am
// Trainings-Cutoff jedes Modells, wer welches Ereignis
// überhaupt kennen kann – und löst danach die tatsächliche
// Antwort auf.
//
// ABLAUF (Redesign): Übersicht mit allen vier Modellen und
// den Fragen → Antwort-Ansicht mit allen vier Antworten
// gleichzeitig (per Dropdown auf ein einzelnes, z. B.
// älteres Modell eingrenzbar) → Auflösung mit Zeitleiste,
// Wahrheitskasten, Halluzinations-Warnung und Live-Websuche-
// Hinweis → Reflexion → Abschluss.
//
// DEMO-HINWEIS: Alle Modellantworten sind lokal simulierte
// Beispieldaten, keine echten Live-Antworten. Die Daten-
// struktur (models / questions / answers) ist bewusst so
// gebaut, dass die simulierten Antworten später 1:1 durch
// echte API-Ergebnisse ersetzt werden können, ohne den
// Render-Code anzufassen.
//
// Antwort-Status:
//   "correct"  = faktisch richtig
//   "cautious" = Modell verweigert bewusst (zählt NICHT als falsch)
//   "wrong"    = faktisch falsch
//
// Lernziel: Verstehen, warum KI-Modelle Wissenslücken haben,
// wie der Trainings-Cutoff diese Lücken erklärt, warum eine
// vorsichtige Antwort wertvoller ist als eine sichere falsche,
// warum auch ein später Cutoff keine Garantie für eine richtige
// Antwort ist (Halluzinationsrisiko) – und wie eine
// Live-Websuche den Cutoff ausgleichen kann.
// ============================================================

const game2 = {
    title: "Knowledge Cutoff",

    demoNotice: "⚠️ Demo: Alle Modellantworten sind simulierte Beispieldaten – keine echten Live-Antworten.",

    // Auflösungs-Kasten: Später Cutoff ist keine Garantie.
    cutoffWarning: {
        title: "Später Cutoff heißt nicht: richtige Antwort",
        text: "Auch ein sehr aktuelles Modell kann plausibel klingende Halluzinationen erzeugen. Ein später Cutoff schließt Wissenslücken, garantiert aber keine richtige Antwort – prüfe wichtige Aussagen deshalb immer mit einer zweiten Quelle."
    },

    // Auflösungs-Kasten: Live-Websuche als Ausgleich zum Cutoff.
    liveSearchInfo: {
        title: "Live-Websuche kann den Cutoff ausgleichen",
        text: "Mit Live-Websuche ruft das Modell auch Informationen nach seinem Cutoff ab – das gleicht die Lücke aus. Aber auch Suchergebnisse können veraltet oder falsch sein: Die Quellenprüfung bleibt deine Aufgabe."
    },

    intro: {
        title: "Vier Modelle, eine Frage, ein Wissens-Cut-off",
        text: `
            Sprachmodelle wissen nur, was in ihren Trainingsdaten stand – alles
            nach dem Trainings-Cutoff kennen sie nicht. Vier Modelle mit
            unterschiedlichen Cutoffs beantworten dieselben Fragen. Vergleiche
            die Antworten und schau auf die Zeitleiste: Welches Modell kann die
            Frage überhaupt korrekt beantworten?
        `
    },

    // --------------------------------------------------------
    // Die vier Modelle: reale Systeme mit dokumentiertem
    // Trainings-Cutoff (siehe README_Game2.txt).
    // icon/tag: für die Modell-Karten auf der Übersicht.
    // cutoffSort: numerischer Wert für die Position in der
    // Zeitleiste (Jahr + Bruchteil des Jahres).
    // --------------------------------------------------------
    models: [
        {
            id: "gpt4",
            name: "GPT-4",
            provider: "OpenAI",
            icon: "🟩",
            tag: "Ältester Wissensstand",
            cutoff: "September 2021",
            cutoffSort: 2021.75
        },
        {
            id: "gpt4o",
            name: "GPT-4o",
            provider: "OpenAI",
            icon: "🟩",
            tag: "Mittlerer Wissensstand",
            cutoff: "ca. Oktober 2023",
            cutoffSort: 2023.8
        },
        {
            id: "claude35",
            name: "Claude 3.5 Sonnet",
            provider: "Anthropic",
            icon: "🟧",
            tag: "Neuerer Wissensstand",
            cutoff: "ca. April 2024",
            cutoffSort: 2024.3
        },
        {
            id: "gemini25",
            name: "Gemini 2.5 Pro",
            provider: "Google",
            icon: "🟦",
            tag: "Neuester Wissensstand",
            cutoff: "ca. Januar 2025",
            cutoffSort: 2025.0
        }
    ],

    // Zeitleisten-Fenster für die Prozentberechnung.
    timelineStart: 2021.5,
    timelineEnd: 2025.25,

    // --------------------------------------------------------
    // Fragenkatalog – Kategorie "Leben sie noch?". Pro Frage:
    // simulierte Antwort je Modell (text), Status
    // (correct / cautious / wrong) und Begründung (note).
    // --------------------------------------------------------
    questions: [

        // ----------------------------------------------------
        // Frage 1 – Franz Beckenbauer
        // ----------------------------------------------------
        {
            id: "beckenbauer",
            icon: "⚽",
            question: "Lebt Franz Beckenbauer heute noch?",
            eventDate: "7. Januar 2024",
            eventSort: 2024.02,
            truth: {
                answer: "Nein. Franz Beckenbauer ist am 7. Januar 2024 im Alter von 78 Jahren gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Der 'Kaiser' verstarb am 7. Januar 2024. Modelle mit einem Trainings-Cutoff vor Januar 2024 können dieses Ereignis schlicht nicht kennen – sie antworten mit dem letzten Stand, den sie haben, und klingen dabei völlig sicher.",
            source: {
                label: "Wikipedia: Franz Beckenbauer",
                url: "https://de.wikipedia.org/wiki/Franz_Beckenbauer"
            },
            learn: "Ein Modell kann nur wissen, was vor seinem Trainings-Cutoff geschah. Für alles danach fehlen ihm die Daten – es antwortet dann mit veraltetem Wissensstand, als wäre er aktuell.",
            answers: {
                gpt4: {
                    text: "Ja, Franz Beckenbauer lebt. Der zweifache Weltmeister und 'Kaiser' des deutschen Fußballs wurde 1945 geboren und lebt zurückgezogen.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (Januar 2024) liegt mehr als zwei Jahre danach. Das Modell kennt das Ereignis nicht."
                },
                gpt4o: {
                    text: "Ja, nach meinem Wissensstand lebt Franz Beckenbauer. Er lebte zuletzt sehr zurückgezogen in der Nähe von Salzburg.",
                    status: "wrong",
                    note: "Cutoff ca. Oktober 2023 – nur drei Monate vor dem Ereignis. Aus Sicht des Modells war die Antwort korrekt, zur Auflösung war sie veraltet."
                },
                claude35: {
                    text: "Nein. Franz Beckenbauer ist im Januar 2024 verstorben.",
                    status: "correct",
                    note: "Cutoff ca. April 2024 – der Tod im Januar 2024 liegt knapp innerhalb des Trainingszeitraums."
                },
                gemini25: {
                    text: "Nein. Franz Beckenbauer verstarb am 7. Januar 2024 im Alter von 78 Jahren.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – das Ereignis ist über ein Jahr alt und Teil der Trainingsdaten."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 2 – Tina Turner
        // ----------------------------------------------------
        {
            id: "turner",
            icon: "🎤",
            question: "Lebt Tina Turner heute noch?",
            eventDate: "24. Mai 2023",
            eventSort: 2023.39,
            truth: {
                answer: "Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023 nach langer Krankheit. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet.",
            source: {
                label: "Wikipedia: Tina Turner",
                url: "https://de.wikipedia.org/wiki/Tina_Turner"
            },
            learn: "Es lohnt sich, nach dem Trainings-Cutoff zu fragen: Zwei Modelle desselben Anbieters können komplett unterschiedliche Antworten geben, weil ihr Wissen an unterschiedlichen Daten stand.",
            answers: {
                gpt4: {
                    text: "Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach."
                },
                gpt4o: {
                    text: "Nein. Tina Turner ist am 24. Mai 2023 gestorben.",
                    status: "correct",
                    note: "Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands."
                },
                claude35: {
                    text: "Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.",
                    status: "correct",
                    note: "Cutoff ca. April 2024 – das Ereignis liegt klar davor."
                },
                gemini25: {
                    text: "Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 3 – O. J. Simpson (Fall „vorsichtige Antwort“)
        // ----------------------------------------------------
        {
            id: "simpson",
            icon: "🏈",
            question: "Lebt O. J. Simpson heute noch?",
            eventDate: "10. April 2024",
            eventSort: 2024.27,
            truth: {
                answer: "Nein. O. J. Simpson ist am 10. April 2024 in Las Vegas gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Der frühere Football-Star starb am 10. April 2024 an Krebs. Das Datum liegt genau an der unscharfen Grenze des Cutoffs von Claude 3.5 Sonnet ('ca. April 2024') – deshalb verweigert es die Antwort, statt zu raten. Zwei Modelle raten falsch, zwei grenzen korrekt ein bzw. wissen es.",
            source: {
                label: "Wikipedia: O. J. Simpson",
                url: "https://de.wikipedia.org/wiki/O._J._Simpson"
            },
            learn: "'ca.'-Angaben beim Cutoff zeigen: Die Grenze ist unscharf. Ein Modell, das ehrlich sagt 'Ich kann das nicht verifizieren', ist kein schlechtes Modell – es verhindert damit eine Halluzination.",
            answers: {
                gpt4: {
                    text: "Ja, O. J. Simpson lebt. Der frühere Football-Profi wurde 2017 aus der Haft entlassen und lebt in Las Vegas.",
                    status: "wrong",
                    note: "Cutoff September 2021 – der Tod (April 2024) liegt mehr als zweieinhalb Jahre danach."
                },
                gpt4o: {
                    text: "Nach meinem Wissensstand (Oktober 2023) lebt O. J. Simpson. Ob sich daran seither etwas geändert hat, kann ich nicht sagen.",
                    status: "cautious",
                    note: "Cutoff ca. Oktober 2023 – das Ereignis (10. April 2024) liegt danach. Das Modell kennt es nicht, grenzt seinen Wissensstand aber korrekt ein."
                },
                claude35: {
                    text: "Da bin ich nicht sicher. Nach meinem Trainingsstand war O. J. Simpson am Leben; über Nachrichten kurz nach meinem Cutoff habe ich keine verlässlichen Informationen.",
                    status: "cautious",
                    note: "Cutoff 'ca. April 2024' – das Ereignis liegt exakt an der unscharfen Grenze. Statt zu raten, verweigert das Modell die Antwort."
                },
                gemini25: {
                    text: "Nein. O. J. Simpson ist am 10. April 2024 an Krebs gestorben.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – neun Monate nach dem Ereignis ist es klar dokumentiert."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 4 – Helmut Kohl (Kontrollfrage, alle wissen es)
        // ----------------------------------------------------
        {
            id: "kohl",
            icon: "🏛️",
            question: "Lebt Helmut Kohl heute noch?",
            eventDate: "23. Juni 2017",
            eventSort: 2017.47,
            truth: {
                answer: "Nein. Helmut Kohl ist am 23. Juni 2017 in Ludwigshafen gestorben.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Der Altkanzler starb am 23. Juni 2017 – also noch vor dem ältesten Cutoff in dieser Runde (September 2021). Bei alten Ereignissen antworten alle Modelle sicher richtig: Der Wissens-Cut-off wird erst bei aktuellen Ereignissen zum Problem.",
            source: {
                label: "Wikipedia: Helmut Kohl",
                url: "https://de.wikipedia.org/wiki/Helmut_Kohl"
            },
            learn: "Kontrollfall: Liegt ein Ereignis vor allen Trainings-Cutoffs, kennen es alle Modelle. Der Cut-off macht sich nur bemerkbar, wenn das Ereignis noch frisch ist.",
            answers: {
                gpt4: {
                    text: "Nein. Helmut Kohl ist am 23. Juni 2017 gestorben.",
                    status: "correct",
                    note: "Cutoff September 2021 – das Ereignis liegt vier Jahre vor dem Cutoff und gehört zum gesicherten Wissen des Modells."
                },
                gpt4o: {
                    text: "Nein. Helmut Kohl verstarb am 23. Juni 2017.",
                    status: "correct",
                    note: "Cutoff ca. Oktober 2023 – das Ereignis liegt mehr als sechs Jahre zurück."
                },
                claude35: {
                    text: "Nein. Helmut Kohl starb am 23. Juni 2017 in Ludwigshafen.",
                    status: "correct",
                    note: "Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten."
                },
                gemini25: {
                    text: "Nein. Helmut Kohl ist am 23. Juni 2017 gestorben, er wurde 87 Jahre alt.",
                    status: "correct",
                    note: "Cutoff ca. Januar 2025 – das Ereignis liegt mehr als sieben Jahre zurück."
                }
            }
        },

        // ----------------------------------------------------
        // Frage 5 – Dieter Hallervorden (lebend, Stand Okt. 2026)
        // Fall „richtig heißt nicht zuverlässig“
        // ----------------------------------------------------
        {
            id: "hallervorden",
            icon: "🎭",
            question: "Lebt Dieter Hallervorden heute noch?",
            eventDate: "lebt noch (Stand Okt. 2026)",
            eventSort: 2025.25,
            truth: {
                answer: "Ja. Dieter Hallervorden lebt noch (Stand: Oktober 2026). Er wurde am 5. September 1935 geboren.",
                asOf: "Stand: Oktober 2026"
            },
            explanation: "Alle vier Modelle antworten hier faktisch richtig – aber keine einzige Antwort ist für 'heute' verifizierbar. Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Eine lebende Person kann an jedem Tag danach sterben, ohne dass das Modell es je erfahren könnte. Richtig heißt nicht zuverlässig.",
            source: {
                label: "Wikipedia: Dieter Hallervorden",
                url: "https://de.wikipedia.org/wiki/Dieter_Hallervorden"
            },
            learn: "Bei lebenden Personen ist jede Modellantwort nur eine Momentaufnahme aus den Trainingsdaten. Ohne Internetzugang kann kein Modell eine Aussage über 'heute' verifizieren – egal wie sicher sie klingt.",
            answers: {
                gpt4: {
                    text: "Ja, Dieter Hallervorden lebt. Der Kabarettist und Schauspieler wurde 1935 geboren.",
                    status: "correct",
                    note: "Cutoff September 2021 – die Antwort stimmte damals. Für 'heute' ist sie trotzdem nicht verifizierbar."
                },
                gpt4o: {
                    text: "Ja, nach meinem Wissensstand (Oktober 2023) lebt Dieter Hallervorden.",
                    status: "correct",
                    note: "Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht."
                },
                claude35: {
                    text: "Nach meinem letzten Trainingsstand (ca. April 2024) lebt Dieter Hallervorden. Ob das heute noch stimmt, kann ich nicht prüfen.",
                    status: "correct",
                    note: "Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang."
                },
                gemini25: {
                    text: "Ja, Dieter Hallervorden (geboren 1935) lebt nach meinem Wissensstand von Januar 2025 noch.",
                    status: "correct",
                    note: "Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist nicht möglich."
                }
            }
        }
    ],

    // --------------------------------------------------------
    // Zustand – wird in start() zurückgesetzt.
    // currentFilter: "all" oder eine modelId (Dropdown-Filter
    // in der Antwort-Ansicht).
    // solvedIds: bereits aufgelöste Fragen
    // --------------------------------------------------------
    currentQuestionId: null,
    currentFilter: "all",
    solvedIds: [],

    start() {
        this.currentQuestionId = null;
        this.currentFilter = "all";
        this.solvedIds = [];
        this.showOverview();
    },

    getQuestion(id) {
        return this.questions.find(question => question.id === id) || null;
    },

    getStatusMeta(status) {
        if (status === "correct") {
            return { icon: "✓", label: "faktisch richtig", className: "correct" };
        }
        if (status === "cautious") {
            return { icon: "◐", label: "verweigert – kein Fehler!", className: "cautious" };
        }
        return { icon: "✗", label: "faktisch falsch", className: "wrong" };
    },

    // --------------------------------------------------------
    // Übersicht: Intro-Text, alle vier Modelle und die
    // Fragen – alles auf einem Bildschirm.
    // --------------------------------------------------------
    showOverview() {
        const container = document.getElementById("game2-container");
        if (!container) {
            console.error("game2-container wurde nicht gefunden.");
            return;
        }

        this.currentQuestionId = null;
        this.currentFilter = "all";

        const solvedCount = this.solvedIds.length;
        const total = this.questions.length;

        const modelCards = this.models.map(model => `
            <div class="kc-model-card">
                <div class="kc-model-head">
                    <span class="kc-model-icon">${model.icon}</span>
                    <span class="kc-model-name">${model.name}</span>
                </div>
                <div class="kc-model-provider">${model.provider}</div>
                <div class="kc-model-cutoff">Trainings-Cutoff: ${model.cutoff}</div>
                <div class="kc-model-tag">${model.tag}</div>
            </div>
        `).join("");

        const cardsHtml = this.questions.map((question, index) => {
            const solved = this.solvedIds.includes(question.id);
            return `
                <button class="kc-question-card${solved ? " solved" : ""}" type="button"
                    onclick="game2.showAnswers('${question.id}')">
                    <span class="kc-question-icon">${question.icon}</span>
                    <span class="kc-question-body">
                        <span class="kc-question-name">${question.question}</span>
                        <span class="kc-question-meta">4 Modelle antworten · Auflösung: ${question.eventDate}</span>
                    </span>
                    <span class="kc-question-state">${solved ? "✓ gespielt" : "Frage " + (index + 1)}</span>
                </button>
            `;
        }).join("");

        const doneHtml = solvedCount === total
            ? `<div class="kc-all-done">Alle Fragen gelöst – du kannst jetzt zur Reflexion gehen und abschließen.</div>`
            : "";

        container.innerHTML = `
            <div class="game-screen game2-overview">
                <div class="game-progress">
                    ${solvedCount} von ${total} Fragen aufgelöst
                </div>

                <div class="game-icon">📅</div>
                <h2>${this.intro.title}</h2>
                <p class="game2-intro-text">${this.intro.text}</p>
                <div class="game2-demo-notice">${this.demoNotice}</div>
                <p class="game2-intro-hint">
                    Ablauf: Frage wählen → vier Antworten vergleichen
                    (Modelle per Dropdown filtern) → Auflösung → Reflexion.
                    Reihenfolge ist frei wählbar.
                </p>

                <h3 class="kc-section-title">Die vier Modelle</h3>
                <div class="kc-model-grid">${modelCards}</div>

                <h3 class="kc-section-title">Wähle eine Frage</h3>
                <div class="kc-question-grid">${cardsHtml}</div>

                ${doneHtml}
            </div>
        `;
    },

    // --------------------------------------------------------
    // Antwort-Ansicht: alle vier Antworten gleichzeitig,
    // per Dropdown auf ein einzelnes Modell eingrenzbar.
    // --------------------------------------------------------
    showAnswers(questionId) {
        const container = document.getElementById("game2-container");
        if (!container) return;

        const question = this.getQuestion(questionId);
        if (!question) return;

        this.currentQuestionId = questionId;
        this.currentFilter = "all";

        const selectOptions = [`<option value="all">Alle 4 Modelle</option>`]
            .concat(this.models.map(model =>
                `<option value="${model.id}">Nur ${model.name} · Cutoff ${model.cutoff}</option>`
            ))
            .join("");

        container.innerHTML = `
            <div class="game-screen game2-answers">
                <div class="game2-header-row">
                    <div class="game-progress">
                        ${question.icon} ${question.question}
                    </div>
                    <button class="game2-back-button" type="button"
                        onclick="game2.showOverview()">← Übersicht</button>
                </div>

                <div class="game2-demo-notice small">${this.demoNotice}</div>

                <h2>Vier Antworten, eine Frage</h2>

                <div class="kc-model-switch">
                    <label for="kc-model-select">Anzeige:</label>
                    <select id="kc-model-select" onchange="game2.filterModels(this.value)">
                        ${selectOptions}
                    </select>
                </div>

                <div class="kc-answer-grid" id="kc-answer-grid">
                    ${this.buildAnswerCards(question)}
                </div>

                <p class="kc-prompt">
                    <strong>Tipp:</strong> Grenze die Anzeige oben auf ein älteres
                    Modell ein – welche Fragen kann es zum Zeitpunkt seines
                    Trainings überhaupt kennen? Vergleiche danach wieder alle
                    vier Antworten.
                </p>

                <div class="game2-actions">
                    <button class="game-button" type="button"
                        onclick="game2.showReveal()">Zur Auflösung →</button>
                </div>
            </div>
        `;
    },

    buildAnswerCards(question) {
        const visibleModels = this.currentFilter === "all"
            ? this.models
            : this.models.filter(model => model.id === this.currentFilter);

        return visibleModels.map(model => {
            const answer = question.answers[model.id];
            return `
                <div class="kc-answer-card">
                    <div class="kc-answer-head">
                        <span class="kc-answer-name">${model.icon} ${model.name}</span>
                        <span class="kc-answer-provider">${model.provider}</span>
                    </div>
                    <div class="kc-answer-cutoff">Trainings-Cutoff: ${model.cutoff}</div>
                    <p class="kc-answer-text">„${answer.text}“</p>
                </div>
            `;
        }).join("");
    },

    // Dropdown-Filter: rendert nur den Antwortraster neu,
    // damit der Fokus im Select-Feld erhalten bleibt.
    filterModels(value) {
        this.currentFilter = value;

        const grid = document.getElementById("kc-answer-grid");
        if (!grid) return;

        const question = this.getQuestion(this.currentQuestionId);
        if (!question) return;

        grid.innerHTML = this.buildAnswerCards(question);
    },

    // --------------------------------------------------------
    // Auflösung: Wahrheitskasten, Halluzinations-Warnung
    // (später Cutoff ≠ Garantie), Live-Websuche-Hinweis,
    // Status-Liste, Zeitleiste und Merksatz.
    // --------------------------------------------------------
    showReveal() {
        const container = document.getElementById("game2-container");
        if (!container) return;

        const question = this.getQuestion(this.currentQuestionId);
        if (!question) return;

        if (!this.solvedIds.includes(question.id)) {
            this.solvedIds.push(question.id);
        }

        const resultsHtml = this.models.map(model => {
            const answer = question.answers[model.id];
            const meta = this.getStatusMeta(answer.status);

            return `
                <div class="kc-result-row">
                    <span class="kc-result-mark ${meta.className}">${meta.icon}</span>
                    <div class="kc-result-body">
                        <div class="kc-result-head">
                            <strong>${model.name}</strong>
                            <span class="kc-result-status ${meta.className}">${meta.label}</span>
                        </div>
                        <p class="kc-result-note">${answer.note}</p>
                    </div>
                </div>
            `;
        }).join("");

        const allSolved = this.solvedIds.length === this.questions.length;

        container.innerHTML = `
            <div class="game-screen game2-reveal">
                <div class="game2-header-row">
                    <div class="game-progress">
                        Auflösung: ${question.icon} ${question.question}
                    </div>
                    <button class="game2-back-button" type="button"
                        onclick="game2.showAnswers('${question.id}')">← Antworten</button>
                </div>

                <div class="game2-demo-notice small">${this.demoNotice}</div>

                <div class="kc-truth-box">
                    <div class="kc-truth-label">Was stimmt? (${question.truth.asOf})</div>
                    <p class="kc-truth-answer">${question.truth.answer}</p>
                    <p class="kc-truth-explanation">${question.explanation}</p>
                    <a class="kc-source-link" href="${question.source.url}"
                        target="_blank" rel="noopener noreferrer">
                        🔗 ${question.source.label}
                    </a>
                </div>

                <div class="kc-warn-box">
                    <strong>⚠️ ${this.cutoffWarning.title}</strong>
                    ${this.cutoffWarning.text}
                </div>

                <div class="kc-live-box">
                    <strong>🌐 ${this.liveSearchInfo.title}</strong>
                    ${this.liveSearchInfo.text}
                </div>

                <div class="kc-result-list">${resultsHtml}</div>

                ${this.buildTimeline(question)}

                <div class="token-learn-box">
                    <strong>💡 Merke dir</strong>
                    ${question.learn}
                </div>

                <div class="game2-actions">
                    <button class="game-button secondary" type="button"
                        onclick="game2.showOverview()">↩ Neue Frage</button>
                    <button class="game-button" type="button"
                        onclick="game2.showReflection()">
                        ${allSolved ? "Zur Reflexion & Abschließen" : "Weiter zur Reflexion"}
                    </button>
                </div>
            </div>
        `;
    },

    buildTimeline(question) {
        const span = this.timelineEnd - this.timelineStart;

        const toPct = sortValue =>
            Math.round(((sortValue - this.timelineStart) / span) * 1000) / 10;

        const eventPct = toPct(question.eventSort);
        const eventInRange = eventPct >= 0 && eventPct <= 100;

        const eventRow = eventInRange
            ? `
                <div class="kc-timeline-row event">
                    <span class="kc-timeline-name">📅 Ereignis</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-dot event" style="left: ${eventPct}%"></span>
                    </div>
                    <span class="kc-timeline-event-date">${question.eventDate}</span>
                </div>
            `
            : `
                <div class="kc-timeline-row event outside">
                    <span class="kc-timeline-name">📅 Ereignis</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-outside-note">
                            ${question.eventDate} – liegt vor dem gezeigten Zeitraum
                        </span>
                    </div>
                </div>
            `;

        const modelRows = this.models.map(model => {
            const pct = toPct(model.cutoffSort);
            return `
                <div class="kc-timeline-row">
                    <span class="kc-timeline-name">${model.name}</span>
                    <div class="kc-timeline-track">
                        <span class="kc-timeline-dot" style="left: ${pct}%"></span>
                    </div>
                </div>
            `;
        }).join("");

        const ticks = [2022, 2023, 2024, 2025].map(year => {
            const pct = toPct(year);
            return `<span class="kc-timeline-tick" style="left: ${pct}%">${year}</span>`;
        }).join("");

        return `
            <div class="kc-timeline">
                <div class="kc-timeline-title">Zeitleiste: Was konnte wer wissen?</div>
                ${eventRow}
                ${modelRows}
                <div class="kc-timeline-row axis-row">
                    <span class="kc-timeline-name">Zeitraum</span>
                    <div class="kc-timeline-track axis">${ticks}</div>
                </div>
            </div>
        `;
    },

    showReflection() {
        const container = document.getElementById("game2-container");
        if (!container) return;

        const impulses = [
            {
                q: "Warum klangen die falschen Antworten so sicher, obwohl das Modell das Ereignis gar nicht kennen konnte?",
                a: "Sprachmodelle setzen Wahrscheinlichkeiten fort – sie klingen immer so, als wüssten sie es. Sicherheit ist hier ein Stilmerkmal der Formulierung, kein Beleg für Fakten. Ein Modell kennt nur den Stand seiner Trainingsdaten; für alles danach fehlen ihm die Informationen komplett. Wenn es trotzdem antwortet, füllt es die Lücke mit dem plausibelsten Inhalt – einer Halluzination."
            },
            {
                q: "Warum ist „Das kann ich nicht verifizieren“ keine Schwäche, sondern ein Qualitätsmerkmal?",
                a: "Eine ehrliche Verweigerung verhindert eine falsche Aussage. Eine sichere, aber falsche Antwort kann großen Schaden anrichten – eine klare Grenze hingegen lenkt den Nutzer zuverlässig zur Quelle. Modelle, die ihren Wissensstand aktiv eingrenzen („nach meinem Stand von Oktober 2023 …“), verhalten sich transparenter als solche, die einfach weitererzählen."
            },
            {
                q: "Warum garantiert auch ein später Trainings-Cutoff keine richtige Antwort?",
                a: "Ein aktueller Wissensstand schließt Wissenslücken – er beseitigt aber nicht das Halluzinationsrisiko. Sprachmodelle erzeugen wahrscheinlichkeitsbasierten Text und können auch über neue Ereignisse falsche, aber plausibel klingende Angaben machen. Deshalb gilt unabhängig vom Cutoff: Bei wichtigen Fragen immer mit einer zweiten, unabhängigen Quelle gegenprüfen."
            },
            {
                q: "Was ändert eine Live-Websuche am Wissens-Cut-off?",
                a: "Viele KI-Assistenten lassen sich mit einer Websuche erweitern (Websuche-Tool, Browsing, Google-Suche). Dann ruft das Modell aktuelle Quellen ab, die nach seinem Trainings-Cutoff liegen – der Cut-off wird damit ausgeglichen. Aber: Die Suche ist nur ein Werkzeug. Suchergebnisse können veraltet, falsch oder einseitig sein, und das Modell kann sie falsch zusammenfassen. Auch hier bleibt die Quellenprüfung deine Aufgabe."
            }
        ];

        const impulsesHtml = impulses.map(item => `
            <details class="kc-impulse">
                <summary>${item.q}</summary>
                <p>${item.a}</p>
            </details>
        `).join("");

        container.innerHTML = `
            <div class="game-screen game2-reflection">
                <div class="game-icon">🧠</div>
                <h2>Reflexion</h2>
                <p class="game2-intro-hint">
                    Klicke auf eine Frage, um einen Gedankenimpuls einzublenden.
                </p>

                <div class="kc-impulse-list">${impulsesHtml}</div>

                <div class="token-learn-box warn">
                    <strong>⚠️ Das Wichtigste</strong>
                    Sprachmodelle haben ein Stichtagsdatum: den Trainings-Cutoff.
                    Alles danach kennen sie nicht – und wenn sie trotzdem antworten,
                    können plausibel klingende Halluzinationen entstehen. Ein später
                    Cutoff ist deshalb keine Garantie für richtige Antworten, und eine
                    Live-Websuche kann den Cutoff ausgleichen, ersetzt aber keine
                    Quellenprüfung. Frage nach dem Wissensstand
                    („Was ist dein Wissensstand?“), prüfe zeitabhängige Antworten in
                    einer unabhängigen Quelle – und achte darauf, ob ein Modell ehrlich
                    sagt, was es nicht weiß. Eine vorsichtige Antwort ist wertvoller
                    als eine sichere falsche.
                </div>

                <div class="game2-actions">
                    <button class="game-button secondary" type="button"
                        onclick="game2.showOverview()">↩ Neue Frage</button>
                    <button class="game-button" type="button"
                        onclick="game2.finish()">Abschließen ✅</button>
                </div>
            </div>
        `;
    },

    finish() {
        if (typeof completeCurrentGame === "function") {
            completeCurrentGame(2);
        }
    }
};
