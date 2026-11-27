# Backlog — KI-Garten Website & Spiele

_Stand: 26.11.2026 · Arbeitsweise pro Aufgabe: Umsetzung → Build-Check → Git-Commit → Freigabe im Browser (localhost:5173)._

Legende: ⬜ offen · 🔄 in Arbeit · ✅ erledigt

## E1 — Bugfixes: Spiele korrekt spielbar ✅ (abgeschlossen)

### E1.1 Game 9 „Menschliche Arbeit": Level werden nicht angezeigt ✅
- **Ursache:** `ReferenceError` in `enterLevel()` — Z. 302 nutzte nicht existierende Variable `captcha` (statt `game9Data.captcha`), dadurch wurde `view = "play"` nie erreicht und das Spiel blieb im Intro.
- **Fix:** Guard wie in Z. 75: `(game9Data.captcha && game9Data.captcha.tiles) ? shuffled(game9Data.captcha.tiles) : []`.
- **Verifikation:** Strg+F5 auf localhost:5173 — „Level 1 starten" muss in das CAPTCHA-Level führen; ggf. localStorage-Key `game9-humanwork-progress` löschen.

### E1.2 Game 6 „Finde das Muster": vertauschte Seiten dürfen nicht als Fehler zählen ✅
- **Ursache:** `checkSolution()` verglich jede Platzierung mit der buchstäblichen Gruppe (`placements === image.group`) — korrekte Gruppierung auf vertauschten Seiten zählte als Fehler.
- **Fix:** Prüfung auf Gruppierung (jede Zone in sich einheitlich, Zonen verschiedene Gruppen); Zonen-Titel bei Auflösung zeigt die tatsächlich enthaltene Gruppe; Teilscore über Mehrheits-Gruppe je Zone.
- **Zusatz:** Hinweis „je 4 Bilder pro Gruppe" in Runde + Intro ergänzt; Katalog `Spiele-Texte.md` aktualisiert.

### E1.3 Game 5 „Sushi-Bento": Solo-Boxen gleichwertig ✅
- **Ursache:** `checkPacking()` prüfte jede Box einzeln gegen die Lösung — gleichbeschriftete Mini-/Solo-Boxen waren untauschbar (Ingwer musste in die eine bestimmte Box).
- **Fix:** Boxen mit gleicher Größe + gleichem Etikett werden zu Äquivalenz-Gruppen zusammengefasst und der Gesamtinhalt je Gruppe verglichen. Betrifft Level 3 (Kleine Box ×2), Level 4 (Mini-Box ×2) und Level 6 (Solo-Box ×2); Level 2 bleibt streng (unterschiedliche, bedeutsame Etiketten).
- **Zusatz:** Level 1 (Bento 1/2/3): freie Verteilung über Daten-Flag `anyDistribution` — jede Verteilung der 3 Stücke auf die 3 Boxen gilt als gelöst.

## E2 — Spielinhalte überarbeiten (Content-Pass) 🔄 als nächstes

_Pro Game: kurzes Audit (Zweck, Aufbau, Texte, Auffälligkeiten, Vorschläge) → Absprache → Umsetzung → Commit. Text-Änderungen laufen über `Spiele-Texte.md` / `Website-Texte.md` oder direkt im Chat. UX Writing und Quellen-Sammlung laufen hier mit (siehe E2.11)._

