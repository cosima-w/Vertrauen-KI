# Backlog — KI-Garten Website & Spiele

_Stand: 20.11.2026 · Arbeitsweise pro Aufgabe: Umsetzung → Build-Check → Git-Commit → Freigabe im Browser (localhost:5173)._

Legende: ⬜ offen · 🔄 in Arbeit · ✅ erledigt

## E1 — Bugfixes: Spiele korrekt spielbar (zuerst)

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

## E2 — Layout & Spielrahmen

### E2.1 Games ohne Scrollen; Größen & Textgrößen einheitlich ⬜
- Feste Spielfläche passend zum Viewport, innen nur gezielt scrollen; einheitliche Typo-Skala über alle 10 Spiele.

### E2.2 Raster/Layout-System anlegen ⬜
- CSS-Grid/Flex-Grundlage für alle Spiel-Screens (und ggf. zuerst in Figma durchspielen).

### E2.3 Intro-Screen vor jedem Game überarbeiten ⬜
- Einheitlicher Aufbau, Platz für Animationen/Illus, klarer Start-CTA.

### E2.4 Abschluss-Animation mit Maskottchen nach jedem Game ⬜
- Maskottchen-Charakter definieren; Illus kann ich auch im einheitlichen Stil generieren (Vorschläge zur Freigabe).

### E2.5 Endziel / Endbelohnung gestalten ⬜
- Was passiert, wenn alle 20 Themen geschafft sind? (Überraschungsmoment, Animation, „Garten voll erblüht" …)

### E2.6 Mauszeiger anpassen ⬜
- Custom Cursor mit einheitlichem Stil (Normal + Klick-/Zieh-Zustände), app-weit.

## E3 — Visual Design & Illustration (Figma)

### E3.1 Visual Design aus Figma übernehmen (Design + Texte + Illus) ⬜
- **Benötigt:** Figma-Link(s) zu den relevanten Frames — ich lese Layout, Farben, Maße und Assets direkt aus Figma ein und setze sie um.

### E3.2 Emojis durch Illustrationen ersetzen (einheitlicher Stil) ⬜
- Bestandsaufnahme aller Emoji-Stellen; Stil-Definition an 2–3 Probe-Illus festmachen, dann alle ersetzen.

### E3.3 Icons selbst zeichnen (Close, Zurück, Neu …) ⬜
- Ersetzt `×`, `←`, `↻`, `↙/↗`, `✕` etc. durch eigene SVG-Icons.

### E3.4 Komponenten bauen/anpassen ⬜
- Baukasten aus E3.1–E3.3 (Panels, Buttons, Illus-Slots, Intro-/Abschluss-Screen als wiederverwendbare Komponenten).

## E4 — Inhalt & UX

### E4.1 Haupt-Startscreen überarbeiten + Einleitungstext ⬜
- Die Seite mit den 20 Themen-Kacheln: neuer Aufbau + kurzer Einstiegstext „Worum geht es auf dieser Website?".

### E4.2 UX Writing überarbeiten ⬜
- Einheitliche Tonalität über alle Oberflächen; Änderungen laufen wie gehabt über `Website-Texte.md` / `Spiele-Texte.md`.

### E4.3 Begriffserklärungen als Dropdown/Tooltip im Text ⬜
- Glossar-Komponente: markierte Begriffe klickbar → Erklärung aufklappen; Begriff-Liste zuerst sammeln.

### E4.4 Quellen zu den Texten hinterlegen ⬜
- Quellen pro Thema/Game sammeln; Anzeigeort klären (z. B. Fußnote auf Themen-Seite / am Ende der Aufklärung).

## Ideen-Parkplatz
- (Alles, was dir noch einfällt — einfach hier ergänzen, ich räume es dann in die Epics ein.)
