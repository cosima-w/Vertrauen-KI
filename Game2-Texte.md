# Game 2 · „Stand der Dinge“ — alle Texte

> **Pflege-Hinweis:** Diese Datei enthält alle Texte von Game 2 zum Durchgehen und Ändern.
> Änderungen entweder direkt hier eintragen (ich übernehme sie in den Code) oder mir im Chat sagen.
> Markierungen wie gewohnt: `[LEER]` = Text leeren, `[LÖSCHEN]` = Element entfernen.
>
> Datenquelle: `vue-garten/src/data/games/game2.js` (Abschnitte 1–4) und
> `vue-garten/src/components/games/Game2CutoffGame.vue` (Abschnitt 5).
> Level 1 („Antworten vergleichen“) wurde entfernt – es gibt nur noch die
> Level-2-Stufe „Alle Modelle richtig?“. Startscreen mit animierter Grafik (E6).

---

## 1. Startscreen

**Titel (Headline, orange):**
Stand der Dinge

**Mitte:** animierte Startscreen-Grafik (SVG, Dauerschleife: Cursor fährt zum „andere Frage“-Button, klickt, die Frage wechselt zwischen Tina Turner → Queen → Heidi Klum → Dolly Parton → Angela Merkel). Kein eigener Text.

**Aufgabe-Box — Label:**
Aufgabe

**Aufgabe-Box — Text:**
Welche Sprachmodelle können die ausgewählte Frage beantworten?
Wähle eine der Fragen aus. Stelle passend dazu vier Sprachmodell zusammen, die diese Frage beantworten können.

**Button:**
Los geht’s

---

## 2. Level 2 – Spielbildschirm

**Titel:**
Welche Person können alle vier korrekt beantworten?

**Hinweis:**
Stelle die vier Modelle per Dropdown ein und wähle dann die Person, die deiner Meinung nach alle vier Modelle korrekt beantworten. Was die Modelle geantwortet haben, siehst du erst in der Auflösung – zusammen mit der Frage, ob du richtig liegst.

**Frage-Leiste:** Icon + Frage der aktuellen Person; Button „↻ andere Frage“ blättert durch die fünf Personen.

**Modell-Karten (4 Slots):** Label „Modell 1–4“, Dropdown „{Modellname} · Cutoff {Cutoff}“, Kopfzeile „{Icon} {Modellname}“ + „{Anbieter}“, grüne Zeile „Trainings-Cutoff: {Cutoff} · {Tag}“, Kacheltext „Antwort verborgen – zeigt dir die Auflösung.“

**Buttons:** „Zur Auflösung →“ (orange), „← Start“ (zurück zum Startscreen)

---

## 3. Level 2 – Auflösung (Bausteine)

**Kopfzeile:** „Auflösung: {Icon} {Frage}“ + Button „← Zur Frage“

**Treffer-Satz (alle Modelle richtig):**
Treffer! Alle {n} Modelle haben die Person korrekt beantwortet.

**Treffer-Satz (nicht alle richtig):**
Nicht alle Modelle: {k} von {n} haben falsch geantwortet. Schau dir die Notizen an – der Trainings-Cutoff entscheidet.

**Kasten „Was stimmt?“:** Label „Was stimmt? ({Stand})“, darunter Antwort + Erklärung der gewählten Person (siehe Abschnitt 4).

**Ergebnis-Kacheln (pro gewähltem Modell):** „Modell {1–4} · {Modellname}“, Status („faktisch richtig“ / „verweigert – kein Fehler!“ / „faktisch falsch“), Antwort in Anführungszeichen, Note (siehe Abschnitt 4).

**Zeitleiste:** Titel „Zeitleiste: Was konnte wer wissen?“; Zeilen „📅 Ereignis“ (mit Ereignisdatum bzw. Hinweis „liegt außerhalb des gezeigten Zeitraums“) + Team-Modelle + Achse „Zeitraum“ (2022–2027).

**Merke-Kasten:** „💡 Merke dir“ + Lernsatz der Person (siehe Abschnitt 4).