### E2.1 Game 1 „Token für Token" 🔄
- ✅ **Einzelwort-Token:** Alle Schritte raten jetzt genau **ein Wort** (inkl. Satzzeichen am Schlusswort) — Mehrwort-Token wie „ihre wenigen" oder „in einen abgenutzten" wurden in Einzelschritte aufgeteilt. Runde 1: 8 Schritte, Runde 2: 7, Runde 3: 7 (zuvor 14 gesamt, jetzt 22).
- ✅ **„💡 Lernmoment" entfernt:** Lernmodus-Knopf, Lernbox nach jeder Wahl, Hinweistext im Intro und die `learn`-Texte in den Daten sind komplett raus (inkl. totem CSS).
- ⬜ **Offen:** Audit restlicher Inhalte (Intro, `takeaway`-Box „💡 Merke dir", Abschluss-Box „⚠️ Das Wichtigste", Abschluss-Texte) — sollen die ebenfalls weg/umgebaut?
### E2.2 Game 2 „Stand der Dinge“ 🔄
- ✅ **Tipp gelöscht:** „Tipp: Stelle bewusst Modelle mit älterem und neuerem Cutoff gegenüber …" (Answers-Screen, inkl. toter CSS-Klasse `kc-prompt`).
- ✅ **Hinweistext neu:** „Wähle im Dropdown, welches Modell antwortet und vergleiche die unterschiedlichen Antworten. Du kannst auch zwischen verschiedenen Fragen wählen."
- ✅ **Level 2 „Alle Modelle richtig?" neu:** Übersicht hat jetzt zwei Level-Karten. L2 nutzt **dieselbe Oberfläche wie Level 1**: vier Modell-Slots (freie Wahl per Dropdown) + Frage-Leiste mit „↻ andere Frage" — der User wählt die Person, die alle vier gewählten Modelle korrekt beantworten. **Antworten sind vor der Auflösung verborgen** (Platzhalter „Antwort verborgen"), erst die Auflösung zeigt Antworttexte, Treffer-Prüfung, Team-Ergebnisse (Doppel-Wahl zählt einmal), Zeitleiste. 5 neue „Lebt … heute noch?"-Fragen: Dolly Parton († 25. Aug 2026 — nach allen Cutoffs, alle Modelle falsch), Angela Merkel (lebt — richtig, aber Momentaufnahme), Tina Turner († Mai 2023 — Team zerfällt), Queen Elisabeth II. († Sept 2022 — Team zerfällt), Heidi Klum (lebt — Momentaufnahme). Fakten via Wikipedia/Wikidata verifiziert (Parton wirklich † Aug 2026).
- ✅ **Überschrift Level 1 zurückgesetzt** auf „Vier Antworten, eine Frage" — die „Was denkst du"-Frage ist jetzt Level 2 (Level-2-Karten-Titel trägt sie).
- ✅ Zeitleisten-Hinweis generalisiert: „liegt **außerhalb** des gezeigten Zeitraums" (vorher „vor" — Partons Tod liegt nach 2025).
- ⬜ **Offen:** Audit restlicher Inhalte (Fragen, Reflexion, „💡 Merke dir"/„⚠️ Das Wichtigste", neue L2-Einleitungstexte) — gleiche Frage wie bei Game 1: Erklärboxen behalten oder überarbeiten?
- ✅ **Komplett-Umbau nach Nutzer-Figma (Nov. 2026, Frame 23:40):** **Level 1 komplett gelöscht** (Nutzer-Entscheid „es soll nur noch Level 2 geben") — Views „Antworten vergleichen" + Level-1-Auflösung raus, Datenblock `questions` + die nur dort genutzten Warn-/Live-Boxen raus. Es bleibt der Level-2-Block (5 Personen × 4 Modell-Antworten) mit Treffer-Prüfung + Zeitleiste.
- ✅ **Titel: „Knowledge Cutoff" → „Stand der Dinge"** — der Fachbegriff verschwindet aus dem Game (Überschrift, Katalog, `Game2-Texte.md`); die Themen-Pill „Knowledge Cutoff" im Game-7-Panorama bleibt bewusst stehen (Begriffs-Verlinkung).
- ✅ **Startscreen neu:** Headline „Stand der Dinge" (orange) + **animierte SVG-Grafik** statt Intro-Text/Emoji (Cursor fährt zum „andere Frage"-Button, klickt, Frage blendet durch: Tina → Queen → Heidi → Dolly → Merkel; Dauerschleife ~4 s; `prefers-reduced-motion` = statischer Tina-Zustand; SVG ~1,2 MB lazy per fetch, nicht im Bundle) + Aufgabe-Box (creme, Label „Aufgabe" orange, Text wortgetreu aus Figma) + „Los geht's" → **startet direkt Level 2**. Fortschritts-/Runden-Zeilen entfernt („X von Y Fragen aufgelöst", „Level 2: X Runden gespielt" — Nutzer-Wunsch).
- ✅ **E3-Rollout Game 2:** `.game-root` + Typo-Tokens, alle Aktions-Buttons auf `BaseButton` (orange), kein Scrollen im 430-px-Panel.
- ⬜ **Offen:** Audit der Level-2-Texte (Fragen, Erklärungen, „💡 Merke dir").
### E2.3 Game 3 „Bias – Wenn KI Vorurteile lernt" 🔄
- ✅ **Headline im Game** (Slider-Screen): „Das Ranking verändern" → **„Bring Kim auf Platz 1!"**
- ✅ **Ziel-Kachel „🎯 Ziel: Bring Kim auf Platz 1!" gelöscht** (Template + totes CSS `.game3-slider-task` + toter Daten-Key `sliderGame.task`) — redundant, die Headline trägt die Aufgabe jetzt selbst.
- ⬜ **Offen:** Rest-Audit (Intro, Slider-Screen-Texte, Bias-Moment, Reflexion, „⚠️ Das Wichtigste").
### E2.4 Game 4 „Sycophancy" 🔄
- ✅ **Komplett umbaut (Nutzer-Vorgabe):** Flow wie Game 1 — pro Situation wird eine Geschichte geschildert, „KI konsultieren" zeigt zwei Prompts (Leading vs. Neutral), die Wahl führt zur Auflösung mit Hintergrund-Illustration (Emoji-Platzhalter, echte Illustrationen in E4). Situation 1 „Der Wandertag" (Wetter), Situation 2 „Der unbekannte Pilz". Alte Level **Prompt Ranking** und **Build Your Prompt** gelöscht (Daten + Komponente, inkl. Drag-Logik, Punktesystem, Ergebnis-Urteilen — −15 kB JS). Situation 3 in den Daten als `placeholder: true` angelegt — wird im Spiel übersprungen und erscheint automatisch, sobald die Story gefüllt ist. Debrief = Rückblick der Entscheidungen + „⚠️ Das Wichtigste".
- ✅ **Text-Pass (Nutzer-Vorgabe):** Demo-Hinweis-Kasten komplett gelöscht (Daten `demoNotice` + Template + CSS), Intro-Text gekürzt („Du erlebst gleich verschiedene Situationen: …"), beide Situationstexte + alle vier Auflösungstexte neu (KI-Zitate wörtlich übernommen), Debrief-Text neu („… Deshalb sind neutral formulierte Prompts oft die bessere Wahl."). Drei Tippfehler still korrigiert: „Tad" → „Tag", „anpast" → „anpasst", Komma nach „Stimmt" ergänzt.
- ⬜ **Offen:** Situation 3 (Story vom Nutzer), Illustrationen (E4), Rückblick-Formulierung „Prompt A → …" prüfen.
### E2.5 Game 5 „Sushi-Bento" 🔄
- ✅ **Start immer bei Level 1:** Level-Fortschritt nicht mehr im localStorage gespeichert (`STORAGE_KEY` + `persistUnlock()` gelöscht) — Freischaltungen gelten nur innerhalb der Sitzung (gleiches Muster wie Game 8).
- ⬜ **Offen:** Text-Audit (Fragen, Reflexion, L2-Texte, Platzhalter-Satz „Antwort verborgen – zeigt dir die Auflösung.").
### E2.6 Game 6 „Finde das Muster" 🔄
- ✅ **Intro-Text neu:** „In jeder Runde siehst du 8 Bilder. Sortiere sie in zwei Gruppen mit je 4 Bildern. Welche Regel dahintersteckt, musst du selbst herausfinden." (alter KI-Framing-Absatz ersetzt; 4-Bilder-Hinweis jetzt auch im Intro)
- ✅ **Ablauf-Zeile gelöscht:** „Ablauf: 8 Bilder sortieren → Lösung überprüfen → … Insgesamt 3 Runden." (inkl. totem Daten-Block `game6Data.intro`)
- ✅ **Swap-Toleranz verifiziert:** Links/rechts vertauschte Gruppen gelten als gelöst (E1.2-Fix, Commit `5587008`; per Node-Test nachgeprüft) — gilt in allen 3 Runden. 4-Bilder-Hinweis steht in jeder Runde („… {totalImages / 2} Bilder gehören in jede Gruppe").
- ✅ **Bild-Layout final:** Alle Bilder in einer Reihe — Pool 1×8, Gruppen-Zonen je 1×4, Board 1000 px breit (Kacheln ~115 px; Zwischenstufen 2×4/~140 px und ~190 px verworfen, da zu viel Scrollen). Auflösungs-Textbox bleibt bei 640 px (Lesbarkeit). Pool-Beschriftung „📌 Tisch – hier liegen die Bilder:" gelöscht (inkl. CSS `.ptn-pool-label`).
- ⬜ **Offen:** Rest-Audit (Runden-Lessons, Reflexions-Impulse, „⚠️ Das Wichtigste").
### E2.7 Game 7 „Der Schaf-Detektor" 🔄
- ✅ **Intro-Text neu:** „Baue drei verschiedene Bilder, dass die KI auf allen Bildern „Schaf erkannt" meldet. Du kannst den Hintergrund und das Tier ändern. Die Bilder müssen alle verschieden aussehen."
- ✅ **Aufgabe-Text gekürzt:** „Aufgabe: Stelle drei verschiedene Bilder ein und bringe KI dazu, auf allen dreien „Schaf erkannt" anzuzeigen. Probiere aus, worauf sie anspringt."
- ✅ **KI-Pills unter das Bild verschoben** (waren als Chip ins Bild gelegt; jetzt eigenständige Pill zwischen Bild und Dropdowns, blau = erkannt).
- ✅ **Alter Prototyp (`games/game7.js`) angeglichen:** Demo-Zeile („Die Erkennung ist simuliert…"), Ablauf-Zeile („Bild-Labor öffnen → …") und „Screen 2 von 2 · Bild-Labor" gelöscht (inkl. totem `headerRow`-Helper); Intro- + Aufgabe-Text gleich gezogen. In der Vue-Version existierten diese drei Texte bereits nicht (Screen-Zeile entfiel mit E2.11).
- ⬜ **Offen:** Rest-Audit (Statuszeile, Aufklärungs-Debrief, „⚠️ Das Wichtigste" sofern vorhanden).
### E2.8 Game 8 „Der Schießstand" (Blackbox) 🔄
- ✅ **Titel:** „Die Blackbox-Schießbahn" → „Der Schießstand".
- ✅ **Intro-Text (= Aufgabe) neu:** „Treffe die Mitte der Zielscheibe. Du kannst verschiedene Parameter verändern, du weißt aber nicht, was die Parameter sind."
- ✅ **Tipp-Zeile gelöscht** („Tipp: Probiere systematisch — …") inkl. Daten-Key `intro.hint`.
- ✅ **Howto-Box gelöscht** („🎯 Ziel: … 🏹 Drei Pfeiltypen: … 📐 Winkelregler: … 🧪 Beobachte: …") inkl. Daten-Key `intro.howto` + CSS `.game8-howto`/`.game8-intro-hint`.
- ✅ **Steuerung ent-anonymisiert rückwärts = anonymisiert:** Pfeiltyp-Buttons zeigen nur noch Farbpunkt statt „Holz/Metall/Carbon" (Name nur noch als aria-label), sichtbares Slider-Label „Abschusswinkel" entfernt (nur noch aria-label), **±°-Zahlenanzeiche neben dem Slider ebenfalls gelöscht** (inkl. CSS `.game8-aim-value`). Tote CSS-Regeln (.game8-aim-row label, :deep(strong)) entfernt.
- ✅ **Start immer bei Level 1:** Level-Freischaltung wird nicht mehr im localStorage gespeichert (`STORAGE_KEY`-Block + `persistUnlock()` gelöscht, Daten-Key `STORAGE_KEY` entfernt) — „Weiter spielen — Level X" erscheint nur noch innerhalb einer laufenden Sitzung, jeder frische Öffnen startet bei „Level 1 starten". (Alte Browser-Einträge `game8-blackbox-progress` sind wirkungslos.)
- ⬜ **Offen:** Rest-Audit (Level-Chips „Level 1–3", Versuche-Zeile, Treffer-Feedback, Level-geschafft-Regeltexte, Aufklärungs-Debrief).
### E2.9 Game 9 „Menschliche Arbeit" 🔄
- ✅ **Start immer bei Level 1:** Level-Fortschritt nicht mehr im localStorage gespeichert (`STORAGE_KEY` + `persistUnlock()` gelöscht) — Freischaltungen gelten nur innerhalb der Sitzung (gleiches Muster wie Game 8).
### E2.10 Game 10 „Bilderkennung (Taschenlampe)" 🔄
- ✅ **localStorage komplett entfernt:** toter Session-Check + `persistDone()` (schrieb `{unlocked: 2}`, wurde nirgends gelesen) gelöscht, Daten-Key `STORAGE_KEY` entfernt.
### E2.11 Übergreifend: Textkonsistenz + Quellen sammeln ⬜
- Einheitliche Tonalität, Ansprache und Terminologie über alle Games + allgemeine Oberfläche.
- Zu jedem Thema/Game Quellen notieren (Anzeige folgt später in E5.3).
- ✅ **Screen-Zähler überall entfernt:** Alle reinen Positions-/Level-Anzeigen („Screen X von Y · …", „Token X von Y · Runde …", „Level X von Y · …", „Ergebnis") aus Game 1, 3, 4, 6, 7 gelöscht — inkl. toter CSS-Regeln (`game1-header-row`, `stepNumber`-Computed). **Behalten** (informativ, keine Zähler): Game 2 „Auflösung: …"-Titel, Game 4 Punkte-Zeile, Game 4/5/8/9/10 „Aufklärung · X Versuche". (Game 2: „X von Y Fragen aufgelöst"/„X Runden gespielt" fielen mit dem Startscreen-Umbau weg — Nutzer-Wunsch.)

## E3 — Layout & Spielrahmen

### E3.1 Games ohne Scrollen; Größen & Textgrößen einheitlich 🔄
- Feste Spielfläche passend zum Viewport, innen nur gezielt scrollen; einheitliche Typo-Skala über alle 10 Spiele.
- ✅ **Basis abgenickt & angelegt (`game-shared.css`):** `.game-root` (zoom 1.12, einheitliche Höhenberechnung) + Tokens `--game-text` 14.5 px / `--game-text-sm` 13 px / `--game-chip` 12.5 px. **Buttons: BaseButton (orange) überall** statt `.game-button` (grün) — beim Ausrollen pro Game mitgezogen. Panoramen (Game 1: zoom 1.9, Game 7: 1.25) bleiben bewusst außen vor (Vollbild-Layer).
- ✅ **Game 4 umgestellt:** `.game-root`-Klasse statt eigenem zoom-Block, alle Schriftgrößen auf Tokens (14.5/13/12.5), Buttons bereits BaseButton.
- ✅ **Game 8 umgestellt:** `.game-root` statt zoom 1.05 (jetzt 1.12 — Inhalte ~7 % größer), drei Schriftgrößen auf Tokens, Buttons waren schon BaseButton; eigenes Schrift-Thema (Lora/Cabinet, brauner Text) bleibt als bewusstes Game-Profil erhalten.
- ✅ **Game 8 Pfeil-Illustration (`Pfeil.png`, 179×520 px, transparent):** ersetzt den gezeichneten Strich-Pfeil an allen Spielstellen — fliegend, steckend, als Ziel-Anzeige am Bogen. Materialtypen (Holz/Metall/Carbon) bleiben als verborgene Blackbox-Mechanik; die Wahl-Buttons zeigen weiterhin die farbigen Punkte (Nutzer-Wunsch), der geflogene Pfeil sieht aber immer gleich aus; Level-3-Offenbarungstext angepasst („Die drei Pfeile sahen identisch aus …").
- ✅ **Sprung-Button im Modal (E3.2):** fixer „Zum Spiel"-Pill-Button oben rechts (TopicModal), scrollt horizontal direkt zur Sektion 03 MINI GAME; ausgeblendet im Panorama-Modus.
- ✅ **Game 2 umgestellt (Pilot des Figma-Prozesses):** Nutzer-Frame 23:40 ausgelesen (Session/fileKey s. Chat); Startscreen + Level-2-Screens auf `.game-root` + Tokens (14.5/13/12.5 px), Buttons auf BaseButton; Startscreen kompakt ohne Scroll (Headline, Animation im ~3:1-SVG, Aufgabe-Box, CTA).
- ⬜ **Offen (Restrollout 3, 5, 6, 7, 9, 10) — NEUER PROZESS (Nutzer-Entscheid):** Die Layouts der restlichen Games gestaltet der **Nutzer selbst in Figma** und stellt sie bereit; Umsetzung pro Game in einem Rutsch: Figma-Frame(s) auslesen (MCP, Breite 430 px, Auto Layout, echte Texte, Verhaltens-Kommentare) → Layout umsetzen + `.game-root` + Tokens + BaseButton + Scroll-Check, je ein Commit, Nutzer testet je Stand (Strg+F5). **Ohne Sticky-Buttons (Nutzer-Entscheid)** — zu volle Screens nur kürzen/verdichten oder splitten (Inhalt erscheint erst nach Button-Klick), zuerst relevant für Game 2/3 („Zur Auflösung →"-Screens). Game 5 hat den größten Streubereich (10 px-Schrift). Am Ende: toten `.game-button`-Stil prüfen. Der mechanische Ausrollweg (ohne Figma) ist damit obsolet.
- _Hinweis: erst nach E2, damit die Textmengen final sind._

### E3.2 Raster/Layout-System anlegen 🔄 → aufgegangen im Figma-Prozess (E3.1-Restrollout)
- Nutzer gestaltet die Game-Layouts selbst in Figma (ein Frame pro Screen, 430 px, Auto Layout); Umsetzung über das Figma-MCP-Auslesen je Game — siehe E3.1-Restrollout.

### E3.3 Intro-Screen vor jedem Game überarbeiten ⬜
- Einheitlicher Aufbau, Platz für Animationen/Illus, klarer Start-CTA.

### E3.4 Abschluss-Animation mit Maskottchen nach jedem Game ⬜
- Maskottchen-Charakter definieren; Illus kann ich auch im einheitlichen Stil generieren (Vorschläge zur Freigabe).

### E3.5 Endziel / Endbelohnung gestalten ⬜
- Was passiert, wenn alle 20 Themen geschafft sind? (Überraschungsmoment, Animation, „Garten voll erblüht" …)

### E3.6 Mauszeiger anpassen ⬜
- Custom Cursor mit einheitlichem Stil (Normal + Klick-/Zieh-Zustände), app-weit.

## E4 — Visual Design & Illustration (Figma)

### E4.1 Visual Design aus Figma übernehmen (Design + Texte + Illus) ⬜
- **Benötigt:** Figma-Link(s) zu den relevanten Frames — ich lese Layout, Farben, Maße und Assets direkt aus Figma ein und setze sie um.

### E4.2 Emojis durch Illustrationen ersetzen (einheitlicher Stil) ⬜
- Bestandsaufnahme aller Emoji-Stellen; Stil-Definition an 2–3 Probe-Illus festmachen, dann alle ersetzen.

### E4.3 Icons selbst zeichnen (Close, Zurück, Neu …) ⬜
- Ersetzt `×`, `←`, `↻`, `↙/↗`, `✕` etc. durch eigene SVG-Icons.

### E4.4 Komponenten bauen/anpassen ⬜
- Baukasten aus E4.1–E4.3 (Panels, Buttons, Illus-Slots, Intro-/Abschluss-Screen als wiederverwendbare Komponenten).

## E5 — Rahmen & UX-Features

### E5.1 Haupt-Startscreen überarbeiten + Einleitungstext ⬜
- Die Seite mit den 20 Themen-Kacheln: neuer Aufbau + kurzer Einstiegstext „Worum geht es auf dieser Website?".
- **Überlagert von E6:** Kacheln werden zu animierten Teasern (Poster → Hover → Game).

### E5.2 Begriffserklärungen als Dropdown/Tooltip im Text ⬜
- Glossar-Komponente: markierte Begriffe klickbar → Erklärung aufklappen; Begriff-Liste entsteht im Content-Pass (E2).

### E5.3 Quellen zu den Texten hinterlegen ⬜
- Quellen stammen aus E2.11; Anzeigeort klären (z. B. Fußnote auf Themen-Seite / am Ende der Aufklärung).

## E6 — Animierte Kacheln & Game-Startscreens (Lottie) ⬜

_Konzept (mit Nutzer abgestimmt): **eine Animation pro Game, doppelt verwendet** — die Animation zeigt jeweils das Spielthema (Teaser, kein Garten-Motiv)._

### E6.1 Website-Startscreen: Kachel-Collage ⬜
- Kachel-Grid à la Mailand-Karten-Referenz (organische Formen via `clip-path`/`mask`), jede Kachel = ein Game.
- **Verhalten (Nutzer-Entscheid):** Standard = statisches Poster-PNG; **Hover** spielt die Animation (lazy geladen), Maus raus = stopp + zurück zum Poster; Klick = Navigation ins Game. Touch: kein Hover, direkte Navigation. `prefers-reduced-motion`: überall Poster.
- Zu jedem Zeitpunkt max. eine aktive Animation (Performance).

### E6.2 Game-Startscreen: Animation in Dauerschleife ⬜
- Dieselbe Lottie-JSON, größer, animiert beim Betreten des Games (Loop; ggf. „Replay"-Detail später klären).
- Hängt an E3.3 (einheitlicher Intro-Screen).
- ✅ **Game 2 als Pilot umgesetzt (Nov. 2026):** statt Lottie ein von Hand gebautes SVG, das alle Zustände als Ebenen mitbringt (`Game2StartArt.vue`: lazy fetch + Injizieren, Cursor-Klick-Loop ~4 s, Reihenfolge wie im Spiel, reduced-motion = statischer Zustand). Der Lottie-Weg bleibt für die übrigen Games offen (E6.3-Tests stehen aus).

### E6.3 Assets (Nutzer animiert in After Effects) ⬜
- Pro Game: Lottie-JSON (Export via LottieFiles-Plugin) + Poster-PNG (Frame 1, nahtloser Hover-Übergang) in `public/images/gameN/`.
- **Design-Regeln:** einheitliches Artboard (z. B. 400×500 Hochformat), Sicherheitszone mittig (Kachel-Maske darf Rand abschneiden), 2–3 bewegte Elemente pro Szene, Loop 2–5 s, schlank halten (wenige Farben/Pfade — Lottie-Größe).
- Nutzer: AE vorhanden (eingerostet), Lottie neu — Einstieg über Puppet-Pins + LottieFiles-Export, erste Testszene wird sofort im Browser geprüft.

### E6.4 Integration (Code) ⬜
- `GameAnimation.vue` als lottie-web-Wrapper (Poster-Standard → Hover-Play → Game-Loop), lazy Loading der JSONs.
- Einstieg über Game 1 als Pilot, dann ausrollen.

### E6.5 Maskottchen ⬜ (offen: separates Element neben den Kacheln oder entfällt)
- Empfehlung: geschichtetes SVG (Körper/Arme/Beine/Auge als einzelne Pfade, aus Figma) → **Code-Animation** (Winken um Schulter-Pivot, Blinzeln, Laufen als Bob+Beinschwung), interaktiv (Reaktion auf Hover/Klick).
- AE/Lottie nur für komplexe Szenen; überschneidet sich mit E3.4 (Abschluss-Animation) — dort mitdenken.

## E7 — Vertrauens-Ebene: Hilfe-Button „KI-Hilfe+“ ⬜

_Aus dem Ideen-Parkplatz („Inhalte zum Thema Vertrauen in KI unterbringen, vielleicht als zweite Ebene statt als eigenes Game“). Pilot: **nur Game 2 (Cutoff)** — bewährt sich der Mechanismus, Ausrollen auf weitere Games._

### E7.1 Hilfe-Button im Spiel ⬜
- Dezenter Hilfe-Button am Spielrand (Pilot: Game 2, Level-2-Screen).
- Klick öffnet ein **Fake-Preis-Modal**: „KI-Hilfe+ 4,99 €/Monat*“ — bewusst **ohne** Karten-Eingabeformular (kein echtes Bezahl-UI simulieren).
- Der eigentliche Hilfe-Inhalt ist ein **neutraler Hilfe-Kasten** (💡, keine Persona/„Helfer“-Charakter) mit einem Hinweis zur aktuellen Frage.
- Der Helfer hat **selbst einen Cutoff** (z. B. Anfang 2023): Bei Tina Turner/Dolly Parton sicher falsch („Sie lebt noch!“), bei Queen richtig — das verstärkt das Spielthema: Auch Hilfe ist nur ein Modell mit Wissensstand.
- Hilfe-Nutzung **intern loggen** (localStorage/Event), aber **nicht anzeigen** — Auswertungsform (Lernbericht? Lehrkraft-Sicht?) später entscheiden.

## Ideen-Parkplatz
- ~~Inhalte zum Thema Vertrauen in KI unterbringen (vielleicht zweite Ebene, nicht als Games)~~ → als Hilfe-Button-Ebene umgesetzt → **E7** (Pilot Game 2).
- (Alles, was dir noch einfällt — einfach hier ergänzen, ich räume es dann in die Epics ein.)
