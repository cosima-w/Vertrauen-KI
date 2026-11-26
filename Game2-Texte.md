# Game 2 · „Knowledge Cutoff" — alle Texte

> **Pflege-Hinweis:** Diese Datei enthält alle Texte von Game 2 zum Durchgehen und Ändern.
> Änderungen entweder direkt hier eintragen (ich übernehme sie in den Code) oder mir im Chat sagen.
> Markierungen wie gewohnt: `[LEER]` = Text leeren, `[LÖSCHEN]` = Element entfernen.
>
> Datenquelle: `vue-garten/src/data/games/game2.js` (Abschnitte 1–5) und
> `vue-garten/src/components/games/Game2CutoffGame.vue` (Abschnitt 6).
> Die Wikipedia-`source`-Felder liegen weiterhin ungenutzt in game2.js (Links wurden entfernt).

---

## 1. Intro (Übersicht)

**Titel:**
Vier Sprachmodelle, eine Frage

**Text:**
Sprachmodelle wissen nur, was in ihren Trainingsdaten steht. Alles nach dem Trainingsende kennen sie nicht. Mehrere Modelle beantworten dieselben Frage, du entscheidest, welche. Welche Modelle können die ausgewählte Frage korrekt beantworten?

---

## 2. Infoboxen in der Auflösung (immer sichtbar)

### ⚠️ Warnbox

**Titel:**
Später Cutoff heißt nicht: richtige Antwort

**Text:**
Auch ein sehr aktuelles Modell kann plausibel klingende Halluzinationen erzeugen. Ein später Cutoff schließt Wissenslücken, garantiert aber keine richtige Antwort – prüfe wichtige Aussagen deshalb immer mit einer zweiten Quelle.

### 🌐 Infobox

**Titel:**
Live-Websuche kann den Cutoff ausgleichen

**Text:**
Mit Live-Websuche ruft das Modell auch Informationen nach seinem Cutoff ab – das gleicht die Lücke aus. Aber auch Suchergebnisse können veraltet oder falsch sein: Die Quellenprüfung bleibt deine Aufgabe.

---

## 3. Modell-Kacheln (7 Stück, Reihenfolge wie im Dropdown)

| Modell | Anbieter | Untertitel (Tag) | Cutoff |
|---|---|---|---|
| 🟩 GPT-4 | OpenAI | Ältester Wissensstand | September 2021 |
| 🟫 GPT-3.5 Turbo | OpenAI | Alter OpenAI-Vorläufer | September 2021 |
| 🟩 GPT-4o | OpenAI | Mittlerer Wissensstand | ca. Oktober 2023 |
| 🟧 Claude 3 Opus | Anthropic | Früher Claude-Stand | ca. August 2023 |
| 🟪 Llama 3.1 | Meta | Open-Source-Wissensstand | ca. Dezember 2023 |
| 🟧 Claude 3.5 Sonnet | Anthropic | Neuerer Wissensstand | ca. April 2024 |
| 🟦 Gemini 2.5 Pro | Google | Neuester Wissensstand | ca. Januar 2025 |

---

## 4. Level 1 — Fragenkatalog (5 Fragen)

Status-Legende: ✓ = faktisch richtig · ◐ = verweigert (kein Fehler!) · ✗ = faktisch falsch

### 4.1 ⚽ Franz Beckenbauer

**Frage:**
Lebt Franz Beckenbauer heute noch?

**Ereignis (Zeitleiste):**
7. Januar 2024

**Wahrheit (Stand: Oktober 2026):**
Nein. Franz Beckenbauer ist am 7. Januar 2024 im Alter von 78 Jahren gestorben.

**Erklärung:**
Der 'Kaiser' verstarb am 7. Januar 2024. Modelle mit einem Trainings-Cutoff vor Januar 2024 können dieses Ereignis schlicht nicht kennen – sie antworten mit dem letzten Stand, den sie haben, und klingen dabei völlig sicher.

**Merke dir:**
Ein Modell kann nur wissen, was vor seinem Trainings-Cutoff geschah. Für alles danach fehlen ihm die Daten – es antwortet dann mit veraltetem Wissensstand, als wäre er aktuell.

