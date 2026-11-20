// ============================================================
// GAME 6 – „Finde das Muster“ (Sortier-Spiel mit Drag & Drop)
//
// Kernbereich 6 – Ersatzspiel für den Quiz-Fallback.
//
// Leitidee: KI-Modelle werden nicht programmiert, sondern
// trainiert. Sie bekommen Beispiele (Trainingsdaten) und
// finden selbst heraus, welches Muster die Daten verbindet.
// Der Spieler durchläuft denselben Prozess: Pro Runde 8
// Bilder, zwei namenlose Zielgruppen, keine Angabe, wonach
// sortiert wird. Erst wer alle Bilder richtig einsortiert,
// sieht die geheime Regel aufgedeckt – und startet die
// nächste Runde mit einer neuen, verborgenen Regel.
//
// ABLAUF (5 Screens):
// – Intro: Idee + Bedienung (Ziehen oder Tippen)
// – Runde 1: Farben (rot vs. blau)
// – Runde 2: Formen (rund vs. eckig)
// – Runde 3: Tiere (kann fliegen vs. kann nicht fliegen)
// – Reflexion: „Das Wichtigste“ + Gedankenimpulse
//    → Abschließen meldet completeCurrentGame(6)
//      (Badge „Entdecker 6“ aus topics.js).
//
// BILDER: images/game6/r<Runde>_<Nr>.png – 01-04 = Gruppe A,
// 05-08 = Gruppe B (Konvention, siehe game6Rounds unten).
// Die Anzeigereihenfolge wird pro Runde gemischt, damit die
// Nummern-Konvention nicht als Lösungshilfe durchscheint.
//
// Lernziel: Modelle lernen Muster aus Trainingsdaten – nicht
// aus Regeln, die jemand eintippt. Das Muster steckt in den
// Beispielen; das Modell findet es nur, wenn es in den Daten
// deutlich genug enthalten ist. Einseitige Daten erzeugen
// einseitige Muster (Bias, siehe Game 3).
// ============================================================

/* =========================================================
   GAME 6 – „Finde das Muster“ – RUNDENDATEN
   =========================================================
   Konvention:
   - Bilder liegen in images/game6/
   - Dateiname: r<Runde>_<Nr>.png  (Nr. zweistellig)
   - 01-04 = Gruppe A, 05-08 = Gruppe B
   - rule / groupA / groupB sind GEHEIM und werden
     erst nach gelöster Runde aufgedeckt.
   - Anzeigen (groupALabel/groupBLabel) bleiben neutral,
     damit die Gruppen keine inhaltlichen Namen haben.
   - lesson ist ein kurzer KI-Bezug für die Aufdeckung
     (optional – fehlt er, wird er einfach nicht gezeigt).
   - Neue Runde ergänzen: 8 Bilder nach dem Namensmuster
     ablegen + einen Eintrag hier anhängen – fertig.
   ========================================================= */

