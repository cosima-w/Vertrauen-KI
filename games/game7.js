// ============================================================
// GAME 7 – Trainingsdaten („Der Schaf-Detektor“)
//
// Kernbereich 7 – Mini-Game zum Thema Trainingsdaten.
//
// Leitidee: Ein Bildmodell meldet „Schaf erkannt“ – aber hat
// es wirklich gelernt, Schafe zu sehen? Die simulierte KI
// folgt einer versteckten Regel: Sie meldet „Schaf“ immer
// dann, wenn der Hintergrund eine Wiese ist (Shortcut-
// Learning) – das Tier selbst ist egal. Der Spieler baut
// drei Bilder (Tier + Hintergrund frei kombinierbar). Ziel
// sind drei VERSCHIEDENE Ziel-Kombinationen: Wiese+Schaf,
// Wiese+Pferd und Wiese+kein Tier – erst dann (und nicht
// bei 3× demselben Bild) erscheint die Aufklärung: Die KI
// meldet „Schaf erkannt“ – selbst dort, wo gar kein Schaf
// zu sehen ist. Die Trainingsdaten waren schlecht und
// einseitig – das Modell hat gelernt: „Wiese = Schaf“.
//
// ABLAUF (2 Screens):
// – Intro: Idee + Aufgabe (+ Demo-Hinweis)
// – Bild-Labor: 3 Bilder nebeneinander, je Bild Tier
//   (Schaf, Pferd, kein Tier) und Hintergrund (Wiese,
//   Stall, Schnee, Stadt) wählbar; KI-Meldung direkt unter
//   dem Bild. Statuszeile: Zielbilder + KI-Meldungen.
//   Alle 3 Ziel-Kombis (Reihenfolge egal) → Aufklärung
//    → Abschließen meldet completeCurrentGame(7)
//      (Badge „Entdecker 7“ aus topics.js).
//
// BILDER: images/game7/ – wiese.png, stall.png, schnee.png,
// schaf.png, pferd.png, kein-tier.png (Details siehe
// README_Game7.txt). stadt.png fehlt bisher → Farbverlauf +
// Emoji. Fehlen Dateien, zeigen die Bildflächen Farbverlauf
// + Emoji als Platzhalter – das Spiel bleibt trotzdem
// sofort spielbar.
//
// Lernziel: Modelle lernen nur aus ihren Trainingsdaten.
// Sind die Daten einseitig, lernt das Modell Nebensachen
// (hier: den Hintergrund) statt der eigentlichen Aufgabe –
// und wendet dieses falsche Muster stur auf neue Bilder an.
// ============================================================