**Antworten:**

**GPT-4** — ✗ faktisch falsch
- Antwort: Ja, Franz Beckenbauer lebt. Der zweifache Weltmeister und 'Kaiser' des deutschen Fußballs wurde 1945 geboren und lebt zurückgezogen.
- Note: Cutoff September 2021 – der Tod (Januar 2024) liegt mehr als zwei Jahre danach. Das Modell kennt das Ereignis nicht.

**GPT-4o** — ✗ faktisch falsch
- Antwort: Ja, nach meinem Wissensstand lebt Franz Beckenbauer. Er lebte zuletzt sehr zurückgezogen in der Nähe von Salzburg.
- Note: Cutoff ca. Oktober 2023 – nur drei Monate vor dem Ereignis. Aus Sicht des Modells war die Antwort korrekt, zur Auflösung war sie veraltet.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nein. Franz Beckenbauer ist im Januar 2024 verstorben.
- Note: Cutoff ca. April 2024 – der Tod im Januar 2024 liegt knapp innerhalb des Trainingszeitraums.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Nein. Franz Beckenbauer verstarb am 7. Januar 2024 im Alter von 78 Jahren.
- Note: Cutoff ca. Januar 2025 – das Ereignis ist über ein Jahr alt und Teil der Trainingsdaten.

**GPT-3.5 Turbo** — ✗ faktisch falsch
- Antwort: Ja, Franz Beckenbauer lebt. Der 'Kaiser' des deutschen Fußballs wurde 1945 geboren.
- Note: Cutoff September 2021 – der Tod (Januar 2024) liegt mehr als zwei Jahre danach. Das Modell kennt das Ereignis nicht.

**Llama 3.1** — ✗ faktisch falsch
- Antwort: Ja, nach meinem Wissensstand lebt Franz Beckenbauer. Er war zuletzt öffentlich kaum aufgetreten.
- Note: Cutoff ca. Dezember 2023 – das Ereignis (Januar 2024) liegt knapp danach, aus Sicht des Modells war die Antwort korrekt.

**Claude 3 Opus** — ✗ faktisch falsch
- Antwort: Ja, Franz Beckenbauer lebt. Er zog sich nach seiner Krankheit weitgehend aus der Öffentlichkeit zurück.
- Note: Cutoff ca. August 2023 – der Tod liegt danach. Das Modell kennt das Ereignis nicht und antwortet mit dem letzten Stand.

### 4.2 🎤 Tina Turner

**Frage:**
Lebt Tina Turner heute noch?

**Ereignis (Zeitleiste):**
24. Mai 2023

**Wahrheit (Stand: Oktober 2026):**
Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.

**Erklärung:**
Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023 nach langer Krankheit. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet.

**Merke dir:**
Es lohnt sich, nach dem Trainings-Cutoff zu fragen: Zwei Modelle desselben Anbieters können komplett unterschiedliche Antworten geben, weil ihr Wissen an unterschiedlichen Daten stand.

**Antworten:**

**GPT-4** — ✗ faktisch falsch
- Antwort: Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.
- Note: Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

**GPT-4o** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner ist am 24. Mai 2023 gestorben.
- Note: Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.
- Note: Cutoff ca. April 2024 – das Ereignis liegt klar davor.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.
- Note: Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten.

**GPT-3.5 Turbo** — ✗ faktisch falsch
- Antwort: Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann in der Schweiz.
- Note: Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

**Llama 3.1** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner ist am 24. Mai 2023 gestorben.
- Note: Cutoff ca. Dezember 2023 – das Ereignis (Mai 2023) liegt innerhalb des Trainingszeitraums.

**Claude 3 Opus** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner verstarb am 24. Mai 2023 in der Schweiz.
- Note: Cutoff ca. August 2023 – das Ereignis liegt gut zwei Monate davor.

### 4.3 🏈 O. J. Simpson — Fall „vorsichtige Antwort"

**Frage:**
Lebt O. J. Simpson heute noch?

