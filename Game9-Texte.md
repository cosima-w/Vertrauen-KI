# Game 9 · „Menschliche Arbeit" — alle Texte

> **Pflege-Hinweis:** Diese Datei enthält alle Texte von Game 9 zum Durchgehen und Ändern.
> Änderungen entweder direkt hier eintragen (ich übernehme sie in den Code) oder mir im Chat sagen.
> Markierungen wie gewohnt: `[LEER]` = Text leeren, `[LÖSCHEN]` = Element entfernen.
>
> Datenquelle: `vue-garten/src/data/games/game9.js` (Abschnitte 1–7) und
> `vue-garten/src/components/games/Game9HumanWorkGame.vue` (Abschnitt 8).

---

## 1. Intro (Übersicht)

**Titel:**
Menschliche Arbeit

**Text:**
Hinter KI steckt unsichtbare menschliche Arbeit. In drei Leveln machst du genau diese Arbeit nach. Ohne sie könnte KI nicht lernen.

---

## 2. Level 1 — CAPTCHA: Aufgabe & Feedback

**Aufgabe:**
Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist.

**Feedback bei richtiger Auswahl:**
✅ Richtig! Du hast alle Zahlen-Bilder gefunden.

**Feedback bei Fehlern (Platzhalter: {missed} = übersehene Lösungskacheln, {wrong} = falsch gewählte Kacheln):**
❌ Nicht ganz: {missed} übersehen, {wrong} fälschlich gewählt. Korrigiere deine Auswahl!

---

## 3. Level 1 — Kacheln (9 Stück, Reihenfolge wird beim Levelstart gemischt)