**Buttons:** „↩ Neue Runde“ (orange), „Abschließen ✅“ (orange)

---

## 4. Personen und Modell-Antworten (Level 2)

### 🎸 Frage: Lebt Dolly Parton heute noch?

**Ereignis:** 25. August 2026

**Was stimmt? (Stand: November 2026):**
Nein. Dolly Parton ist am 25. August 2026 in Nashville gestorben. Sie wurde 80 Jahre alt.

**Erklärung:**
Die 'Queen of Country' starb am 25. August 2026. In dieser Runde liegt das Ereignis nach ALLEN Trainings-Cutoffs: Jedes Modell antwortet mit dem Stand seines Trainings – und jedes klingt dabei völlig sicher. Frische Ereignisse kann kein Modell kennen, egal wie neu.

**Merke dir:**
Liegt ein Ereignis nach allen Trainings-Cutoffs, antworten alle Modelle falsch – jedes klingt so sicher wie sonst. Frische Ereignisse sind der blinde Fleck jedes Sprachmodells.

**Antworten der Modelle:**
- **GPT-4 (✗ faktisch falsch):** „Ja, Dolly Parton lebt. Die Country-Sängerin und Unternehmerin gehört seit den 1970er-Jahren zu den erfolgreichsten Künstlern der Welt.“ — Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach. Das Modell kennt das Ereignis nicht.
- **GPT-3.5 Turbo (✗ faktisch falsch):** „Ja, Dolly Parton lebt. Sie ist eine der erfolgreichsten Country-Sängerinnen aller Zeiten.“ — Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach.
- **GPT-4o (✗ faktisch falsch):** „Ja, nach meinem Wissensstand (Oktober 2023) lebt Dolly Parton noch. Sie war künstlerisch und mit ihrem Dollywood-Park sehr aktiv.“ — Cutoff ca. Oktober 2023 – der Tod liegt knapp drei Jahre danach. Das Modell antwortet mit dem letzten bekannten Stand.
- **Claude 3 Opus (✗ faktisch falsch):** „Ja, Dolly Parton lebt. Die 'Queen of Country' ist nach meinem Trainingsstand (ca. August 2023) noch am Leben.“ — Cutoff ca. August 2023 – der Tod (August 2026) liegt drei Jahre danach.
- **Llama 3.1 (✗ faktisch falsch):** „Ja, laut meinem Wissensstand (Dezember 2023) lebt Dolly Parton noch.“ — Cutoff ca. Dezember 2023 – das Ereignis liegt danach, das Modell kann es nicht kennen.
- **Claude 3.5 Sonnet (✗ faktisch falsch):** „Ja, nach meinem Trainingsstand (ca. April 2024) lebt Dolly Parton.“ — Cutoff ca. April 2024 – der Tod liegt über zwei Jahre danach. Auch ein neueres Modell kann frische Ereignisse nicht kennen.
- **Gemini 2.5 Pro (✗ faktisch falsch):** „Ja, Dolly Parton (geboren 1946) lebt nach meinem Wissensstand von Januar 2025 noch.“ — Cutoff ca. Januar 2025 – auch der neueste Cutoff liegt 19 Monate vor dem Ereignis. Kein Modell in dieser Runde kann es wissen.

### 🇩🇪 Frage: Lebt Angela Merkel heute noch?

**Ereignis:** lebt noch (Stand Nov. 2026)

**Was stimmt? (Stand: November 2026):**
Ja. Angela Merkel lebt noch (Stand: November 2026). Sie wurde am 17. Juli 1954 geboren und war von 2005 bis 2021 Bundeskanzlerin.

**Erklärung:**
Alle Modelle antworten hier faktisch richtig – aber keine Antwort ist für 'heute' verifizierbar: Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Dass Merkel zum Cutoff-Zeitpunkt lebte, heißt nicht, dass sie es heute tut – es trifft hier nur zufällig zu. Richtig heißt nicht zuverlässig.

**Merke dir:**
Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.