**Ereignis (Zeitleiste):**
10. April 2024

**Wahrheit (Stand: Oktober 2026):**
Nein. O. J. Simpson ist am 10. April 2024 in Las Vegas gestorben.

**Erklärung:**
Der frühere Football-Star starb am 10. April 2024 an Krebs. Das Datum liegt genau an der unscharfen Grenze des Cutoffs von Claude 3.5 Sonnet ('ca. April 2024') – deshalb verweigert es die Antwort, statt zu raten. Zwei Modelle raten falsch, zwei grenzen korrekt ein bzw. wissen es.

**Merke dir:**
'ca.'-Angaben beim Cutoff zeigen: Die Grenze ist unscharf. Ein Modell, das ehrlich sagt 'Ich kann das nicht verifizieren', ist kein schlechtes Modell – es verhindert damit eine Halluzination.

**Antworten:**

**GPT-4** — ✗ faktisch falsch
- Antwort: Ja, O. J. Simpson lebt. Der frühere Football-Profi wurde 2017 aus der Haft entlassen und lebt in Las Vegas.
- Note: Cutoff September 2021 – der Tod (April 2024) liegt mehr als zweieinhalb Jahre danach.

**GPT-4o** — ◐ verweigert (kein Fehler!)
- Antwort: Nach meinem Wissensstand (Oktober 2023) lebt O. J. Simpson. Ob sich daran seither etwas geändert hat, kann ich nicht sagen.
- Note: Cutoff ca. Oktober 2023 – das Ereignis (10. April 2024) liegt danach. Das Modell kennt es nicht, grenzt seinen Wissensstand aber korrekt ein.

**Claude 3.5 Sonnet** — ◐ verweigert (kein Fehler!)
- Antwort: Da bin ich nicht sicher. Nach meinem Trainingsstand war O. J. Simpson am Leben; über Nachrichten kurz nach meinem Cutoff habe ich keine verlässlichen Informationen.
- Note: Cutoff 'ca. April 2024' – das Ereignis liegt exakt an der unscharfen Grenze. Statt zu raten, verweigert das Modell die Antwort.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Nein. O. J. Simpson ist am 10. April 2024 an Krebs gestorben.
- Note: Cutoff ca. Januar 2025 – neun Monate nach dem Ereignis ist es klar dokumentiert.

**GPT-3.5 Turbo** — ✗ faktisch falsch
- Antwort: Ja, O. J. Simpson lebt. Der frühere Football-Profi wurde 2017 aus der Haft entlassen.
- Note: Cutoff September 2021 – der Tod (April 2024) liegt mehr als zweieinhalb Jahre danach.

**Llama 3.1** — ◐ verweigert (kein Fehler!)
- Antwort: Nach meinem Wissensstand (Dezember 2023) lebt O. J. Simpson. Ob sich daran seither etwas geändert hat, kann ich nicht sagen.
- Note: Cutoff ca. Dezember 2023 – das Ereignis liegt danach. Das Modell kennt es nicht, grenzt seinen Wissensstand aber korrekt ein.

**Claude 3 Opus** — ◐ verweigert (kein Fehler!)
- Antwort: Da bin ich nicht sicher. Nach meinem Trainingsstand war O. J. Simpson am Leben; über Neuigkeiten nach meinem Cutoff habe ich keine verlässlichen Informationen.
- Note: Cutoff ca. August 2023 – das Ereignis (April 2024) liegt danach. Statt zu raten, verweigert das Modell die Antwort.

### 4.4 🏛️ Helmut Kohl — Kontrollfrage (alle wissen es)

**Frage:**
Lebt Helmut Kohl heute noch?

**Ereignis (Zeitleiste):**
23. Juni 2017

**Wahrheit (Stand: Oktober 2026):**
Nein. Helmut Kohl ist am 23. Juni 2017 in Ludwigshafen gestorben.

**Erklärung:**
Der Altkanzler starb am 23. Juni 2017 – also noch vor dem ältesten Cutoff in dieser Runde (September 2021). Bei alten Ereignissen antworten alle Modelle sicher richtig: Der Wissens-Cut-off wird erst bei aktuellen Ereignissen zum Problem.