Lösung = Kachel gehört zur Auswahl („Zahl zu sehen").

| Kachel | Bild-Datei | Emoji-Fallback | Alt-Text (Bildbeschreibung) | Lösung |
|---|---|---|---|---|
| 1 | `images/game9/z_01.png` | 🕒 | Bahnhofsuhr mit Ziffernblatt | ✓ |
| 2 | `images/game9/z_02.png` | 🏷️ | Hausnummer 48 an einer Steinwand | ✓ |
| 3 | `images/game9/z_03.png` | 🎈 | Luftballon in Form einer 4 | ✓ |
| 4 | `images/game9/z_04.png` | 🏁 | Laufbahn mit Bahnen-Markierung 100 | ✓ |
| 5 | `images/game9/oz_01.png` | 🚲 | Alte Fahrräder an einem Zaun | — |
| 6 | `images/game9/oz_02.png` | 🍌 | Bananen in einer Schale | — |
| 7 | `images/game9/oz_03.png` | 🌳 | Großer Baum auf einem Feld | — |
| 8 | `images/game9/oz_04.png` | 🏃 | Jogger auf einer Brücke | — |
| 9 | `images/game9/oz_05.png` | 📬 | Briefkasten am Gartenzaun | — |

---

## 4. Level 2 — Bild ↔ Beschreibung (5 Paare)

### 4.1 ☕ Kaffeetasse

**Bild-Label (Alt-Text):**
Kaffeetasse

**Beschreibung (Text-Karte):**
Ein guter Start in den Tag.

**Feedback bei Treffer:**
✅ Passt! Der Klassiker am Morgen.

### 4.2 🍌 Banane

**Bild-Label (Alt-Text):**
Banane

**Beschreibung (Text-Karte):**
Für den schneller Hunger.

**Feedback bei Treffer:**
✅ Passt! Der schnelle Snack.

### 4.3 🌅 Sonnenuntergang

**Bild-Label (Alt-Text):**
Sonnenuntergang

**Beschreibung (Text-Karte):**
Stimmungsvolles Licht.

**Feedback bei Treffer:**
✅ Passt! Stimmung erkannt.

### 4.4 🚲 Fahrrad

**Bild-Label (Alt-Text):**
Fahrrad

**Beschreibung (Text-Karte):**
Ein umweltfreundliches Fortbewegungsmittel.

**Feedback bei Treffer:**
✅ Passt! Umweltfreundlich unterwegs.

### 4.5 🍕 Pizza

**Bild-Label (Alt-Text):**
Pizza

**Beschreibung (Text-Karte):**
Ein beliebtes italienisches Gericht.

**Feedback bei Treffer:**
✅ Passt! Buon appetito.

---

## 5. Level 3 — Objekte markieren (Annotation)

**Aufgabe:**
Ziehe mit der Maus ein Rechteck um jeden Blumentopf!

(Keine weiteren Datentexte: Die Suchszene ist ein Foto (`images/game9/blumentopf.jpg`) mit 10 Blumentöpfen, die nur als Koordinaten hinterlegt sind.)

---

## 6. Auflösung nach jedem Level („Was dahintersteckt")

### 6.1 Level 1

**Regel:**
Was dahintersteckt: CAPTCHA-Antworten werden doppelt genutzt — sie prüfen, ob du ein Mensch bist, und labeln gleichzeitig Bilder (Hausnummern, Ampeln, Preise …) als Trainingsdaten. Millionen Menschen leisten diese Arbeit täglich, oft für wenig Geld.

### 6.2 Level 2

**Regel:**
Was dahintersteckt: Bildbeschreibungen entstehen millionenfach durch menschliche Handarbeit. Clickworker beschreiben Fotos — genau diese Beschreibungen brauchen KI-Modelle, um Bilder zu verstehen und selbst Bildunterschriften zu erzeugen.

### 6.3 Level 3

**Regel:**
Was dahintersteckt: Objekte markieren (Annotation) ist Handarbeit — Menschen zeichnen Rahmen um jedes einzelne Objekt in jedem Bild. Erst diese mühsame Arbeit macht es KI-Möglich, Objekte selbstständig zu erkennen.

---

## 7. Debrief — Aufklärung

**Titel:**
Aufklärung — unsichtbare Arbeit

**Text:**
Alle drei Level haben etwas gemeinsam: Ohne Menschen gäbe es hier nichts zu lösen. CAPTCHA-Klicken, Bildbeschreibungen und Objekt-Markierungen sind reale Arbeiten, mit denen Menschen Trainingsdaten für KI erzeugen — oft unsichtbar im Hintergrund und schlecht bezahlt (man spricht auch von „Ghost Work"). Die nächste Stufe: Menschen bewerten KI-Antworten mit Daumen hoch/runter, damit Modelle lernen, was Menschen als gute Antwort empfinden (RLHF). KI-Modelle sind also nie „menschenfrei" — sie stecken voller menschlicher Arbeit, versteckt in den Trainingsdaten.

---

## 8. Feste UI-Texte (Komponente, nicht in game9.js)

### Intro

- Button: `Level 1 starten`

### Spiel-Kopfzeile (alle Level)

- Level-Chip: `Level {id}` · gesperrt: `🔒 Level {id}`
- Versuche: `Versuche: {Versuche}`
- Zurück-Button: `← Intro`

### Level 1 (CAPTCHA)

- Überschrift: `Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist.`
- Aufgabentext: siehe Abschnitt 2
- Hinweis ohne Kacheln: `Keine Kacheln zum Spielen vorhanden.`
- Auswahl-Häkchen auf Kachel: `✓`
- Button: `Absenden` (inaktiv, solange nichts ausgewählt ist)
- Level-geschafft-Box: `✅ Level {id} geschafft — alle {Anzahl} Zahlen-Kacheln gefunden!`
- Regel-Text: siehe Abschnitt 6.1
- Button: `Weiter zu Level {nächstes Level}`

### Level 2 (Bild ↔ Beschreibung)

- Überschrift: `Verbind jedes Bild mit der passenden Beschreibung.`
- Hinweis: `Klicke auf die Bilder, um sie auszuwählen.`
- Häkchen auf gelösten Karten: `✓`
- Status: `Richtig zugeordnet: {Richtig} von {Gesamt} · Versuche: {Versuche}`
- Fehl-Feedback: `❌ Nicht zusammengehörig — probier es nochmal!`
- Treffer-Feedback: siehe Abschnitt 4 (je Paar)
- Level-geschafft-Box: `✅ Level {id} geschafft — alle {Gesamt} Paare nach {Versuche} {Versuch|Versuchen}!`
- Regel-Text: siehe Abschnitt 6.2
- Button: `Weiter zu Level {nächstes Level}` · im letzten Level: `Zur Aufklärung →`

### Level 3 (Objekte umranden)

- Überschrift: `Umrande das Objekt!`
- Aufgabentext: siehe Abschnitt 5
- aria-label der Szene: `Regal mit vielen Blumentöpfen`
- Fallback-Text im Bild (wenn Foto fehlt): `Bild fehlt`
- Häkchen im gefundenen Topf: `✓`
- Status: `Umrandet: {Gefunden} von {Gesamt} · Fehlversuche: {Fehlversuche} · Versuche: {Versuche}` (Fehlversuche-Anteil nur bei Fehlversuchen)
- Button: `💡 Lösung zeigen`
- Level-geschafft-Box: `✅ Level {id} geschafft — alle {Gesamt} Blumentöpfe umrandet ({Fehlversuche} {Fehlversuch|Fehlversuche})!` (Klammer-Anteil nur bei Fehlversuchen)
- Regel-Text: siehe Abschnitt 6.3
- Button: `Weiter zu Level {nächstes Level}` · im letzten Level: `Zur Aufklärung →`

### Aufklärung (Debrief)

- Zurück-Button: `← Level 3`
- Lernbox-Titel: `⚠️ Das Wichtigste`
- Text: siehe Abschnitt 7
- Buttons: `Nochmal spielen` · `Abschließen ✅`