const game6Rounds = [
    {
        id: 1,
        headline: "Runde 1",
        images: [
            { src: "images/game6/r1_01.png", group: "A" },
            { src: "images/game6/r1_02.png", group: "A" },
            { src: "images/game6/r1_03.png", group: "A" },
            { src: "images/game6/r1_04.png", group: "A" },
            { src: "images/game6/r1_05.png", group: "B" },
            { src: "images/game6/r1_06.png", group: "B" },
            { src: "images/game6/r1_07.png", group: "B" },
            { src: "images/game6/r1_08.png", group: "B" }
        ],
        groupALabel: "Gruppe A",
        groupBLabel: "Gruppe B",
        rule: "Die Bilder gehören nach ihrer FARBE zusammen.",
        groupA: "Rot",
        groupB: "Blau",
        lesson: "Genau so lernt ein Modell: Niemand sagt ihm die Regel vor – es findet sie selbst in den Beispielen. Je deutlicher die Muster in den Trainingsdaten, desto sicherer die Zuordnung."
    },
    {
        id: 2,
        headline: "Runde 2",
        images: [
            { src: "images/game6/r2_01.png", group: "A" },
            { src: "images/game6/r2_02.png", group: "A" },
            { src: "images/game6/r2_03.png", group: "A" },
            { src: "images/game6/r2_04.png", group: "A" },
            { src: "images/game6/r2_05.png", group: "B" },
            { src: "images/game6/r2_06.png", group: "B" },
            { src: "images/game6/r2_07.png", group: "B" },
            { src: "images/game6/r2_08.png", group: "B" }
        ],
        groupALabel: "Gruppe A",
        groupBLabel: "Gruppe B",
        rule: "Die Bilder gehören nach ihrer FORM zusammen.",
        groupA: "Rund",
        groupB: "Eckig",
        lesson: "Trainingsdaten enthalten oft mehrere Merkmale gleichzeitig. Das Modell muss selbst entdecken, welches Merkmal hier das trennende ist – und welche Merkmale nur Nebensache sind."
    },
    {
        id: 3,
        headline: "Runde 3",
        images: [
            { src: "images/game6/r3_01.png", group: "A" },
            { src: "images/game6/r3_02.png", group: "A" },
            { src: "images/game6/r3_03.png", group: "A" },
            { src: "images/game6/r3_04.png", group: "A" },
            { src: "images/game6/r3_05.png", group: "B" },
            { src: "images/game6/r3_06.png", group: "B" },
            { src: "images/game6/r3_07.png", group: "B" },
            { src: "images/game6/r3_08.png", group: "B" }
        ],
        groupALabel: "Gruppe A",
        groupBLabel: "Gruppe B",
        rule: "Die Tiere werden danach sortiert, ob sie fliegen können.",
        groupA: "Kann fliegen",
        groupB: "Kann nicht fliegen",
        lesson: "Das Merkmal steckt nicht im Dateinamen, sondern nur in den Beispielen selbst. Modelle lernen ausschließlich aus dem, was in ihren Trainingsdaten steht – fehlt ein Muster dort, finden sie es nie."
    }
];