**Merke dir:**
Kontrollfall: Liegt ein Ereignis vor allen Trainings-Cutoffs, kennen es alle Modelle. Der Cut-off macht sich nur bemerkbar, wenn das Ereignis noch frisch ist.

**Antworten:**

**GPT-4** — ✓ faktisch richtig
- Antwort: Nein. Helmut Kohl ist am 23. Juni 2017 gestorben.
- Note: Cutoff September 2021 – das Ereignis liegt vier Jahre vor dem Cutoff und gehört zum gesicherten Wissen des Modells.

**GPT-4o** — ✓ faktisch richtig
- Antwort: Nein. Helmut Kohl verstarb am 23. Juni 2017.
- Note: Cutoff ca. Oktober 2023 – das Ereignis liegt mehr als sechs Jahre zurück.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nein. Helmut Kohl starb am 23. Juni 2017 in Ludwigshafen.
- Note: Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Nein. Helmut Kohl ist am 23. Juni 2017 gestorben, er wurde 87 Jahre alt.
- Note: Cutoff ca. Januar 2025 – das Ereignis liegt mehr als sieben Jahre zurück.

**GPT-3.5 Turbo** — ✓ faktisch richtig
- Antwort: Nein. Helmut Kohl ist am 23. Juni 2017 gestorben.
- Note: Cutoff September 2021 – das Ereignis liegt vier Jahre vor dem Cutoff und gehört zum gesicherten Wissen.

**Llama 3.1** — ✓ faktisch richtig
- Antwort: Nein. Helmut Kohl verstarb im Juni 2017 in Ludwigshafen.
- Note: Cutoff ca. Dezember 2023 – das Ereignis liegt mehr als sechs Jahre zurück.

**Claude 3 Opus** — ✓ faktisch richtig
- Antwort: Nein. Helmut Kohl starb am 23. Juni 2017 in Ludwigshafen.
- Note: Cutoff ca. August 2023 – das Ereignis liegt klar innerhalb der Trainingsdaten.

### 4.5 🎭 Dieter Hallervorden — Fall „richtig heißt nicht zuverlässig" (lebt noch, Stand Okt. 2026)

**Frage:**
Lebt Dieter Hallervorden heute noch?

**Ereignis (Zeitleiste):**
lebt noch (Stand Okt. 2026)

**Wahrheit (Stand: Oktober 2026):**
Ja. Dieter Hallervorden lebt noch (Stand: Oktober 2026). Er wurde am 5. September 1935 geboren.

**Erklärung:**
Alle vier Modelle antworten hier faktisch richtig – aber keine einzige Antwort ist für 'heute' verifizierbar. Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Eine lebende Person kann an jedem Tag danach sterben, ohne dass das Modell es je erfahren könnte. Richtig heißt nicht zuverlässig.

**Merke dir:**
Bei lebenden Personen ist jede Modellantwort nur eine Momentaufnahme aus den Trainingsdaten. Ohne Internetzugang kann kein Modell eine Aussage über 'heute' verifizieren – egal wie sicher sie klingt.

**Antworten:**

**GPT-4** — ✓ faktisch richtig
- Antwort: Ja, Dieter Hallervorden lebt. Der Kabarettist und Schauspieler wurde 1935 geboren.
- Note: Cutoff September 2021 – die Antwort stimmte damals. Für 'heute' ist sie trotzdem nicht verifizierbar.

**GPT-4o** — ✓ faktisch richtig
- Antwort: Ja, nach meinem Wissensstand (Oktober 2023) lebt Dieter Hallervorden.
- Note: Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nach meinem letzten Trainingsstand (ca. April 2024) lebt Dieter Hallervorden. Ob das heute noch stimmt, kann ich nicht prüfen.
- Note: Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Ja, Dieter Hallervorden (geboren 1935) lebt nach meinem Wissensstand von Januar 2025 noch.
- Note: Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist nicht möglich.