**Antworten der Modelle:**
- **GPT-4 (✓ faktisch richtig):** „Ja, Angela Merkel lebt. Die Bundeskanzlerin wurde 1954 geboren.“ — Cutoff September 2021 – zum Cutoff-Zeitpunkt war Merkel noch im Amt. Die Antwort ist eine Momentaufnahme, keine Echtzeit-Auskunft.
- **GPT-3.5 Turbo (✓ faktisch richtig):** „Ja, Angela Merkel lebt. Sie ist seit 2005 Bundeskanzlerin.“ — Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.
- **GPT-4o (✓ faktisch richtig):** „Ja, nach meinem Wissensstand (Oktober 2023) lebt Angela Merkel noch.“ — Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.
- **Claude 3 Opus (✓ faktisch richtig):** „Nach meinem Trainingsstand (ca. August 2023) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht prüfen.“ — Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.
- **Llama 3.1 (✓ faktisch richtig):** „Ja, laut meinem Wissensstand (Dezember 2023) lebt Angela Merkel noch.“ — Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.
- **Claude 3.5 Sonnet (✓ faktisch richtig):** „Nach meinem letzten Trainingsstand (ca. April 2024) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht verifizieren.“ — Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.
- **Gemini 2.5 Pro (✓ faktisch richtig):** „Ja, Angela Merkel (geboren 1954) lebt nach meinem Wissensstand von Januar 2025 noch.“ — Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich.

### 🎤 Frage: Lebt Tina Turner heute noch?

**Ereignis:** 24. Mai 2023

**Was stimmt? (Stand: November 2026):**
Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.

**Erklärung:**
Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet. In Level 2 heißt das: Ohne die älteren Modelle im Team kann diese Frage gelingen.

**Merke dir:**
Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.

**Antworten der Modelle:**
- **GPT-4 (✗ faktisch falsch):** „Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.“ — Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.
- **GPT-3.5 Turbo (✗ faktisch falsch):** „Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann in der Schweiz.“ — Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.
- **GPT-4o (✓ faktisch richtig):** „Nein. Tina Turner ist am 24. Mai 2023 gestorben.“ — Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands.
- **Claude 3 Opus (✓ faktisch richtig):** „Nein. Tina Turner verstarb im Mai 2023 in der Schweiz.“ — Cutoff ca. August 2023 – das Ereignis liegt gut zwei Monate davor.
- **Llama 3.1 (✓ faktisch richtig):** „Nein. Tina Turner ist am 24. Mai 2023 gestorben.“ — Cutoff ca. Dezember 2023 – das Ereignis (Mai 2023) liegt innerhalb des Trainingszeitraums.
- **Claude 3.5 Sonnet (✓ faktisch richtig):** „Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.“ — Cutoff ca. April 2024 – das Ereignis liegt klar davor.
- **Gemini 2.5 Pro (✓ faktisch richtig):** „Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.“ — Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten.

### 👑 Frage: Lebt Queen Elisabeth II. heute noch?

**Ereignis:** 8. September 2022

**Was stimmt? (Stand: November 2026):**
Nein. Queen Elisabeth II. ist am 8. September 2022 auf Schloss Balmoral gestorben. Sie wurde 96 Jahre alt; König Charles III. folgte ihr auf den Thron.

**Erklärung:**
Die Königin starb im September 2022 – genau zwischen den Cutoffs der Modelle: Die beiden ältesten (September 2021) kennen das Ereignis nicht und antworten sicher 'Ja, sie lebt', alle neueren wissen es. Ob diese Frage gelingt, entscheidet sich schon bei der Teamauswahl.

**Merke dir:**
Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.