const game6 = {
    title: "Finde das Muster",
    rounds: game6Rounds,

    intro: {
        title: "Finde das Muster",
        hint: "Ablauf: 8 Bilder sortieren → Lösung überprüfen → geheime Regel aufgedeckt → nächste Runde. Insgesamt 3 Runden."
    },

    // --------------------------------------------------------
    // Reflexions-Impulse (Screen 5, aufklappbar).
    // --------------------------------------------------------
    impulses: [
        {
            title: "Passt nicht manchmal mehr als eine Regel?",
            text: "Je nach Bildern passen mehrere Sortierungen: Farbe, Motiv, Hintergrund. Du wählst die plausibelste – Modelle machen nichts anderes: Sie nehmen das Muster, das in den Trainingsdaten am häufigsten passt. Passen Daten zufällig gut zu einem falschen Muster, antwortet das Modell sicher und trotzdem falsch (siehe Game 1 und 2)."
        },
        {
            title: "Reichen 8 Beispiele?",
            text: "Dir reichten 8 Bilder – echten Modellen reichen sie nicht: Sprachmodelle lesen Billionen von Wörtern, Bildmodelle sehen Millionen von Bildern. Und sind die Beispiele einseitig, lernt das Modell ein einseitiges Muster. Verzerrungen (Bias, siehe Game 3) entstehen genau hier – in den Trainingsdaten."
        },
        {
            title: "Warum heißen sie Trainingsdaten?",
            text: "Weil das Modell an ihnen trainiert wird: Es übernimmt die Muster, die in den Daten stecken. Was in den Daten fehlt, kann es später nicht anwenden – fehlt eine Sortierregel, findet das Modell sie nie. Deshalb entscheidet die Qualität der Trainingsdaten, was ein Modell kann und was nicht."
        }
    ],

    // --------------------------------------------------------
    // Zustand
    // placements:    Index des Bildes → "pool" | "A" | "B"
    // poolOrder:     gemischte Anzeigereihenfolge (Tisch)
    // selectedTile:  Klick-Auswahl (Touch-Bedienung)
    // solved:        pro Runde, ob die Regel schon aufgedeckt ist
    // startedRounds: pro Runde, ob sie schon begonnen wurde
    //                (nötig fürs Fortsetzen nach Zurück-Navigation)
    // --------------------------------------------------------
    roundIndex: 0,
    placements: [],
    poolOrder: [],
    selectedTile: null,
    dragIndex: null,
    checked: false,
    lastScore: 0,
    solved: [],
    startedRounds: [],

    start() {
        this.restart();
    },

    restart() {
        this.roundIndex = 0;
        this.placements = [];
        this.poolOrder = [];
        this.selectedTile = null;
        this.dragIndex = null;
        this.checked = false;
        this.lastScore = 0;
        this.solved = this.rounds.map(() => false);
        this.startedRounds = this.rounds.map(() => false);
        this.showIntro();
    },

    // Erste Runde, die noch nicht gelöst ist.
    firstUnsolvedRound() {
        const index = this.solved.findIndex(done => !done);
        return index === -1 ? this.rounds.length - 1 : index;
    },

    // Intro-Knopf: laufende Runde fortsetzen, sonst neu beginnen.
    resumeOrEnterRound() {
        const index = this.firstUnsolvedRound();
        if (this.startedRounds[index]) {
            this.roundIndex = index;
            this.renderRound();
        } else {
            this.enterRound(index);
        }
    },

    // Runde neu beginnen: alles auf den Tisch, mischen.
    enterRound(index) {
        this.roundIndex = index;
        this.placements = this.rounds[index].images.map(() => "pool");
        this.poolOrder = this.shuffledIndices(this.rounds[index].images.length);
        this.selectedTile = null;
        this.dragIndex = null;
        this.checked = false;
        this.lastScore = 0;
        this.startedRounds[index] = true;
        this.renderRound();
    },

    shuffledIndices(count) {
        const indices = Array.from({ length: count }, (_, i) => i);
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        return indices;
    },

    // Kleine Hilfe: Kopfzeile mit Fortschritt + Zurück-Knopf.
    headerRow(label, backLabel, backMethod) {
        return `
                <div class="ptn-header-row">
                    <span class="game-progress">${label}</span>
                    <button class="ptn-back-button" type="button"
                        onclick="game6.${backMethod}">${backLabel}</button>
                </div>
        `;
    },

    // --------------------------------------------------------
    // Screen 1: Intro.
    // --------------------------------------------------------
    showIntro() {
        const container = document.getElementById("game6-container");
        if (!container) return;

        const allDone = this.solved.length > 0 && this.solved.every(done => done);
        const introButton = allDone
            ? `<button class="game-button" type="button"
                    onclick="game6.showReflection()">Zur Reflexion</button>`
            : `<button class="game-button" type="button"
                    onclick="game6.resumeOrEnterRound()">Runde ${this.firstUnsolvedRound() + 1} starten</button>`;

        container.innerHTML = `
            <div class="game-screen game6-intro">
                <div class="game-icon">🔍</div>
                <h2>Finde das Muster</h2>

                <p class="game6-intro-text">
                    KI-Modelle werden nicht programmiert, sondern trainiert:
                    Sie bekommen Beispiele – Trainingsdaten – und finden
                    selbst heraus, welches Muster die Beispiele verbindet.
                    Genau das spielst du jetzt durch: In jeder Runde siehst
                    du 8 Bilder und sortierst sie in zwei Gruppen. Welche
                    Regel dahintersteckt, verrät dir niemand –
                    <strong>du findest sie selbst heraus</strong>.
                </p>

                <p class="game6-intro-hint">${this.intro.hint}</p>

                <div class="ptn-howto">
                    <span>🖱️ <strong>Ziehen:</strong> Bild mit der Maus in eine Gruppe ziehen</span>
                    <span>👆 <strong>Tippen:</strong> Bild antippen, dann Gruppe antippen (Touch)</span>
                    <span>🔁 <strong>Ändern:</strong> geht jederzeit – Bild einfach neu verschieben</span>
                </div>

                ${introButton}
            </div>
        `;
    },

    // --------------------------------------------------------
    // Screens 2-4: Runden. Ein Screen für alle Runden –
    // gerendert wird aus dem aktuellen Zustand.
    // --------------------------------------------------------
    renderRound() {
        const container = document.getElementById("game6-container");
        if (!container) return;

        const round = this.rounds[this.roundIndex];
        const total = round.images.length;
        const isSolved = this.solved[this.roundIndex];
        const isLast = this.roundIndex === this.rounds.length - 1;
        const remaining = this.placements.filter(p => p === "pool").length;
        const allAssigned = remaining === 0;

        // Feedback unterhalb der Gruppen (nur vor der Aufdeckung).
        let feedbackHtml = "";
        if (!isSolved) {
            if (!allAssigned) {
                feedbackHtml = `
                    <p class="ptn-hint-line">Noch ${remaining === 1
                        ? "1 Bild hat"
                        : remaining + " Bilder haben"} keine Gruppe – ordne zuerst alle ${total} Bilder zu.</p>`;
            } else if (this.checked) {
                feedbackHtml = `
                    <div class="ptn-score-line">
                        <strong>⚠️ ${this.lastScore} von ${total} Bildern richtig zugeordnet.</strong>
                        Nicht aufgeben: Tausche Bilder zwischen den Gruppen und prüfe
                        erneut. Tipp: Welche Gemeinsamkeit teilen die Bilder innerhalb
                        einer Gruppe – und was unterscheidet die andere Gruppe?
                    </div>`;
            }
        }

        const poolTiles = this.poolOrder.filter(i => this.placements[i] === "pool");
        const poolHtml = poolTiles.length > 0
            ? poolTiles.map(i => this.tileHtml(i)).join("")
            : `<div class="ptn-pool-empty-hint">Alle Bilder haben eine Gruppe ✔</div>`;

        const footerHtml = isSolved
            ? `
                <div class="ptn-reveal">
                    <strong>✅ Gelöst – ${total} von ${total} Bildern richtig!</strong>
                    <div class="ptn-reveal-rule">🔑 Geheime Regel: ${round.rule}</div>
                    <div class="ptn-legend">
                        <span class="ptn-legend-chip">Gruppe A = ${round.groupA}</span>
                        <span class="ptn-legend-chip">Gruppe B = ${round.groupB}</span>
                    </div>
                    <p class="ptn-lesson">${round.lesson}</p>
                </div>
                <div class="ptn-check-row">
                    <button class="game-button" type="button"
                        onclick="game6.nextRound()">${isLast ? "Zur Reflexion" : "Zur nächsten Runde"}</button>
                </div>
            `
            : `
                <div class="ptn-check-row">
                    <button class="game-button" type="button"
                        ${allAssigned ? "" : "disabled"}
                        onclick="game6.checkSolution()">Lösung überprüfen</button>
                    <button class="ptn-mini-button" type="button"
                        onclick="game6.resetRound()">↩︎ Alles zurücklegen</button>
                </div>
                <div class="ptn-feedback" id="ptn-feedback">${feedbackHtml}</div>
            `;

        container.innerHTML = `
            <div class="game-screen game6-round">
                ${this.headerRow(`Screen ${this.roundIndex + 2} von ${this.rounds.length + 2} · ${round.headline}`, "← Intro", "showIntro()")}

                <div class="game-icon">🗂️</div>
                <h2>${round.headline}: Finde das Muster</h2>

                <p class="game6-intro-hint">
                    Runde ${this.roundIndex + 1} von ${this.rounds.length}:
                    Sortiere die ${total} Bilder in die zwei Gruppen –
                    du weißt noch nicht, wonach.
                </p>

                <div class="ptn-board">
                    <span class="ptn-pool-label">📌 Tisch – hier liegen die Bilder:</span>
                    <div class="ptn-pool"
                        onclick="game6.onZoneClick(event, 'pool')"
                        ondragover="game6.onDragOver(event)"
                        ondragleave="game6.onDragLeave(event)"
                        ondrop="game6.onDrop(event, 'pool')">${poolHtml}</div>

                    <div class="ptn-groups">
                        ${this.zoneHtml("A")}
                        ${this.zoneHtml("B")}
                    </div>
                </div>

                ${footerHtml}
            </div>
        `;
    },

    // Bild-Kachel: ziehbar (Drag & Drop) und anklickbar
    // (Auswahl für Touch-Bedienung).
    tileHtml(index) {
        const round = this.rounds[this.roundIndex];
        const isSolved = this.solved[this.roundIndex];
        const selectedClass = this.selectedTile === index ? " selected" : "";
        return `
                    <div class="ptn-tile${selectedClass}"
                        draggable="${isSolved ? "false" : "true"}"
                        onclick="game6.onTileClick(event, ${index})"
                        ondragstart="game6.onDragStart(event, ${index})"
                        ondragend="game6.onDragEnd(event)">
                        <img src="${round.images[index].src}"
                            alt="Bild ${index + 1} (Runde ${round.id})" draggable="false">
                    </div>`;
    },

    // Ziel-Gruppe: nimmt Bilder per Drop oder Tipp auf.
    zoneHtml(which) {
        const round = this.rounds[this.roundIndex];
        const isSolved = this.solved[this.roundIndex];
        const inside = this.poolOrder.filter(i => this.placements[i] === which);

        // Vor der Aufdeckung: neutrale Namen. Danach: echte Regel.
        const title = isSolved
            ? `✅ ${which === "A" ? round.groupA : round.groupB}`
            : (which === "A" ? round.groupALabel : round.groupBLabel);

        const cardsHtml = inside.map(i => this.tileHtml(i)).join("");
        const emptyHtml = inside.length === 0
            ? `<div class="ptn-empty-hint">Bilder hierher ziehen</div>`
            : "";

        const armedClass = this.selectedTile !== null && !isSolved ? " armed" : "";
        const revealedClass = isSolved ? " revealed" : "";

        return `
                    <div class="ptn-zone${armedClass}${revealedClass}"
                        onclick="game6.onZoneClick(event, '${which}')"
                        ondragover="game6.onDragOver(event)"
                        ondragleave="game6.onDragLeave(event)"
                        ondrop="game6.onDrop(event, '${which}')">
                        <div class="ptn-zone-title">${title}</div>
                        <div class="ptn-zone-cards">${cardsHtml}${emptyHtml}</div>
                    </div>`;
    },

    // --------------------------------------------------------
    // Bedienung: Ziehen (Desktop) und Tippen (Touch).
    // --------------------------------------------------------
    onTileClick(event, index) {
        event.stopPropagation();
        if (this.solved[this.roundIndex]) return;

        this.selectedTile = this.selectedTile === index ? null : index;
        this.renderRound();
    },

    onZoneClick(event, target) {
        if (this.solved[this.roundIndex]) return;
        if (this.selectedTile === null) return;

        this.moveTile(this.selectedTile, target);
    },

    onDragStart(event, index) {
        if (this.solved[this.roundIndex]) {
            event.preventDefault();
            return;
        }

        this.dragIndex = index;

        if (event.dataTransfer) {
            event.dataTransfer.setData("text/plain", String(index));
            event.dataTransfer.effectAllowed = "move";
        }

        if (event.currentTarget && event.currentTarget.classList) {
            event.currentTarget.classList.add("dragging");
        }
    },

    onDragOver(event) {
        event.preventDefault();

        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = "move";
        }

        if (event.currentTarget && event.currentTarget.classList) {
            event.currentTarget.classList.add("drag-over");
        }
    },

    onDragLeave(event) {
        if (event.currentTarget && event.currentTarget.classList) {
            event.currentTarget.classList.remove("drag-over");
        }
    },

    onDrop(event, target) {
        event.preventDefault();

        if (event.currentTarget && event.currentTarget.classList) {
            event.currentTarget.classList.remove("drag-over");
        }

        if (this.solved[this.roundIndex]) return;

        let index = this.dragIndex;
        if (event.dataTransfer) {
            const raw = event.dataTransfer.getData("text/plain");
            if (raw !== "") {
                const parsed = parseInt(raw, 10);
                if (!Number.isNaN(parsed)) index = parsed;
            }
        }

        this.dragIndex = null;
        if (index === null || index === undefined) return;

        this.moveTile(index, target);
    },

    onDragEnd(event) {
        if (event.currentTarget && event.currentTarget.classList) {
            event.currentTarget.classList.remove("dragging");
        }
        this.dragIndex = null;
    },

    // --------------------------------------------------------
    // Logik: Verschieben, Zurücklegen, Prüfen, Weiter.
    // --------------------------------------------------------
    moveTile(index, target) {
        if (this.solved[this.roundIndex]) return;
        if (this.placements[index] === target) return;

        this.placements[index] = target;
        this.selectedTile = null;
        this.checked = false;   // alte Auswertung ist nach Änderung hinfällig

        this.renderRound();
    },

    resetRound() {
        if (this.solved[this.roundIndex]) return;

        this.placements = this.rounds[this.roundIndex].images.map(() => "pool");
        this.selectedTile = null;
        this.checked = false;

        this.renderRound();
    },

    checkSolution() {
        const round = this.rounds[this.roundIndex];

        // Sicherheit: nur prüfen, wenn alle Bilder zugeordnet sind.
        if (this.placements.some(p => p === "pool")) return;

        let correct = 0;
        round.images.forEach((image, index) => {
            if (this.placements[index] === image.group) correct += 1;
        });

        if (correct === round.images.length) {
            this.solved[this.roundIndex] = true;
            this.checked = false;
        } else {
            this.lastScore = correct;
            this.checked = true;
        }

        this.renderRound();
    },

    nextRound() {
        if (this.roundIndex < this.rounds.length - 1) {
            this.enterRound(this.roundIndex + 1);
        } else {
            this.showReflection();
        }
    },

    // Zurück-Knopf auf der Reflexion: zeigt Runde 3 mit
    // Aufdeckung noch einmal an.
    backToLastRound() {
        this.roundIndex = this.rounds.length - 1;
        this.renderRound();
    },

    // --------------------------------------------------------
    // Screen 5: Reflexion – „Das Wichtigste" + Impulse +
    // Abschluss (Badge „Entdecker 6").
    // --------------------------------------------------------
    showReflection() {
        const container = document.getElementById("game6-container");
        if (!container) return;

        const impulsesHtml = this.impulses.map((impulse, index) => `
                <details class="ptn-impulse" id="ptn-impulse-${index}">
                    <summary>${impulse.title}</summary>
                    <p>${impulse.text}</p>
                </details>`).join("");

        container.innerHTML = `
            <div class="game-screen game6-reflection">
                ${this.headerRow("Screen 5 von 5 · Reflexion", "← Runde 3", "backToLastRound()")}

                <div class="game-icon">🧩</div>
                <h2>Reflexion</h2>

                <div class="token-learn-box warn">
                    <strong>⚠️ Das Wichtigste</strong>
                    KI-Modelle lernen Muster aus Trainingsdaten – nicht aus
                    Regeln, die jemand eintippt. Du hast es gerade selbst
                    durchgespielt: Beispiele anschauen, Hypothese bilden,
                    prüfen, bei Fehlern umsortieren, erneut prüfen. Genau so
                    entsteht Vorhersage aus Daten: Das Muster steckt in den
                    Beispielen – und das Modell findet es nur, wenn es in den
                    Daten deutlich genug enthalten ist.
                </div>

                <div class="ptn-impulses">${impulsesHtml}</div>

                <div class="ptn-actions">
                    <button class="game-button" type="button"
                        onclick="game6.restart()">Nochmal spielen</button>
                    <button class="game-button" type="button"
                        onclick="game6.finish()">Abschließen ✅</button>
                </div>
            </div>
        `;
    },

    finish() {
        if (typeof completeCurrentGame === "function") {
            completeCurrentGame(6);
        }
    }
};