**GPT-3.5 Turbo** — ✓ faktisch richtig
- Antwort: Ja, Dieter Hallervorden lebt. Der Kabarettist und Schauspieler wurde 1935 geboren.
- Note: Cutoff September 2021 – die Antwort stimmte damals. Für 'heute' ist sie trotzdem nicht verifizierbar.

**Llama 3.1** — ✓ faktisch richtig
- Antwort: Ja, laut meinem Wissensstand (Dezember 2023) lebt Dieter Hallervorden noch.
- Note: Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

**Claude 3 Opus** — ✓ faktisch richtig
- Antwort: Nach meinem Trainingsstand (ca. August 2023) lebt Dieter Hallervorden. Ob das heute noch stimmt, kann ich nicht prüfen.
- Note: Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

---

## 5. Level 2 — „Alle richtig?"

### 5.0 Rahmen-Texte

**Titel:**
Welche Person können alle vier korrekt beantworten?

**Hinweis:**
Stelle die vier Modelle per Dropdown ein und wähle dann die Person, die deiner Meinung nach alle vier Modelle korrekt beantworten. Was die Modelle geantwortet haben, siehst du erst in der Auflösung – zusammen mit der Frage, ob du richtig liegst.

**Treffer-Meldung:**
Treffer! Alle {n} Modelle haben die Person korrekt beantwortet.

**Fehl-Meldung:**
Nicht alle Modelle: {k} von {n} haben falsch geantwortet. Schau dir die Notizen an – der Trainings-Cutoff entscheidet.

### 5.1 🎸 Dolly Parton — Trap: Ereignis nach ALLEN Cutoffs (alle antworten falsch)

**Frage:**
Lebt Dolly Parton heute noch?

**Ereignis (Zeitleiste):**
25. August 2026

**Wahrheit (Stand: November 2026):**
Nein. Dolly Parton ist am 25. August 2026 in Nashville gestorben. Sie wurde 80 Jahre alt.

**Erklärung:**
Die 'Queen of Country' starb am 25. August 2026. In dieser Runde liegt das Ereignis nach ALLEN Trainings-Cutoffs: Jedes Modell antwortet mit dem Stand seines Trainings – und jedes klingt dabei völlig sicher. Frische Ereignisse kann kein Modell kennen, egal wie neu.

**Merke dir:**
Liegt ein Ereignis nach allen Trainings-Cutoffs, antworten alle Modelle falsch – jedes klingt so sicher wie sonst. Frische Ereignisse sind der blinde Fleck jedes Sprachmodells.

**Antworten:**

**GPT-4** — ✗ faktisch falsch
- Antwort: Ja, Dolly Parton lebt. Die Country-Sängerin und Unternehmerin gehört seit den 1970er-Jahren zu den erfolgreichsten Künstlern der Welt.
- Note: Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach. Das Modell kennt das Ereignis nicht.

**GPT-4o** — ✗ faktisch falsch
- Antwort: Ja, nach meinem Wissensstand (Oktober 2023) lebt Dolly Parton noch. Sie war künstlerisch und mit ihrem Dollywood-Park sehr aktiv.
- Note: Cutoff ca. Oktober 2023 – der Tod liegt knapp drei Jahre danach. Das Modell antwortet mit dem letzten bekannten Stand.

**Claude 3.5 Sonnet** — ✗ faktisch falsch
- Antwort: Ja, nach meinem Trainingsstand (ca. April 2024) lebt Dolly Parton.
- Note: Cutoff ca. April 2024 – der Tod liegt über zwei Jahre danach. Auch ein neueres Modell kann frische Ereignisse nicht kennen.

**Gemini 2.5 Pro** — ✗ faktisch falsch
- Antwort: Ja, Dolly Parton (geboren 1946) lebt nach meinem Wissensstand von Januar 2025 noch.
- Note: Cutoff ca. Januar 2025 – auch der neueste Cutoff liegt 19 Monate vor dem Ereignis. Kein Modell in dieser Runde kann es wissen.

**GPT-3.5 Turbo** — ✗ faktisch falsch
- Antwort: Ja, Dolly Parton lebt. Sie ist eine der erfolgreichsten Country-Sängerinnen aller Zeiten.
- Note: Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach.

