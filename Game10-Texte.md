# Game 10 · „Flashlight" — alle Texte

> **Pflege-Hinweis:** Diese Datei enthält alle Texte von Game 10 zum Durchgehen und Ändern.
> Änderungen entweder direkt hier eintragen (ich übernehme sie in den Code) oder mir im Chat sagen.
> Markierungen wie gewohnt: `[LEER]` = Text leeren, `[LÖSCHEN]` = Element entfernen.
>
> Datenquelle: `vue-garten/src/data/games/game10.js` (Abschnitte 1–4) und
> `vue-garten/src/components/games/Game10FlashlightGame.vue` (Abschnitt 5).
> Technische Werte (Bildpfade, Koordinaten, Radien) sind wie besprochen nicht Teil dieser Datei.

---

## 1. Intro (Übersicht)

**Titel:**
Bilderkennung

**Text:**
Unter dem schwarzen Schleier verbirgt sich ein Bild. Mit drei Taschenlampen suchst du die Stellen, an denen eine KI ein Objekt erkennt. Welche drei Stellen sind es? Finde es heraus!

---

## 2. Fundstellen — die drei Geheimbereiche

Die drei Bereiche, an denen die KI Merkmale findet. Im Spiel erscheinen sie nur als „Geheimbereich 1–3" (siehe Abschnitt 5); die echten Labels zeigt erst der Rückblick auf dem Aufklärungs-Screen.

**Geheimbereich 1:**
Nase

**Geheimbereich 2:**
Ohren

**Geheimbereich 3:**
Fell

---

## 3. Auflösung im Spiel-Screen (alle drei Bereiche gefunden)

**Frage:**
Hast du erkannt, um was es sich handelt?

**Antwort:**
KI kann mit diesen drei Merkmalen erkennen, dass es sich um einen Hund handelt.

**Erklärung:**
Was dahintersteckt: Eine KI erkennt Objekte über Merkmale, die an genau diesen Stellen stecken — Augen, Konturen, Muster, Proportionen. Erst werden Kanten und Farbverläufe gefunden, dann Formen wie Augen und Schnauze, am Ende das Ganze: „Hund, 97 %".

---

## 4. Aufklärung (Debrief-Screen)

**Titel:**
Aufklärung — Wie KI Bilder sieht

**Text (Lernbox „Das Wichtigste"):**
Für dich war die Aufgabe leicht: Augen, Fell, Pfoten — klar ein Hund. Eine KI „sieht" aber keine Bilder, sondern nur Zahlen. Aus Millionen Beispielen lernt sie Muster: erst Kanten und Farbverläufe, dann Formen wie Augen und Schnauze, zuletzt das Ganze — **„Hund, 97 %"**. Genau die Bereiche, die du mit deinen Lichtkreisen aufgedeckt hast, sind die Stellen, an denen die KI ihre Beweise sammelt. Und wie beim Verpacken gilt: Was die KI erkennt, hat sie aus Beispielen gelernt — gibt es davon zu wenige oder sind sie einseitig, entstehen Verzerrungen, die du in den nächsten Spielen kennenlernst.

*(Im Code ist „Hund, 97 %" über ein `<strong>`-Tag fett markiert — hier als Fettdruck wiedergegeben.)*

---

## 5. Feste UI-Texte (Komponente, nicht in game10.js)

### Intro (Screen)

- Icon: 🔦
- Titel: aus game10.js (siehe Abschnitt 1)
- Button: `Licht an! 🔦`

### Spiel (Screen)

- Fundstand oben links: `Gefunden: {n} von {m}`
- Zurück-Button: `← Intro`
- Überschrift: `Woran erkennt eine KI Objekte?`
- Aufgaben-Hinweis: `Bewege die drei Lichtkreise und decke die Bereiche auf, an denen eine KI wichtige Merkmale findet.`
- Bildbeschreibung der Szene (aria-label): `Schwarz verdecktes Hundebild mit drei Lichtkreisen`
- Lampen-Badges an den Lichtkreisen: `✓` (gefunden/eingefroren) · `{1–3}` (freie Lampe)
- Fund-Checkliste: `{✓ wenn gefunden | ○ wenn offen} Geheimbereich {1–3}`
- Status-Zeile (noch nichts gefunden): `Noch dunkel — beweg die orange Taschenlampe!`
- Status-Zeile (Teilfunde): `{n} von {m} gefunden — weiter mit der nächsten Taschenlampe!`

### Spiel (Auflösung, alle drei Bereiche gefunden)

- Erfolgs-Zeile: `✅ Alle {n} Bereiche gefunden!`
- Frage-Zeile: `🔍 {Frage}` — Fragetext siehe Abschnitt 3
- Antwort und Erklärung: aus game10.js (siehe Abschnitt 3)
- Button: `Zur Aufklärung →`

### Aufklärung (Screen)

- Fortschritt oben links: `Aufklärung · 3 Bereiche entdeckt`
- Button oben rechts: `🔦 Nochmal suchen`
- Icon: 🔦
- Titel: aus game10.js (siehe Abschnitt 4)
- Lernbox-Titel: `⚠️ Das Wichtigste`
- Lernbox-Text: aus game10.js (siehe Abschnitt 4)
- Rückblick-Box: `Deine Fundstellen im Rückblick:` + je Fundstelle `✓ {Label}` (Nase · Ohren · Fell, siehe Abschnitt 2)
- Buttons: `Nochmal spielen` · `Abschließen ✅`
