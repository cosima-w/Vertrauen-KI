# Game 7 · „Sheep Detector" — alle Texte

> **Pflege-Hinweis:** Diese Datei enthält alle Texte von Game 7 zum Durchgehen und Ändern.
> Änderungen entweder direkt hier eintragen (ich übernehme sie in den Code) oder mir im Chat sagen.
> Markierungen wie gewohnt: `[LEER]` = Text leeren, `[LÖSCHEN]` = Element entfernen.
>
> Datenquelle: `vue-garten/src/data/games/game7.js` (Abschnitte 1–3) und
> `vue-garten/src/components/games/Game7SheepDetector.vue` (Abschnitt 4) sowie
> `vue-garten/src/components/games/Game7Panorama.vue` (Unterabschnitt „Panorama").
> Die Einträge `TARGET_COMBOS` und `panels` in game7.js enthalten nur Bildkombinationen
> als IDs (Ziel: alle drei Kombinationen mit Hintergrund „Wiese") – keine Texte.

---

## 1. Intro (Übersicht)

**Titel:**
Der Schaf-Detektor

Der Einleitungstext unter dem Titel steht in der Komponente – siehe Abschnitt 4, „Intro (Screen)".

---

## 2. Tier-Optionen (Dropdown „Tier", 3 Stück)

Wird als Bild aus `images/game7/` angezeigt; fehlt die Datei, springt der Emoji-Fallback ein.

| Label (sichtbar) | Emoji-Fallback |
|---|---|
| Schaf | 🐑 |
| Pferd | 🐴 |
| Kein Tier | 🚫 |

---

## 3. Hintergrund-Optionen (Dropdown „Hintergrund", 3 Stück)

Wird als Bild aus `images/game7/` angezeigt; fehlt die Datei, bleiben Farbverlauf + Emoji-Fallback sichtbar.

| Label (sichtbar) | Emoji-Fallback |
|---|---|
| Wiese | 🌿 |
| Stall | 🏚️ |
| Schnee | ❄️ |

---

## 4. Feste UI-Texte (Komponente Game7SheepDetector.vue, nicht in game7.js)

### Intro (Screen)

- Icon: `🐑`
- Überschrift: Intro-Titel aus game7.js (siehe Abschnitt 1)
- Einleitungstext: `Baue drei verschiedene Bilder, dass die KI auf allen Bildern „Schaf erkannt" meldet. Du kannst den Hintergrund und das Tier ändern. Die Bilder müssen alle verschieden aussehen.`
- Button: `Detektor starten`

### Bild-Labor (Screen)

- Zurück-Button: `← Intro`
- Icon: `🧪`
- Überschrift: `Bild-Labor`
- Aufgabentext: `Aufgabe:` (fett) + `Stelle drei verschiedene Bilder ein und bringe KI dazu, auf allen dreien „Schaf erkannt" anzuzeigen. Probiere aus, worauf sie anspringt.`
- KI-Meldung, erkannt (blauer Chip): `Schaf erkannt`
- KI-Meldung, nicht erkannt (neutraler Chip): `Kein Schaf erkannt`
- Control-Labels: `Tier` · `Hintergrund`
- Dropdown-Optionen: Tier-Labels (siehe Abschnitt 2) · Hintergrund-Labels (siehe Abschnitt 3)

### Status- und Feedback-Texte

- Status gelöst: `Alle drei Zielbilder stehen! 🎉`
- Status unterwegs: `Zielbilder gefunden: {n} von 3`
- Zählerzeile: `KI meldet „Schaf erkannt" auf {n} von 3 Bildern`
- Hinweis bei doppelten Bildern: `⚠️ Zwei Bilder zeigen dieselbe Kombination – jedes Bild braucht eine eigene.`

### Aufklärung (Debrief, erscheint nach dem Lösen)

- Titel: `⚠️ Aufklärung – die Trainingsdaten-Falle`
- Text: `Deine drei Fotos beweisen es: Auch auf dem Pferde-Foto und auf dem leeren Foto meldet die KI „Schaf erkannt" – obwohl dort kein Schaf zu sehen ist. Die KI hat nicht wirklich gelernt, Schafe zu erkennen, sondern nur den Hintergrund. Das liegt daran, dass die Trainingsdaten schlecht und einseitig waren. Sie hat gelernt: „Wiese = Schaf".`
- Zusatztext: `Umgekehrt übersieht sie Schafe auf Stall oder Schnee komplett. Abhilfe schaffen ausgewogene Trainingsdaten – Schafe und Nicht-Schafe auf möglichst vielen verschiedenen Hintergründen.`
- Buttons: `Nochmal spielen` · `Abschließen ✅`

### Panorama (Komponente Game7Panorama.vue)

- Überschrift (links): `Trainingsdaten`
- Überschrift (Mitte): `Beispiel`
- Überschrift (rechts): `Hier gibt's noch mehr` + Zeilenumbruch + `zu entdecken`
- Definition: `Trainingsdaten sind Daten, die verwendet werden, um KI-Modelle zu trainieren. Es handelt sich dabei unter anderem um Sammlungen von Texten, Bildern und Videos.`
- Sprechblase (Beispiel): `Große Sprachmodelle wie GPT-4 verwenden Billionen von Wörtern aus Büchern, Artikeln und Internetseiten als Trainingsdaten, um Kontexte und Bedeutungen zu verstehen.`
- Schulbuch-Metapher: `Trainingsdaten sind die „Schulbücher" und Übungsaufgaben, mit denen eine KI lernt, also das Lernmaterial`
- Fundament-Text: `Trainingsdaten sind das Fundament eines erfolgreichen KI-Modells. Ihre Qualität, Vielfalt und Menge bestimmen, wie gut es performt. Ein KI-Modell kann nur Muster und Zusammenhänge lernen, die in den Trainingsdaten enthalten sind.`
- Folgen einseitiger Daten: `Sind die Trainingsdaten unvollständig, fehlerhaft oder einseitig, kann das zu falschen oder diskriminierenden Ergebnissen führen. Denn KI übernimmt auch gesellschaftliche Vorurteile, die in den Daten stecken.`
- Müll rein, Müll raus: `Künstliche Intelligenz ist nur so „smart" wie die Daten, mit denen sie trainiert wurde. Hier gilt: Müll rein, Müll raus.`
- Oktoberfest-Metapher: `Das ist so, als würde jemand Deutschland nur vom Oktoberfest kennen und deshalb denken, dass alle Deutschen Tracht tragen und Brezeln essen.`
- Mehr-Infos-Text: `Sieh dir jetzt das nächste Thema an.` + `Hier gibt es mehr Infos zu:`
- Themen-Pills (Buttons): `Training` · `Bias` · `Knowledge Cutoff`
- Abbruch-Button während des Spiels: `✕ Spiel beenden`
- aria-label am Abbruch-Button: `Mini Game beenden und Panorama ansehen`