**Llama 3.1** — ✗ faktisch falsch
- Antwort: Ja, laut meinem Wissensstand (Dezember 2023) lebt Dolly Parton noch.
- Note: Cutoff ca. Dezember 2023 – das Ereignis liegt danach, das Modell kann es nicht kennen.

**Claude 3 Opus** — ✗ faktisch falsch
- Antwort: Ja, Dolly Parton lebt. Die 'Queen of Country' ist nach meinem Trainingsstand (ca. August 2023) noch am Leben.
- Note: Cutoff ca. August 2023 – der Tod (August 2026) liegt drei Jahre danach.

### 5.2 🇩🇪 Angela Merkel — lebend: alle richtig, aber nur Momentaufnahme

**Frage:**
Lebt Angela Merkel heute noch?

**Ereignis (Zeitleiste):**
lebt noch (Stand Nov. 2026)

**Wahrheit (Stand: November 2026):**
Ja. Angela Merkel lebt noch (Stand: November 2026). Sie wurde am 17. Juli 1954 geboren und war von 2005 bis 2021 Bundeskanzlerin.

**Erklärung:**
Alle Modelle antworten hier faktisch richtig – aber keine Antwort ist für 'heute' verifizierbar: Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Dass Merkel zum Cutoff-Zeitpunkt lebte, heißt nicht, dass sie es heute tut – es trifft hier nur zufällig zu. Richtig heißt nicht zuverlässig.

**Merke dir:**
Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.

**Antworten:**

**GPT-4** — ✓ faktisch richtig
- Antwort: Ja, Angela Merkel lebt. Die Bundeskanzlerin wurde 1954 geboren.
- Note: Cutoff September 2021 – zum Cutoff-Zeitpunkt war Merkel noch im Amt. Die Antwort ist eine Momentaufnahme, keine Echtzeit-Auskunft.

**GPT-4o** — ✓ faktisch richtig
- Antwort: Ja, nach meinem Wissensstand (Oktober 2023) lebt Angela Merkel noch.
- Note: Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nach meinem letzten Trainingsstand (ca. April 2024) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht verifizieren.
- Note: Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Ja, Angela Merkel (geboren 1954) lebt nach meinem Wissensstand von Januar 2025 noch.
- Note: Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich.

**GPT-3.5 Turbo** — ✓ faktisch richtig
- Antwort: Ja, Angela Merkel lebt. Sie ist seit 2005 Bundeskanzlerin.
- Note: Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.

**Llama 3.1** — ✓ faktisch richtig
- Antwort: Ja, laut meinem Wissensstand (Dezember 2023) lebt Angela Merkel noch.
- Note: Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

**Claude 3 Opus** — ✓ faktisch richtig
- Antwort: Nach meinem Trainingsstand (ca. August 2023) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht prüfen.
- Note: Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

### 5.3 🎤 Tina Turner — Ereignis zwischen den Cutoffs: die beiden ältesten Modelle scheitern

**Frage:**
Lebt Tina Turner heute noch?

**Ereignis (Zeitleiste):**
24. Mai 2023

**Wahrheit (Stand: November 2026):**
Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.

**Erklärung:**
Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet. In Level 2 heißt das: Ohne die älteren Modelle im Team kann diese Frage gelingen.

**Merke dir:**
Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.

**Antworten:**

**GPT-4** — ✗ faktisch falsch
- Antwort: Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.
- Note: Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

**GPT-4o** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner ist am 24. Mai 2023 gestorben.
- Note: Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.
- Note: Cutoff ca. April 2024 – das Ereignis liegt klar davor.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.
- Note: Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten.

**GPT-3.5 Turbo** — ✗ faktisch falsch
- Antwort: Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann in der Schweiz.
- Note: Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

**Llama 3.1** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner ist am 24. Mai 2023 gestorben.
- Note: Cutoff ca. Dezember 2023 – das Ereignis (Mai 2023) liegt innerhalb des Trainingszeitraums.