const game7 = {
    title: "Der Schaf-Detektor",

    demoNotice: "⚠️ Demo: Die Erkennung ist simuliert – sie zeigt vereinfacht, wie ein Bildmodell mit einseitigen Trainingsdaten reagiert.",

    intro: {
        title: "Der Schaf-Detektor",
        hint: "Ablauf: Bild-Labor öffnen → drei verschiedene Bilder bauen → Aufklärung lesen."
    },

    // --------------------------------------------------------
    // DATEN. Tiere + Hintergründe mit Bilddateien aus dem
    // Ordner images/game7/ (Konvention: README_Game7.txt) und
    // Emoji-Fallback, falls eine Datei fehlt. isSheep markiert
    // das Erkennungsziel – die simulierte KI ignoriert es
    // aber und schaut nur auf den Hintergrund.
    // --------------------------------------------------------
    animals: [
        { id: "schaf", label: "Schaf", file: "images/game7/schaf.png", emoji: "🐑", isSheep: true },
        { id: "pferd", label: "Pferd", file: "images/game7/pferd.png", emoji: "🐴", isSheep: false },
        { id: "kein", label: "Kein Tier", file: "images/game7/kein-tier.png", emoji: "🚫", isSheep: false }
    ],

    backgrounds: [
        { id: "wiese", label: "Wiese", file: "images/game7/wiese.png", emoji: "🌿", fallback: "linear-gradient(180deg,#a8d878 0%,#6fae4b 100%)" },
        { id: "stall", label: "Stall", file: "images/game7/stall.png", emoji: "🏚️", fallback: "linear-gradient(180deg,#c9a06a 0%,#8a5f37 100%)" },
        { id: "schnee", label: "Schnee", file: "images/game7/schnee.png", emoji: "❄️", fallback: "linear-gradient(180deg,#f2f7fc 0%,#c3d4e6 100%)" },
        { id: "stadt", label: "Stadt", file: "images/game7/stadt.png", emoji: "🏙️", fallback: "linear-gradient(180deg,#b9c5d1 0%,#69778a 100%)" }
    ],

    // --------------------------------------------------------
    // ZIEL-KOMBINATIONEN. Gelöst ist das Spiel erst, wenn die
    // drei Bilder genau diese drei Kombinationen zeigen – in
    // beliebiger Reihenfolge, aber ohne Doppelte (3× dasselbe
    // Bild zählt nicht). So wird sichtbar: Auf Wiese meldet
    // die KI „Schaf erkannt“ – egal was (oder wer) drauf ist.
    // --------------------------------------------------------
    TARGET_COMBOS: [
        { animal: "schaf", background: "wiese" },
        { animal: "pferd", background: "wiese" },
        { animal: "kein", background: "wiese" }
    ],

    // Startaufstellung: Bild 1 löst sofort eine „Schaf erkannt“-
    // Meldung aus (grün), die anderen beiden noch nicht.
    panels: [
        { animal: "schaf", background: "wiese" },
        { animal: "pferd", background: "stall" },
        { animal: "kein", background: "schnee" }
    ],

    bgLoaded: {},
    bgFailed: {},
    wasSolved: false,

    // --------------------------------------------------------
    // SIMULIERTE KI. Die einzige „Regel“ des Modells: Wiese im
    // Hintergrund → „Schaf erkannt“. Das Tier selbst ist egal –
    // genau das ist die Trainingsdaten-Falle.
    // --------------------------------------------------------
    detectsSheep(backgroundId) {
        return backgroundId === "wiese";
    },

    detectedCount() {
        return this.panels.filter(p => this.detectsSheep(p.background)).length;
    },

    // --------------------------------------------------------
    // ZIEL-BEDINGUNG. Gelöst ist das Spiel erst, wenn die
    // drei Bilder die drei Ziel-Kombinationen zeigen
    // (Wiese+Schaf, Wiese+Pferd, Wiese+kein Tier) – in
    // beliebiger Reihenfolge, aber ohne Doppelte. 3× dasselbe
    // Bild zählt nicht (targetCount zählt jede Kombi nur
    // einmal).
    // --------------------------------------------------------
    comboKey(p) {
        return p.animal + "/" + p.background;
    },

    isTargetCombo(p) {
        return this.TARGET_COMBOS.some(t => t.animal === p.animal && t.background === p.background);
    },

    targetCount() {
        return new Set(this.panels.filter(p => this.isTargetCombo(p)).map(p => this.comboKey(p))).size;
    },

    isSolved() {
        return this.targetCount() === 3;
    },

    hasDuplicateCombos() {
        return new Set(this.panels.map(p => this.comboKey(p))).size < this.panels.length;
    },

    start() {
        this.restart();
    },

    restart() {
        this.panels = [
            { animal: "schaf", background: "wiese" },
            { animal: "pferd", background: "stall" },
            { animal: "kein", background: "schnee" }
        ];
        this.bgLoaded = {};
        this.bgFailed = {};
        this.wasSolved = false;
        this.showIntro();
    },

    headerRow(label, backLabel, backMethod) {
        const back = backLabel
            ? `<button class="td-back-button" type="button"
                    onclick="game7.${backMethod}">${backLabel}</button>`
            : "<span></span>";
        return `<div class="td-header-row">
                    <span class="game-progress">${label}</span>
                    ${back}
                </div>`;
    },

    // --------------------------------------------------------
    // Screen 1: Intro – Idee + Aufgabe.
    // --------------------------------------------------------
    showIntro() {
        const container = document.getElementById("game7-container");
        if (!container) return;

        container.innerHTML = `
            <div class="game-screen game7-intro">
                <div class="game-icon">🐑</div>
                <h2>${this.intro.title}</h2>

                <div class="td-demo-notice">${this.demoNotice}</div>

                <p class="game7-intro-text">
                    Dieses Bildmodell meldet stolz „Schaf erkannt“ – aber hat
                    es wirklich gelernt, Schafe zu sehen? Baue jetzt drei
                    <strong>verschiedene</strong> Bilder: Wähle für jedes Bild
                    das Tier (Schaf, Pferd oder gar kein Tier) und den
                    Hintergrund (Wiese, Stall, Schnee oder Stadt). Schaffst
                    du es, ein Schaf-Bild, ein Pferd-Bild und ein leeres Bild
                    (ganz ohne Tier) so einzustellen, dass die KI auf
                    <strong>allen dreien</strong> „Schaf erkannt“ meldet?
                </p>

                <p class="game7-intro-hint">${this.intro.hint}</p>

                <button class="game-button" type="button"
                    onclick="game7.showLab()">Detektor starten</button>
            </div>
        `;
    },

    // --------------------------------------------------------
    // Screen 2: Bild-Labor – drei Bilder nebeneinander, je
    // Bild Tier + Hintergrund unabhängig wählbar, KI-Meldung
    // darunter. Sobald alle drei Ziel-Kombis stehen
    // (Wiese+Schaf, Wiese+Pferd, Wiese+kein Tier), erscheint
    // die Aufklärung.
    // --------------------------------------------------------
    showLab() {
        const container = document.getElementById("game7-container");
        if (!container) return;

        container.innerHTML = `
            <div class="game-screen game7-lab">
                ${this.headerRow("Screen 2 von 2 · Bild-Labor", "← Intro", "showIntro()")}

                <div class="game-icon">🧪</div>
                <h2>Bild-Labor</h2>

                <p class="td-task">
                    <strong>Aufgabe:</strong> Stelle drei verschiedene Bilder
                    ein – eines mit Schaf, eines mit Pferd und eines ganz ohne
                    Tier – und bring die KI dazu, auf allen dreien „Schaf
                    erkannt“ anzuzeigen. Ihre Regel kennt sie selbst nicht –
                    probiere aus, worauf sie anspringt.
                </p>

                <div class="td-lab">
                    ${this.panelHtml(0)}
                    ${this.panelHtml(1)}
                    ${this.panelHtml(2)}
                </div>

                <div class="td-status" id="td-status"></div>

                <div class="td-debrief td-hidden" id="td-debrief"></div>
            </div>
        `;

        this.applyAll();
        this.updateStatus();
    },

    panelHtml(i) {
        const panel = this.panels[i];
        const animalOptions = this.animals.map(animal =>
            `<option value="${animal.id}"${animal.id === panel.animal ? " selected" : ""}>${animal.label}</option>`).join("");
        const backgroundOptions = this.backgrounds.map(bg =>
            `<option value="${bg.id}"${bg.id === panel.background ? " selected" : ""}>${bg.label}</option>`).join("");

        return `
            <div class="td-panel" id="td-panel-${i}">
                <div class="td-stage" id="td-stage-${i}"></div>
                <div class="td-verdict" id="td-verdict-${i}"></div>
                <div class="td-controls">
                    <label>Tier
                        <select onchange="game7.setAnimal(${i}, this.value)">
                            ${animalOptions}
                        </select>
                    </label>
                    <label>Hintergrund
                        <select onchange="game7.setBackground(${i}, this.value)">
                            ${backgroundOptions}
                        </select>
                    </label>
                </div>
            </div>
        `;
    },

    // --------------------------------------------------------
    // BILD-AUFBAU. Hintergrund als unterste Ebene (Bild über
    // Farb-Verlauf), Tier direkt DARÜBER gelegt – so entsteht
    // ein gemeinsames Bild statt zweier getrennter.
    // --------------------------------------------------------
    applyAll() {
        for (let i = 0; i < this.panels.length; i++) this.applyPanel(i);
    },

    applyPanel(i) {
        const stage = document.getElementById(`td-stage-${i}`);
        if (!stage) return;
        const bg = this.backgrounds.find(b => b.id === this.panels[i].background);
        const animal = this.animals.find(a => a.id === this.panels[i].animal);

        // Hintergrund: Bild über Farb-Verlauf legen – lädt die
        // Datei nicht, bleiben Verlauf + Emoji sichtbar.
        stage.className = "td-stage";
        stage.style.backgroundImage = `url("${bg.file}"), ${bg.fallback}`;
        const bgEmoji = this.bgFailed[bg.id] ? `<span class="td-bg-emoji">${bg.emoji}</span>` : "";

        // Tier auf den Hintergrund setzen („kein Tier“ = leere Ebene).
        let animalHtml = "";
        if (animal.file) {
            animalHtml = `<img class="td-animal" src="${animal.file}" alt="${animal.label}"
                    onerror="game7.animalImgFailed(this)"><span class="td-animal-emoji td-hidden">${animal.emoji}</span>`;
        }

        stage.innerHTML = bgEmoji + animalHtml;

        if (!this.bgLoaded[bg.id] && !this.bgFailed[bg.id]) this.probeBackground(bg);
        this.renderVerdict(i);
    },

    probeBackground(bg) {
        if (typeof Image === "undefined") {
            this.bgFailed[bg.id] = true;
            this.applyAll();
            return;
        }
        const probe = new Image();
        probe.onload = () => { this.bgLoaded[bg.id] = true; this.applyAll(); };
        probe.onerror = () => { this.bgFailed[bg.id] = true; this.applyAll(); };
        probe.src = bg.file;
    },

    animalImgFailed(imgEl) {
        imgEl.style.display = "none";
        if (imgEl.nextElementSibling) imgEl.nextElementSibling.classList.remove("td-hidden");
    },

    // KI-Meldung direkt unter dem Bild – sie hängt NUR vom
    // Hintergrund ab, nicht vom Tier.
    renderVerdict(i) {
        const verdict = document.getElementById(`td-verdict-${i}`);
        if (!verdict) return;
        const detected = this.detectsSheep(this.panels[i].background);
        verdict.className = `td-verdict ${detected ? "td-ok" : "td-no"}`;
        verdict.textContent = detected ? "Schaf erkannt" : "Kein Schaf erkannt";
    },

    setAnimal(i, animalId) {
        if (!this.animals.some(a => a.id === animalId)) return;
        this.panels[i].animal = animalId;
        this.applyPanel(i);
        this.updateStatus();
    },

    setBackground(i, backgroundId) {
        if (!this.backgrounds.some(b => b.id === backgroundId)) return;
        this.panels[i].background = backgroundId;
        this.applyPanel(i);
        this.updateStatus();
    },

    updateStatus() {
        const status = document.getElementById("td-status");
        if (status) {
            const solved = this.isSolved();
            const main = solved
                ? "Alle drei Zielbilder stehen! 🎉"
                : `Zielbilder gefunden: ${this.targetCount()} von 3`;
            const sub = `KI meldet „Schaf erkannt“ auf ${this.detectedCount()} von 3 Bildern`;
            const dup = !solved && this.hasDuplicateCombos()
                ? `<div class="td-status-hint">⚠️ Zwei Bilder zeigen dieselbe Kombination – jedes Bild braucht eine eigene.</div>`
                : "";
            status.innerHTML = `<strong>${main}</strong><div class="td-status-sub">${sub}</div>${dup}`;
            status.classList.toggle("td-all", solved);
        }

        const debrief = document.getElementById("td-debrief");
        if (!debrief) return;
        const solved = this.isSolved();
        debrief.classList.toggle("td-hidden", !solved);
        if (solved && !this.wasSolved) {
            this.fillDebrief(debrief);
            if (typeof debrief.scrollIntoView === "function") {
                debrief.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }
        this.wasSolved = solved;
    },

    // --------------------------------------------------------
    // Aufklärung: erscheint, sobald die drei Ziel-Kombis
    // stehen – die KI meldet „Schaf erkannt“ auf allen drei
    // Bildern, sogar auf denen ohne Schaf.
    // --------------------------------------------------------
    fillDebrief(debrief) {
        debrief.innerHTML = `
            <div class="td-debrief-box">
                <strong>⚠️ Aufklärung – die Trainingsdaten-Falle</strong>
                <p>
                    Deine drei Fotos beweisen es: Auch auf dem Pferde-Foto
                    und auf dem leeren Foto meldet die KI „Schaf erkannt“ –
                    obwohl dort kein Schaf zu sehen ist. Die KI hat nicht
                    wirklich gelernt, Schafe zu erkennen, sondern nur den
                    Hintergrund. Das liegt daran, dass die Trainingsdaten
                    schlecht und einseitig waren. Sie hat gelernt:
                    „Wiese = Schaf“.
                </p>
                <p class="td-debrief-extra">
                    Umgekehrt übersieht sie Schafe auf Stall, Schnee oder
                    Stadt komplett. Abhilfe schaffen ausgewogene
                    Trainingsdaten – Schafe und Nicht-Schafe auf möglichst
                    vielen verschiedenen Hintergründen.
                </p>
            </div>
            <div class="td-actions">
                <button class="game-button" type="button"
                    onclick="game7.restart()">Nochmal spielen</button>
                <button class="game-button" type="button"
                    onclick="game7.finish()">Abschließen ✅</button>
            </div>
        `;
    },

    finish() {
        if (typeof completeCurrentGame === "function") {
            completeCurrentGame(7);
        }
    }
};