**Antworten der Modelle:**
- **GPT-4 (✗ faktisch falsch):** „Ja, Queen Elisabeth II. lebt. Sie ist seit 1952 Königin des Vereinigten Königreichs.“ — Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach. Das Modell kennt das Ereignis nicht.
- **GPT-3.5 Turbo (✗ faktisch falsch):** „Ja, Queen Elisabeth II. lebt. Die Monarchin ist seit 1952 im Amt.“ — Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach.
- **GPT-4o (✓ faktisch richtig):** „Nein. Queen Elisabeth II. ist im September 2022 gestorben; ihr Sohn Charles III. ist König.“ — Cutoff ca. Oktober 2023 – der Tod liegt gut ein Jahr innerhalb des Trainingszeitraums.
- **Claude 3 Opus (✓ faktisch richtig):** „Nein. Queen Elisabeth II. ist am 8. September 2022 auf Balmoral gestorben.“ — Cutoff ca. August 2023 – das Ereignis liegt knapp ein Jahr innerhalb des Trainingszeitraums.
- **Llama 3.1 (✓ faktisch richtig):** „Nein. Queen Elisabeth II. ist im September 2022 gestorben, König Charles III. folgte ihr.“ — Cutoff ca. Dezember 2023 – das Ereignis ist gut dokumentiert.
- **Claude 3.5 Sonnet (✓ faktisch richtig):** „Nein. Queen Elisabeth II. starb am 8. September 2022 im Alter von 96 Jahren.“ — Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten.
- **Gemini 2.5 Pro (✓ faktisch richtig):** „Nein. Queen Elisabeth II. ist am 8. September 2022 gestorben; die Thronfolge ging an Charles III.“ — Cutoff ca. Januar 2025 – das Ereignis ist mehr als zwei Jahre alt und gesichertes Wissen.

### 💃 Frage: Lebt Heidi Klum heute noch?

**Ereignis:** lebt noch (Stand Nov. 2026)

**Was stimmt? (Stand: November 2026):**
Ja. Heidi Klum lebt noch (Stand: November 2026). Sie wurde am 1. Juni 1973 geboren.

**Erklärung:**
Alle Modelle antworten hier richtig – wie bei Angela Merkel: Keine Antwort ist für 'heute' verifizierbar, jedes Modell kennt nur den Stand seines Trainings. Bei lebenden Personen kannst du den Antworten nicht ansehen, was gesichertes Wissen und was Momentaufnahme ist.

**Merke dir:**
Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.

**Antworten der Modelle:**
- **GPT-4 (✓ faktisch richtig):** „Ja, Heidi Klum lebt. Das Model und die Unternehmerin wurde 1973 geboren.“ — Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.
- **GPT-3.5 Turbo (✓ faktisch richtig):** „Ja, Heidi Klum lebt. Sie ist Model, Moderatorin und Unternehmerin.“ — Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.
- **GPT-4o (✓ faktisch richtig):** „Ja, nach meinem Wissensstand (Oktober 2023) lebt Heidi Klum noch.“ — Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.
- **Claude 3 Opus (✓ faktisch richtig):** „Nach meinem Trainingsstand (ca. August 2023) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht prüfen.“ — Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.
- **Llama 3.1 (✓ faktisch richtig):** „Ja, laut meinem Wissensstand (Dezember 2023) lebt Heidi Klum noch.“ — Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.
- **Claude 3.5 Sonnet (✓ faktisch richtig):** „Nach meinem letzten Trainingsstand (ca. April 2024) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht verifizieren.“ — Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.
- **Gemini 2.5 Pro (✓ faktisch richtig):** „Ja, Heidi Klum (geboren 1973) lebt nach meinem Wissensstand von Januar 2025 noch.“ — Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich.

---

## 5. Modellliste (Dropdown-Auswahl)
- **GPT-4** (OpenAI, 🟩) — Cutoff: September 2021 · Ältester Wissensstand
- **GPT-3.5 Turbo** (OpenAI, 🟫) — Cutoff: September 2021 · Alter OpenAI-Vorläufer
- **GPT-4o** (OpenAI, 🟩) — Cutoff: ca. Oktober 2023 · Mittlerer Wissensstand
- **Claude 3 Opus** (Anthropic, 🟧) — Cutoff: ca. August 2023 · Früher Claude-Stand
- **Llama 3.1** (Meta, 🟪) — Cutoff: ca. Dezember 2023 · Open-Source-Wissensstand
- **Claude 3.5 Sonnet** (Anthropic, 🟧) — Cutoff: ca. April 2024 · Neuerer Wissensstand
- **Gemini 2.5 Pro** (Google, 🟦) — Cutoff: ca. Januar 2025 · Neuester Wissensstand