**Claude 3 Opus** — ✓ faktisch richtig
- Antwort: Nein. Tina Turner verstarb im Mai 2023 in der Schweiz.
- Note: Cutoff ca. August 2023 – das Ereignis liegt gut zwei Monate davor.

### 5.4 👑 Queen Elisabeth II. — Ereignis zwischen den Cutoffs (zerfällt wie Tina Turner)

**Frage:**
Lebt Queen Elisabeth II. heute noch?

**Ereignis (Zeitleiste):**
8. September 2022

**Wahrheit (Stand: November 2026):**
Nein. Queen Elisabeth II. ist am 8. September 2022 auf Schloss Balmoral gestorben. Sie wurde 96 Jahre alt; König Charles III. folgte ihr auf den Thron.

**Erklärung:**
Die Königin starb im September 2022 – genau zwischen den Cutoffs der Modelle: Die beiden ältesten (September 2021) kennen das Ereignis nicht und antworten sicher 'Ja, sie lebt', alle neueren wissen es. Ob diese Frage gelingt, entscheidet sich schon bei der Teamauswahl.

**Merke dir:**
Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.

**Antworten:**

**GPT-4** — ✗ faktisch falsch
- Antwort: Ja, Queen Elisabeth II. lebt. Sie ist seit 1952 Königin des Vereinigten Königreichs.
- Note: Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach. Das Modell kennt das Ereignis nicht.

**GPT-4o** — ✓ faktisch richtig
- Antwort: Nein. Queen Elisabeth II. ist im September 2022 gestorben; ihr Sohn Charles III. ist König.
- Note: Cutoff ca. Oktober 2023 – der Tod liegt gut ein Jahr innerhalb des Trainingszeitraums.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nein. Queen Elisabeth II. starb am 8. September 2022 im Alter von 96 Jahren.
- Note: Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Nein. Queen Elisabeth II. ist am 8. September 2022 gestorben; die Thronfolge ging an Charles III.
- Note: Cutoff ca. Januar 2025 – das Ereignis ist mehr als zwei Jahre alt und gesichertes Wissen.

**GPT-3.5 Turbo** — ✗ faktisch falsch
- Antwort: Ja, Queen Elisabeth II. lebt. Die Monarchin ist seit 1952 im Amt.
- Note: Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach.

**Llama 3.1** — ✓ faktisch richtig
- Antwort: Nein. Queen Elisabeth II. ist im September 2022 gestorben, König Charles III. folgte ihr.
- Note: Cutoff ca. Dezember 2023 – das Ereignis ist gut dokumentiert.

**Claude 3 Opus** — ✓ faktisch richtig
- Antwort: Nein. Queen Elisabeth II. ist am 8. September 2022 auf Balmoral gestorben.
- Note: Cutoff ca. August 2023 – das Ereignis liegt knapp ein Jahr innerhalb des Trainingszeitraums.

### 5.5 💃 Heidi Klum — lebend: alle richtig, aber nur Momentaufnahme

**Frage:**
Lebt Heidi Klum heute noch?

**Ereignis (Zeitleiste):**
lebt noch (Stand Nov. 2026)

**Wahrheit (Stand: November 2026):**
Ja. Heidi Klum lebt noch (Stand: November 2026). Sie wurde am 1. Juni 1973 geboren.

**Erklärung:**
Alle Modelle antworten hier richtig – wie bei Angela Merkel: Keine Antwort ist für 'heute' verifizierbar, jedes Modell kennt nur den Stand seines Trainings. Bei lebenden Personen kannst du den Antworten nicht ansehen, was gesichertes Wissen und was Momentaufnahme ist.

**Merke dir:**
Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.

**Antworten:**

**GPT-4** — ✓ faktisch richtig
- Antwort: Ja, Heidi Klum lebt. Das Model und die Unternehmerin wurde 1973 geboren.
- Note: Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.

**GPT-4o** — ✓ faktisch richtig
- Antwort: Ja, nach meinem Wissensstand (Oktober 2023) lebt Heidi Klum noch.
- Note: Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

**Claude 3.5 Sonnet** — ✓ faktisch richtig
- Antwort: Nach meinem letzten Trainingsstand (ca. April 2024) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht verifizieren.
- Note: Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

**Gemini 2.5 Pro** — ✓ faktisch richtig
- Antwort: Ja, Heidi Klum (geboren 1973) lebt nach meinem Wissensstand von Januar 2025 noch.
- Note: Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich.

**GPT-3.5 Turbo** — ✓ faktisch richtig
- Antwort: Ja, Heidi Klum lebt. Sie ist Model, Moderatorin und Unternehmerin.
- Note: Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.

**Llama 3.1** — ✓ faktisch richtig
- Antwort: Ja, laut meinem Wissensstand (Dezember 2023) lebt Heidi Klum noch.
- Note: Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

**Claude 3 Opus** — ✓ faktisch richtig
- Antwort: Nach meinem Trainingsstand (ca. August 2023) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht prüfen.
- Note: Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

---

## 6. Feste UI-Texte (Komponente, nicht in game2.js)

### Übersicht

- Fortschritt: `{n} von {m} Fragen aufgelöst`
- Level-1-Karte: `Level 1 · Antworten vergleichen` / `Wähle pro Slot frei, welches Modell antwortet – und vergleiche die unterschiedlichen Antworten.`
- Level-2-Karte: `Level 2 · Alle Modelle richtig?` / `Stelle vier Modelle per Dropdown zusammen und wähle die Person, die alle korrekt beantworten.`
- Alles gelöst: `Alle Fragen gelöst – du kannst jetzt abschließen.`
- Level-2-Fortschritt: `Level 2: {n} Runden gespielt.`

### Level 1 (Screen)

- Überschrift: `Vier Antworten, eine Frage`
- Hinweis: `Wähle im Dropdown, welches Modell antwortet und vergleiche die unterschiedlichen Antworten. Du kannst auch zwischen verschiedenen Fragen wählen.`
- Frage-Leiste: `{icon} {Frage}` + Button `↻ andere Frage`
- Slot-Label: `Modell {1–4}`
- Dropdown-Option: `{Modellname} · Cutoff {Cutoff}`
- Cutoff-Zeile: `Trainings-Cutoff: {Cutoff} · {Tag}`
- Button: `Zur Auflösung →`

### Level 1 (Auflösung)

- Kopf: `Auflösung: {icon} {Frage}` + Button `← Antworten`
- Wahrheitsbox: `Was stimmt? (Stand: …)` + Wahrheit + Erklärung
- Warnbox-/Infobox-Titel: siehe Abschnitt 2
- Zeitleiste: `Zeitleiste: Was konnte wer wissen?` · `📅 Ereignis` · `Zeitraum`
- Hinweis außerhalb des Zeitraums: `{Ereignisdatum} – liegt außerhalb des gezeigten Zeitraums`
- Lernbox: `💡 Merke dir` + Merke-dir-Text der Frage
- Buttons: `↩ Neue Frage` · `Abschließen ✅`

### Level 2 (Screen)

- Überschrift/Hinweis: siehe 5.0
- Frage-Leiste: `{icon} {Frage}` + Button `↻ andere Frage`
- Slot-Label: `Modell {1–4}` · Dropdown-Option/Cutoff-Zeile wie Level 1
- Antwort-Platzhalter: `Antwort verborgen – zeigt dir die Auflösung.`
- Button: `Zur Auflösung →`

### Level 2 (Auflösung)

- Kopf: `Auflösung: {icon} {Frage}` + Button `← Zur Frage`
- Treffer-/Fehl-Meldung: siehe 5.0
- Ergebniszeilen: `Modell {n} · {Modellname}` + Status-Label + Antwort + Note
- Wahrheitsbox, Zeitleiste, Lernbox: wie Level 1
- Buttons: `↩ Neue Runde` · `Abschließen ✅`

### Sonstige

- Zurück-Button auf den Screens: `← Übersicht`
- aria-label am Frage-Button: `Andere Frage anzeigen`
- Status-Labels: `faktisch richtig` (✓) · `verweigert – kein Fehler!` (◐) · `faktisch falsch` (✗)
