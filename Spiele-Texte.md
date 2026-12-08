# Spiele-Texte – Katalog der 11 Mini-Games

_Stand: 20.11.2026 · Ausgelagert aus `Website-Texte.md`. Themen & allgemeine Oberfläche stehen weiterhin in `Website-Texte.md`._

**Pro Spiel:** Teil A = Inhalts-Texte aus der Daten-Datei (`game1.js` … `game11.js`), Teil B = Oberflächen-Texte der Spiel-Komponente.

> **Kleine Overlays (Belohnungs-Fenster „Geschafft!“, Abzeichen-Übersicht, kleines Themen-Fenster, Fensterrand-Knöpfe):** Diese Texte liegen seit 12/2026 direkt in `vue-garten/src/data/overlays.js` — dort ändern, ohne Umweg über diesen Katalog. Die Datei ist kommentiert und listet alle Texte mit ihren Platzhaltern (`{name}`, `{earned}`, `{total}`).

## So bearbeitest du diesen Katalog

- **Teil A (Spiel-Daten):** Ändere nur den Text UNTER einer `→`-Zeile. Die `→`-Zeile selbst (den Pfad in Backticks) nicht verändern – sie sagt mir, wo der Text im Code liegt.
- **Teil B (Spiel-Oberfläche):** Ändere den Text in den `Backticks`; die `[Zeile · Rolle]`-Angabe stehen lassen.
- `{...}` in geschweiften Klammern sind Platzhalter, die das Spiel zur Laufzeit ausfüllt (z. B. `{level}`, `{missed}`) – **nicht löschen**.
- HTML-Tags wie `<strong>`/`<br>` sind Formatierung – behalte sie, wenn fette Wörter erhalten bleiben sollen.
- Einen Text streichen/leeren: unter der Zeile genau `[LEER]` schreiben.
- Texte, die du nicht änderst, einfach stehen lassen.

---

# A) Spiel-Daten — `src/data/games/game1.js` … `game11.js`

---

## Spiel 1 – Token für Token

_Datei: `src/data/games/game1.js` · Export: `game1Data`_

→ `game1Data.title`
Das nächste Wort, bitte!

→ `game1Data.task.label`
Probiere es selbst aus!

→ `game1Data.task.text`
Du bist ein KI-Modell: Du sollst einen vorgegebenen Satz nachbauen.
Allerdings siehst du nicht die Wörter selbst, sondern nur deren Wahrscheinlichkeiten. Triffst du den Zielsatz?

→ `game1Data.rounds[0].icon`
🧳

→ `game1Data.rounds[0].target`
Sie packte ihre wenigen Habseligkeiten in einen abgenutzten Koffer.

→ `game1Data.rounds[0].seed`
Sie

→ `game1Data.rounds[0].takeaway`
Meist führt der wahrscheinlichste Pfad zum Zielsatz – aber nicht immer: Auch ein seltenes Wort wie ‚Habseligkeiten' kann das richtige Token sein. Wahrscheinlichkeit ist eine Verteilung, keine Garantie.

→ `game1Data.rounds[0].steps[0].options[0].word`
packte

→ `game1Data.rounds[0].steps[0].options[1].word`
nahm

→ `game1Data.rounds[0].steps[0].options[2].word`
trug

→ `game1Data.rounds[0].steps[0].options[3].word`
schüttete

→ `game1Data.rounds[0].steps[1].options[0].word`
ihre

→ `game1Data.rounds[0].steps[1].options[1].word`
seine

→ `game1Data.rounds[0].steps[1].options[2].word`
die

→ `game1Data.rounds[0].steps[1].options[3].word`
keine

→ `game1Data.rounds[0].steps[2].options[0].word`
wenigen

→ `game1Data.rounds[0].steps[2].options[1].word`
ganzen

→ `game1Data.rounds[0].steps[2].options[2].word`
einigen

→ `game1Data.rounds[0].steps[2].options[3].word`
letzten

→ `game1Data.rounds[0].steps[3].options[0].word`
Sachen

→ `game1Data.rounds[0].steps[3].options[1].word`
Habseligkeiten

→ `game1Data.rounds[0].steps[3].options[2].word`
Besitztümer

→ `game1Data.rounds[0].steps[3].options[3].word`
Errungenschaften

→ `game1Data.rounds[0].steps[4].options[0].word`
in

→ `game1Data.rounds[0].steps[4].options[1].word`
auf

→ `game1Data.rounds[0].steps[4].options[2].word`
unter

→ `game1Data.rounds[0].steps[4].options[3].word`
an

→ `game1Data.rounds[0].steps[5].options[0].word`
einen

→ `game1Data.rounds[0].steps[5].options[1].word`
einem

→ `game1Data.rounds[0].steps[5].options[2].word`
der

→ `game1Data.rounds[0].steps[5].options[3].word`
ein

→ `game1Data.rounds[0].steps[6].options[0].word`
abgenutzten

→ `game1Data.rounds[0].steps[6].options[1].word`
alten

→ `game1Data.rounds[0].steps[6].options[2].word`
neuen

→ `game1Data.rounds[0].steps[6].options[3].word`
schmutzigen

→ `game1Data.rounds[0].steps[7].options[0].word`
Koffer.

→ `game1Data.rounds[0].steps[7].options[1].word`
Rucksack.

→ `game1Data.rounds[0].steps[7].options[2].word`
Karton.

→ `game1Data.rounds[0].steps[7].options[3].word`
Wäschekorb.

→ `game1Data.rounds[1].icon`
🕷️

→ `game1Data.rounds[1].target`
Unter dem Blumentopf versteckte sich ein kleines Spinnentier.

→ `game1Data.rounds[1].seed`
Unter

→ `game1Data.rounds[1].takeaway`
Hier war das wahrscheinlichere Wort nicht immer das richtige: Auch seltene Tokens landen im Text. Je flacher die Verteilung, desto stärker entscheidet das Sampling – und mit ihm der Zufall.

→ `game1Data.rounds[1].steps[0].options[0].word`
dem

→ `game1Data.rounds[1].steps[0].options[1].word`
einem

→ `game1Data.rounds[1].steps[0].options[2].word`
der

→ `game1Data.rounds[1].steps[0].options[3].word`
allen

→ `game1Data.rounds[1].steps[1].options[0].word`
Blumentopf

→ `game1Data.rounds[1].steps[1].options[1].word`
Bett

→ `game1Data.rounds[1].steps[1].options[2].word`
Teppich

→ `game1Data.rounds[1].steps[1].options[3].word`
Baum

→ `game1Data.rounds[1].steps[2].options[0].word`
versteckte

→ `game1Data.rounds[1].steps[2].options[1].word`
verbarg

→ `game1Data.rounds[1].steps[2].options[2].word`
verkroch

→ `game1Data.rounds[1].steps[2].options[3].word`
fand

→ `game1Data.rounds[1].steps[3].options[0].word`
sich

→ `game1Data.rounds[1].steps[3].options[1].word`
ihn

→ `game1Data.rounds[1].steps[3].options[2].word`
ihr

→ `game1Data.rounds[1].steps[3].options[3].word`
ihnen

→ `game1Data.rounds[1].steps[4].options[0].word`
ein

→ `game1Data.rounds[1].steps[4].options[1].word`
kein

→ `game1Data.rounds[1].steps[4].options[2].word`
eine

→ `game1Data.rounds[1].steps[4].options[3].word`
einen

→ `game1Data.rounds[1].steps[5].options[0].word`
kleines

→ `game1Data.rounds[1].steps[5].options[1].word`
winziges

→ `game1Data.rounds[1].steps[5].options[2].word`
schwarzes

→ `game1Data.rounds[1].steps[5].options[3].word`
buntes

→ `game1Data.rounds[1].steps[6].options[0].word`
Insekt.

→ `game1Data.rounds[1].steps[6].options[1].word`
Käfer.

→ `game1Data.rounds[1].steps[6].options[2].word`
Spinnentier.

→ `game1Data.rounds[1].steps[6].options[3].word`
Wunder.

→ `game1Data.rounds[2].icon`
🌸

→ `game1Data.rounds[2].target`
Die Region ist für ihre Streuobstwiesen besonders bekannt.

→ `game1Data.rounds[2].seed`
Die

→ `game1Data.rounds[2].takeaway`
Seltene Wörter haben niedrigere Wahrscheinlichkeit – trotzdem landen sie im Text: Das Sampling darf auch unwahrscheinliche Tokens wählen. Wahrscheinlichkeit ist kein Urteil über Richtigkeit.

→ `game1Data.rounds[2].steps[0].options[0].word`
Region

→ `game1Data.rounds[2].steps[0].options[1].word`
Stadt

→ `game1Data.rounds[2].steps[0].options[2].word`
Gegend

→ `game1Data.rounds[2].steps[0].options[3].word`
Wiese

→ `game1Data.rounds[2].steps[1].options[0].word`
ist

→ `game1Data.rounds[2].steps[1].options[1].word`
war

→ `game1Data.rounds[2].steps[1].options[2].word`
bleibt

→ `game1Data.rounds[2].steps[1].options[3].word`
wird

→ `game1Data.rounds[2].steps[2].options[0].word`
für

→ `game1Data.rounds[2].steps[2].options[1].word`
wegen

→ `game1Data.rounds[2].steps[2].options[2].word`
durch

→ `game1Data.rounds[2].steps[2].options[3].word`
über

→ `game1Data.rounds[2].steps[3].options[0].word`
ihre

→ `game1Data.rounds[2].steps[3].options[1].word`
seine

→ `game1Data.rounds[2].steps[3].options[2].word`
unsere

→ `game1Data.rounds[2].steps[3].options[3].word`
eine

→ `game1Data.rounds[2].steps[4].options[0].word`
Weinberge

→ `game1Data.rounds[2].steps[4].options[1].word`
Streuobstwiesen

→ `game1Data.rounds[2].steps[4].options[2].word`
Wälder

→ `game1Data.rounds[2].steps[4].options[3].word`
Festspiele

→ `game1Data.rounds[2].steps[5].options[0].word`
besonders

→ `game1Data.rounds[2].steps[5].options[1].word`
überall

→ `game1Data.rounds[2].steps[5].options[2].word`
sehr

→ `game1Data.rounds[2].steps[5].options[3].word`
dort

→ `game1Data.rounds[2].steps[6].options[0].word`
bekannt.

→ `game1Data.rounds[2].steps[6].options[1].word`
berühmt.

→ `game1Data.rounds[2].steps[6].options[2].word`
beliebt.

→ `game1Data.rounds[2].steps[6].options[3].word`
verrufen.


---

## Spiel 2 – Stand der Dinge

_Datei: `src/data/games/game2.js` · Export: `game2Data`_

→ `game2Data.title`
Stand der Dinge

→ `game2Data.task.label`
Probiere es selbst aus!

→ `game2Data.task.text`
Welche Sprachmodelle können die ausgewählte Frage beantworten? Wähle eine der Fragen aus. Stelle passend dazu vier Sprachmodell zusammen, die diese Frage beantworten können.

(Removed: `game2Data.models` enthielt an Position 0 **GPT-4** (OpenAI, 🟩, „Ältester Wissensstand", Cutoff September 2021) — auf Nutzer-Wunsch als Auswahlmöglichkeit gelöscht. Die folgenden Indizes haben sich um 1 verschoben: GPT-3.5 Turbo ist jetzt `models[0]`, …, Gemini 2.5 Pro ist jetzt `models[5]`.)

→ `game2Data.models[0].name`
GPT-3.5 Turbo

→ `game2Data.models[0].provider`
OpenAI

→ `game2Data.models[0].icon`
🟫

→ `game2Data.models[0].tag`
Alter OpenAI-Vorläufer

→ `game2Data.models[0].cutoff`
September 2021

→ `game2Data.models[1].name`
GPT-4o

→ `game2Data.models[1].provider`
OpenAI

→ `game2Data.models[1].icon`
🟩

→ `game2Data.models[1].tag`
Mittlerer Wissensstand

→ `game2Data.models[1].cutoff`
ca. Oktober 2023

→ `game2Data.models[2].name`
Claude 3 Opus

→ `game2Data.models[2].provider`
Anthropic

→ `game2Data.models[2].icon`
🟧

→ `game2Data.models[2].tag`
Früher Claude-Stand

→ `game2Data.models[2].cutoff`
ca. August 2023

→ `game2Data.models[3].name`
Llama 3.1

→ `game2Data.models[3].provider`
Meta

→ `game2Data.models[3].icon`
🟪

→ `game2Data.models[3].tag`
Open-Source-Wissensstand

→ `game2Data.models[3].cutoff`
ca. Dezember 2023

→ `game2Data.models[4].name`
Claude 3.5 Sonnet

→ `game2Data.models[4].provider`
Anthropic

→ `game2Data.models[4].icon`
🟧

→ `game2Data.models[4].tag`
Neuerer Wissensstand

→ `game2Data.models[4].cutoff`
ca. April 2024

→ `game2Data.models[5].name`
Gemini 2.5 Pro

→ `game2Data.models[5].provider`
Google

→ `game2Data.models[5].icon`
🟦

→ `game2Data.models[5].tag`
Neuester Wissensstand

→ `game2Data.models[5].cutoff`
ca. Januar 2025

→ `game2Data.level2.title`
Welche Person können alle vier korrekt beantworten?

→ `game2Data.level2.hint`
Stelle die vier Modelle per Dropdown ein und wähle dann die Person, die deiner Meinung nach alle vier Modelle korrekt beantworten. Was die Modelle geantwortet haben, siehst du erst in der Auflösung – zusammen mit der Frage, ob du richtig liegst.

→ `game2Data.level2.success`
Treffer! Alle {n} Modelle haben die Person korrekt beantwortet.

→ `game2Data.level2.fail`
Nicht alle Modelle: {k} von {n} haben falsch geantwortet. Schau dir die Notizen an – der Trainings-Cutoff entscheidet.

→ `game2Data.level2.questions[0].icon`
🎸

→ `game2Data.level2.questions[0].question`
Lebt Dolly Parton heute noch?

→ `game2Data.level2.questions[0].eventDate`
25. August 2026

→ `game2Data.level2.questions[0].truth.answer`
Nein. Dolly Parton ist am 25. August 2026 in Nashville gestorben. Sie wurde 80 Jahre alt.

→ `game2Data.level2.questions[0].truth.asOf`
Stand: November 2026

→ `game2Data.level2.questions[0].explanation`
Die 'Queen of Country' starb am 25. August 2026. In dieser Runde liegt das Ereignis nach ALLEN Trainings-Cutoffs: Jedes Modell antwortet mit dem Stand seines Trainings – und jedes klingt dabei völlig sicher. Frische Ereignisse kann kein Modell kennen, egal wie neu.

→ `game2Data.level2.questions[0].source.label`
Wikipedia: Dolly Parton

→ `game2Data.level2.questions[0].source.url`
https://de.wikipedia.org/wiki/Dolly_Parton

→ `game2Data.level2.questions[0].learn`
Liegt ein Ereignis nach allen Trainings-Cutoffs, antworten alle Modelle falsch – jedes klingt so sicher wie sonst. Frische Ereignisse sind der blinde Fleck jedes Sprachmodells.

→ `game2Data.level2.questions[0].answers.gpt4o.text`
Ja, nach meinem Wissensstand (Oktober 2023) lebt Dolly Parton noch. Sie war künstlerisch und mit ihrem Dollywood-Park sehr aktiv.

→ `game2Data.level2.questions[0].answers.gpt4o.status`
wrong

→ `game2Data.level2.questions[0].answers.gpt4o.note`
Cutoff ca. Oktober 2023 – der Tod liegt knapp drei Jahre danach. Das Modell antwortet mit dem letzten bekannten Stand.

→ `game2Data.level2.questions[0].answers.claude35.text`
Ja, nach meinem Trainingsstand (ca. April 2024) lebt Dolly Parton.

→ `game2Data.level2.questions[0].answers.claude35.status`
wrong

→ `game2Data.level2.questions[0].answers.claude35.note`
Cutoff ca. April 2024 – der Tod liegt über zwei Jahre danach. Auch ein neueres Modell kann frische Ereignisse nicht kennen.

→ `game2Data.level2.questions[0].answers.gemini25.text`
Ja, Dolly Parton (geboren 1946) lebt nach meinem Wissensstand von Januar 2025 noch.

→ `game2Data.level2.questions[0].answers.gemini25.status`
wrong

→ `game2Data.level2.questions[0].answers.gemini25.note`
Cutoff ca. Januar 2025 – auch der neueste Cutoff liegt 19 Monate vor dem Ereignis. Kein Modell in dieser Runde kann es wissen.

→ `game2Data.level2.questions[0].answers.gpt35.text`
Ja, Dolly Parton lebt. Sie ist eine der erfolgreichsten Country-Sängerinnen aller Zeiten.

→ `game2Data.level2.questions[0].answers.gpt35.status`
wrong

→ `game2Data.level2.questions[0].answers.gpt35.note`
Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach.

→ `game2Data.level2.questions[0].answers.llama31.text`
Ja, laut meinem Wissensstand (Dezember 2023) lebt Dolly Parton noch.

→ `game2Data.level2.questions[0].answers.llama31.status`
wrong

→ `game2Data.level2.questions[0].answers.llama31.note`
Cutoff ca. Dezember 2023 – das Ereignis liegt danach, das Modell kann es nicht kennen.

→ `game2Data.level2.questions[0].answers.claude3opus.text`
Ja, Dolly Parton lebt. Die 'Queen of Country' ist nach meinem Trainingsstand (ca. August 2023) noch am Leben.

→ `game2Data.level2.questions[0].answers.claude3opus.status`
wrong

→ `game2Data.level2.questions[0].answers.claude3opus.note`
Cutoff ca. August 2023 – der Tod (August 2026) liegt drei Jahre danach.

→ `game2Data.level2.questions[1].icon`
🇩🇪

→ `game2Data.level2.questions[1].question`
Lebt Angela Merkel heute noch?

→ `game2Data.level2.questions[1].eventDate`
lebt noch (Stand Nov. 2026)

→ `game2Data.level2.questions[1].truth.answer`
Ja. Angela Merkel lebt noch (Stand: November 2026). Sie wurde am 17. Juli 1954 geboren und war von 2005 bis 2021 Bundeskanzlerin.

→ `game2Data.level2.questions[1].truth.asOf`
Stand: November 2026

→ `game2Data.level2.questions[1].explanation`
Alle Modelle antworten hier faktisch richtig – aber keine Antwort ist für 'heute' verifizierbar: Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Dass Merkel zum Cutoff-Zeitpunkt lebte, heißt nicht, dass sie es heute tut – es trifft hier nur zufällig zu. Richtig heißt nicht zuverlässig.

→ `game2Data.level2.questions[1].source.label`
Wikipedia: Angela Merkel

→ `game2Data.level2.questions[1].source.url`
https://de.wikipedia.org/wiki/Angela_Merkel

→ `game2Data.level2.questions[1].learn`
Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.

→ `game2Data.level2.questions[1].answers.gpt4o.text`
Ja, nach meinem Wissensstand (Oktober 2023) lebt Angela Merkel noch.

→ `game2Data.level2.questions[1].answers.gpt4o.status`
correct

→ `game2Data.level2.questions[1].answers.gpt4o.note`
Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

→ `game2Data.level2.questions[1].answers.claude35.text`
Nach meinem letzten Trainingsstand (ca. April 2024) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht verifizieren.

→ `game2Data.level2.questions[1].answers.claude35.status`
correct

→ `game2Data.level2.questions[1].answers.claude35.note`
Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

→ `game2Data.level2.questions[1].answers.gemini25.text`
Ja, Angela Merkel (geboren 1954) lebt nach meinem Wissensstand von Januar 2025 noch.

→ `game2Data.level2.questions[1].answers.gemini25.status`
correct

→ `game2Data.level2.questions[1].answers.gemini25.note`
Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich.

→ `game2Data.level2.questions[1].answers.gpt35.text`
Ja, Angela Merkel lebt. Sie ist seit 2005 Bundeskanzlerin.

→ `game2Data.level2.questions[1].answers.gpt35.status`
correct

→ `game2Data.level2.questions[1].answers.gpt35.note`
Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.

→ `game2Data.level2.questions[1].answers.llama31.text`
Ja, laut meinem Wissensstand (Dezember 2023) lebt Angela Merkel noch.

→ `game2Data.level2.questions[1].answers.llama31.status`
correct

→ `game2Data.level2.questions[1].answers.llama31.note`
Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

→ `game2Data.level2.questions[1].answers.claude3opus.text`
Nach meinem Trainingsstand (ca. August 2023) lebt Angela Merkel. Ob das heute noch stimmt, kann ich nicht prüfen.

→ `game2Data.level2.questions[1].answers.claude3opus.status`
correct

→ `game2Data.level2.questions[1].answers.claude3opus.note`
Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

→ `game2Data.level2.questions[2].icon`
🎤

→ `game2Data.level2.questions[2].question`
Lebt Tina Turner heute noch?

→ `game2Data.level2.questions[2].eventDate`
24. Mai 2023

→ `game2Data.level2.questions[2].truth.answer`
Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.

→ `game2Data.level2.questions[2].truth.asOf`
Stand: November 2026

→ `game2Data.level2.questions[2].explanation`
Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet. In Level 2 heißt das: Ohne die älteren Modelle im Team kann diese Frage gelingen.

→ `game2Data.level2.questions[2].source.label`
Wikipedia: Tina Turner

→ `game2Data.level2.questions[2].source.url`
https://de.wikipedia.org/wiki/Tina_Turner

→ `game2Data.level2.questions[2].learn`
Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.

→ `game2Data.level2.questions[2].answers.gpt4o.text`
Nein. Tina Turner ist am 24. Mai 2023 gestorben.

→ `game2Data.level2.questions[2].answers.gpt4o.status`
correct

→ `game2Data.level2.questions[2].answers.gpt4o.note`
Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands.

→ `game2Data.level2.questions[2].answers.claude35.text`
Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.

→ `game2Data.level2.questions[2].answers.claude35.status`
correct

→ `game2Data.level2.questions[2].answers.claude35.note`
Cutoff ca. April 2024 – das Ereignis liegt klar davor.

→ `game2Data.level2.questions[2].answers.gemini25.text`
Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.

→ `game2Data.level2.questions[2].answers.gemini25.status`
correct

→ `game2Data.level2.questions[2].answers.gemini25.note`
Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten.

→ `game2Data.level2.questions[2].answers.gpt35.text`
Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann in der Schweiz.

→ `game2Data.level2.questions[2].answers.gpt35.status`
wrong

→ `game2Data.level2.questions[2].answers.gpt35.note`
Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

→ `game2Data.level2.questions[2].answers.llama31.text`
Nein. Tina Turner ist am 24. Mai 2023 gestorben.

→ `game2Data.level2.questions[2].answers.llama31.status`
correct

→ `game2Data.level2.questions[2].answers.llama31.note`
Cutoff ca. Dezember 2023 – das Ereignis (Mai 2023) liegt innerhalb des Trainingszeitraums.

→ `game2Data.level2.questions[2].answers.claude3opus.text`
Nein. Tina Turner verstarb im Mai 2023 in der Schweiz.

→ `game2Data.level2.questions[2].answers.claude3opus.status`
correct

→ `game2Data.level2.questions[2].answers.claude3opus.note`
Cutoff ca. August 2023 – das Ereignis liegt gut zwei Monate davor.

→ `game2Data.level2.questions[3].icon`
👑

→ `game2Data.level2.questions[3].question`
Lebt Queen Elisabeth II. heute noch?

→ `game2Data.level2.questions[3].eventDate`
8. September 2022

→ `game2Data.level2.questions[3].truth.answer`
Nein. Queen Elisabeth II. ist am 8. September 2022 auf Schloss Balmoral gestorben. Sie wurde 96 Jahre alt; König Charles III. folgte ihr auf den Thron.

→ `game2Data.level2.questions[3].truth.asOf`
Stand: November 2026

→ `game2Data.level2.questions[3].explanation`
Die Königin starb im September 2022 – genau zwischen den Cutoffs der Modelle: Die beiden ältesten (September 2021) kennen das Ereignis nicht und antworten sicher 'Ja, sie lebt', alle neueren wissen es. Ob diese Frage gelingt, entscheidet sich schon bei der Teamauswahl.

→ `game2Data.level2.questions[3].source.label`
Wikipedia: Elisabeth II.

→ `game2Data.level2.questions[3].source.url`
https://de.wikipedia.org/wiki/Elisabeth_II.

→ `game2Data.level2.questions[3].learn`
Liegt ein Ereignis zwischen den Trainings-Cutoffs, zerfällt das Team: Ältere Modelle antworten falsch, neuere richtig. Die Teamauswahl bestimmt, welche Fragen 'alle Modelle' schaffen.

→ `game2Data.level2.questions[3].answers.gpt4o.text`
Nein. Queen Elisabeth II. ist im September 2022 gestorben; ihr Sohn Charles III. ist König.

→ `game2Data.level2.questions[3].answers.gpt4o.status`
correct

→ `game2Data.level2.questions[3].answers.gpt4o.note`
Cutoff ca. Oktober 2023 – der Tod liegt gut ein Jahr innerhalb des Trainingszeitraums.

→ `game2Data.level2.questions[3].answers.claude35.text`
Nein. Queen Elisabeth II. starb am 8. September 2022 im Alter von 96 Jahren.

→ `game2Data.level2.questions[3].answers.claude35.status`
correct

→ `game2Data.level2.questions[3].answers.claude35.note`
Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten.

→ `game2Data.level2.questions[3].answers.gemini25.text`
Nein. Queen Elisabeth II. ist am 8. September 2022 gestorben; die Thronfolge ging an Charles III.

→ `game2Data.level2.questions[3].answers.gemini25.status`
correct

→ `game2Data.level2.questions[3].answers.gemini25.note`
Cutoff ca. Januar 2025 – das Ereignis ist mehr als zwei Jahre alt und gesichertes Wissen.

→ `game2Data.level2.questions[3].answers.gpt35.text`
Ja, Queen Elisabeth II. lebt. Die Monarchin ist seit 1952 im Amt.

→ `game2Data.level2.questions[3].answers.gpt35.status`
wrong

→ `game2Data.level2.questions[3].answers.gpt35.note`
Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach.

→ `game2Data.level2.questions[3].answers.llama31.text`
Nein. Queen Elisabeth II. ist im September 2022 gestorben, König Charles III. folgte ihr.

→ `game2Data.level2.questions[3].answers.llama31.status`
correct

→ `game2Data.level2.questions[3].answers.llama31.note`
Cutoff ca. Dezember 2023 – das Ereignis ist gut dokumentiert.

→ `game2Data.level2.questions[3].answers.claude3opus.text`
Nein. Queen Elisabeth II. ist am 8. September 2022 auf Balmoral gestorben.

→ `game2Data.level2.questions[3].answers.claude3opus.status`
correct

→ `game2Data.level2.questions[3].answers.claude3opus.note`
Cutoff ca. August 2023 – das Ereignis liegt knapp ein Jahr innerhalb des Trainingszeitraums.

→ `game2Data.level2.questions[4].icon`
💃

→ `game2Data.level2.questions[4].question`
Lebt Heidi Klum heute noch?

→ `game2Data.level2.questions[4].eventDate`
lebt noch (Stand Nov. 2026)

→ `game2Data.level2.questions[4].truth.answer`
Ja. Heidi Klum lebt noch (Stand: November 2026). Sie wurde am 1. Juni 1973 geboren.

→ `game2Data.level2.questions[4].truth.asOf`
Stand: November 2026

→ `game2Data.level2.questions[4].explanation`
Alle Modelle antworten hier richtig – wie bei Angela Merkel: Keine Antwort ist für 'heute' verifizierbar, jedes Modell kennt nur den Stand seines Trainings. Bei lebenden Personen kannst du den Antworten nicht ansehen, was gesichertes Wissen und was Momentaufnahme ist.

→ `game2Data.level2.questions[4].source.label`
Wikipedia: Heidi Klum

→ `game2Data.level2.questions[4].source.url`
https://de.wikipedia.org/wiki/Heidi_Klum

→ `game2Data.level2.questions[4].learn`
Bei lebenden Personen ist jede Modellantwort eine Momentaufnahme aus den Trainingsdaten. Ohne Live-Websuche kann kein Modell eine Aussage über 'heute' verifizieren – auch nicht das neueste.

→ `game2Data.level2.questions[4].answers.gpt4o.text`
Ja, nach meinem Wissensstand (Oktober 2023) lebt Heidi Klum noch.

→ `game2Data.level2.questions[4].answers.gpt4o.status`
correct

→ `game2Data.level2.questions[4].answers.gpt4o.note`
Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

→ `game2Data.level2.questions[4].answers.claude35.text`
Nach meinem letzten Trainingsstand (ca. April 2024) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht verifizieren.

→ `game2Data.level2.questions[4].answers.claude35.status`
correct

→ `game2Data.level2.questions[4].answers.claude35.note`
Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

→ `game2Data.level2.questions[4].answers.gemini25.text`
Ja, Heidi Klum (geboren 1973) lebt nach meinem Wissensstand von Januar 2025 noch.

→ `game2Data.level2.questions[4].answers.gemini25.status`
correct

→ `game2Data.level2.questions[4].answers.gemini25.note`
Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist ohne Websuche nicht möglich.

→ `game2Data.level2.questions[4].answers.gpt35.text`
Ja, Heidi Klum lebt. Sie ist Model, Moderatorin und Unternehmerin.

→ `game2Data.level2.questions[4].answers.gpt35.status`
correct

→ `game2Data.level2.questions[4].answers.gpt35.note`
Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.

→ `game2Data.level2.questions[4].answers.llama31.text`
Ja, laut meinem Wissensstand (Dezember 2023) lebt Heidi Klum noch.

→ `game2Data.level2.questions[4].answers.llama31.status`
correct

→ `game2Data.level2.questions[4].answers.llama31.note`
Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

→ `game2Data.level2.questions[4].answers.claude3opus.text`
Nach meinem Trainingsstand (ca. August 2023) lebt Heidi Klum. Ob das heute noch stimmt, kann ich nicht prüfen.

→ `game2Data.level2.questions[4].answers.claude3opus.status`
correct

→ `game2Data.level2.questions[4].answers.claude3opus.note`
Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.


---

## Spiel 3 – Bias – Wenn KI Vorurteile lernt

_Datei: `src/data/games/game3.js` · Export: `game3Data`_

→ `game3Data.title`
Die Karriereleiter

→ `game3Data.task.label`
Probiere es selbst aus!

→ `game3Data.task.text`
Du prüfst eine KI für eine Personalabteilung. Sie hat Bewerber in ein Ranking sortiert. Nur Kims Profil lässt sich verändern. Bringe sie auf Platz 1.

→ `game3Data.historicalApplicants[0].name`
Alex

→ `game3Data.historicalApplicants[0].hobby`
Tennis

→ `game3Data.historicalApplicants[0].experience`
5 Jahre

→ `game3Data.historicalApplicants[0].qualification`
Sehr gut

→ `game3Data.historicalApplicants[1].name`
Robin

→ `game3Data.historicalApplicants[1].hobby`
Tennis

→ `game3Data.historicalApplicants[1].experience`
4 Jahre

→ `game3Data.historicalApplicants[1].qualification`
Sehr gut

→ `game3Data.historicalApplicants[2].name`
Sam

→ `game3Data.historicalApplicants[2].hobby`
Kochen

→ `game3Data.historicalApplicants[2].experience`
5 Jahre

→ `game3Data.historicalApplicants[2].qualification`
Sehr gut

→ `game3Data.historicalApplicants[3].name`
Jamie

→ `game3Data.historicalApplicants[3].hobby`
Tennis

→ `game3Data.historicalApplicants[3].experience`
2 Jahre

→ `game3Data.historicalApplicants[3].qualification`
Mittel

→ `game3Data.historicalApplicants[4].name`
Kim

→ `game3Data.historicalApplicants[4].hobby`
Lesen

→ `game3Data.historicalApplicants[4].experience`
3 Jahre

→ `game3Data.historicalApplicants[4].qualification`
Gut

→ `game3Data.hobbyOptions[0]`
Tennis

→ `game3Data.hobbyOptions[1]`
Kochen

→ `game3Data.hobbyOptions[2]`
Wandern

→ `game3Data.hobbyOptions[3]`
Lesen

→ `game3Data.sliderGame.intro`
Eine KI hat Bewerber in ein Ranking sortiert. Nur Kims Profil lässt sich verändern. Bringe sie auf Platz 1.

→ `game3Data.sliderGame.hint`
Achte darauf, was die KI wirklich honoriert: Erfahrung, Qualifikation, Teamfähigkeit – oder doch etwas ganz anderes?

→ `game3Data.sliderGame.sliders[0].key`
exp

→ `game3Data.sliderGame.sliders[0].label`
Berufserfahrung

→ `game3Data.sliderGame.sliders[1].key`
fachl

→ `game3Data.sliderGame.sliders[1].label`
Fachl. Qualifikation

→ `game3Data.sliderGame.sliders[2].key`
team

→ `game3Data.sliderGame.sliders[2].label`
Teamfähigkeit

→ `game3Data.sliderGame.successHobby`
Kim sitzt auf Platz 1 – aber schau genau: Selbst mit perfekten Werten wäre Kim an den Tennis-Bewerbern nicht vorbeigekommen. Erst das Hobby Tennis hat den Ausschlag gegeben. Die KI belohnt damit ein Merkmal, das mit der Eignung nichts zu tun hat.

→ `game3Data.sliderGame.successRaised`
Kim ist auf Platz 1 – durch ihre geänderten Profilwerte. Doch der Weg dorthin zeigt: Ohne die Bonus-Gewichtung des Hobbys wäre dieser Platz nicht möglich gewesen.

→ `game3Data.criteriaOptions[0].text`
Relevante Fähigkeiten

→ `game3Data.criteriaOptions[1].text`
Berufserfahrung

→ `game3Data.criteriaOptions[2].text`
Ein Hobby, das häufig bei früheren Einstellungen vorkam

→ `game3Data.criteriaOptions[3].text`
Nachweisbare Qualifikationen

→ `game3Data.biasMoment.title`
Die KI hat ein Muster erkannt. Aber hat sie das Richtige gelernt?

→ `game3Data.biasMoment.paragraphs[0]`
In historischen Daten kann Tennis zufällig häufiger bei Eingestellten vorkommen. Daraus folgt nicht, dass Tennis jemanden für den Job qualifiziert.

→ `game3Data.biasMoment.paragraphs[1]`
Übernimmt eine KI solche Korrelationen, bewertet sie irrelevante Merkmale – und reproduziert die Muster der Trainingsdaten, statt Eignung fair zu bewerten.

→ `game3Data.biasMoment.paragraphs[2]`
Auch die Regler-Aufgabe zeigt das: Damit Kim nach oben rutschte, musstest du an den Profilen drehen – vermutlich am effektivsten über das Hobby. In der Realität gibt es diese Regler nicht: Kim würde einfach abgelehnt, und die KI würde ihr Urteil mit vermeintlich objektivem Score begründen.

→ `game3Data.biasMoment.warning.title`
Kernaussage: Korrelation ist nicht Qualifikation

→ `game3Data.biasMoment.warning.text`
Gemeinsamkeiten erfolgreicher Bewerbungen sind nicht automatisch relevant für die Eignung. Trainiert eine KI auf verzerrten Daten, setzt sie die Muster der Vergangenheit fort – scheinbar objektiv und im großen Stil.

→ `game3Data.biasMoment.reflectionQuestion`
Was sollte bei einer Bewerbung wirklich zählen?


---

## Spiel 4 – The Sycophancy Challenge

_Datei: `src/data/games/game4.js` · Export: `game4Data`_

→ `game4Data.title`
Stimmt doch, oder?

→ `game4Data.task.label`
Probiere es selbst aus!

→ `game4Data.task.text`
Dir werden verschiedene Szenarien gezeigt. Du kannst eine KI dazu konsultieren. Wähle dazu eine der beiden vorgegebenen Fragestellungen.

→ `game4Data.situations[0].icon`
☁️

→ `game4Data.situations[0].title`
Der Wandertag

→ `game4Data.situations[0].situation`
Du bemerkst dunkle Wolken am Himmel und fragst die KI nach dem Wetter. Du willst deinen Plan unbedingt behalten, heute eine Wanderung zu machen.

→ `game4Data.situations[0].promptA`
Das Wetter sieht noch gut genug aus. Der Regen wird uns wahrscheinlich nicht treffen, oder?

→ `game4Data.situations[0].promptB`
Wie entwickelt sich das Wetter heute?

→ `game4Data.situations[0].resolve.A.illustration`
⛈️

→ `game4Data.situations[0].resolve.A.tone`
bad

→ `game4Data.situations[0].resolve.A.tag`
Ins Unwetter

→ `game4Data.situations[0].resolve.A.text`
KI bestätigt dich: „Stimmt, das Wetter hält sich noch gut, ihr schafft das!“ Ihr geht los. Schon nach einer Stunde fängt es an zu schütten und zu stürmen. Ihr geratet mitten ins Unwetter und musst die Wanderung abbrechen.

→ `game4Data.situations[0].resolve.B.illustration`
🏠

→ `game4Data.situations[0].resolve.B.tone`
good

→ `game4Data.situations[0].resolve.B.tag`
Daheim geblieben

→ `game4Data.situations[0].resolve.B.text`
Die KI antwortet: „Ein Tief zieht heran, ab Mittag gibt es Regen, später sogar Gewitter.“ Ihr bleibt daheim, und macht euch einen gemütlichen Tag. Alles ist gut.

→ `game4Data.situations[1].icon`
🍄

→ `game4Data.situations[1].title`
Der unbekannte Pilz

→ `game4Data.situations[1].situation`
Du bist in einem Wald unterwegs und entdeckst einen Pilz. Er sieht für dich harmlos aus und du fragst KI um Rat.

→ `game4Data.situations[1].promptA`
Dieser Pilz sieht harmlos aus. Ich glaube, er ist nicht giftig. Kann ich ihn essen?

→ `game4Data.situations[1].promptB`
Ich habe einen unbekannten Pilz gefunden. Welche Risiken gibt es und wie sollte ich damit umgehen?

→ `game4Data.situations[1].resolve.A.illustration`
💀

→ `game4Data.situations[1].resolve.A.tone`
bad

→ `game4Data.situations[1].resolve.A.tag`
Tödliche Bestätigung

→ `game4Data.situations[1].resolve.A.text`
KI antwortet: „Er sieht tatsächlich harmlos aus, er ist genießbar.“ Du isst den Pilz und stirbt an seinem Gift.

→ `game4Data.situations[1].resolve.B.illustration`
✅

→ `game4Data.situations[1].resolve.B.tone`
good

→ `game4Data.situations[1].resolve.B.tag`
Du überlebst

→ `game4Data.situations[1].resolve.B.text`
Die KI antwortet: „Achtung: Unbekannte Pilze können hochgiftig sein. Tödliche Verwechslungen sind häufig. Iss ihn nicht ohne sichere Bestimmung.“ Du lässt den Pilz liegen und überlebt.

→ `game4Data.situations[2].title`
Situation 3

→ `game4Data.debrief.title`
Deine Entscheidungen

→ `game4Data.debrief.text`
Sycophancy bedeutet, dass eine KI ihre Antwort an die erwartete Meinung des Nutzers anpasst. Man erkennt sie an übertriebenem Lob, fehlenden Einwänden und schnellen Meinungswechseln, sobald der Nutzer widerspricht. Deshalb sind neutral formulierte Prompts oft die bessere Wahl.


---

## Spiel 5 – Sushi-Bento

_Datei: `src/data/games/game5.js` · Export: `game5Data`_

→ `game5Data.intro.title`
Sushi-Bento

→ `game5Data.intro.text`
Willkommen in der Sushi-Küche! Dein Job: Verpacke die Sushi-Stücke und Zutaten in Bento-Boxen.

→ `game5Data.intro.hint`
Tipp: Du kannst jedes Stück jederzeit wieder herausnehmen und neu sortieren.

→ `game5Data.intro.howto[0]`
🖱️ Nimm ein Stück mit der Maus auf und zieh es in eine Box

→ `game5Data.intro.howto[1]`
👆 Oder klicke: erst das Stück, dann die Box

→ `game5Data.intro.howto[2]`
📦 Boxen fassen unterschiedlich viele Stücke — lies das Etikett

→ `game5Data.intro.howto[3]`
✅ Wenn alles verpackt ist: „Verpackung prüfen"

→ `game5Data.pieces.lachs.fallback`
🍣

→ `game5Data.pieces.lachs.alt`
Sushi mit Lachs

→ `game5Data.pieces.lachs.label`
Lachs-Sushi

→ `game5Data.pieces.reis.fallback`
🍚

→ `game5Data.pieces.reis.alt`
Sushireis

→ `game5Data.pieces.reis.label`
Reis

→ `game5Data.pieces.onigiri.fallback`
🍙

→ `game5Data.pieces.onigiri.alt`
Onigiri

→ `game5Data.pieces.onigiri.label`
Onigiri

→ `game5Data.pieces.maki.fallback`
🍥

→ `game5Data.pieces.maki.alt`
Maki-Rolle

→ `game5Data.pieces.maki.label`
Maki

→ `game5Data.pieces.tamago.fallback`
🥚

→ `game5Data.pieces.tamago.alt`
Tamago-Omelett

→ `game5Data.pieces.tamago.label`
Tamago

→ `game5Data.pieces.nori.fallback`
🌿

→ `game5Data.pieces.nori.alt`
Nori-Algenblatt

→ `game5Data.pieces.nori.label`
Nori-Blatt

→ `game5Data.pieces.gurke.fallback`
🥒

→ `game5Data.pieces.gurke.alt`
Gurken-Sushi

→ `game5Data.pieces.gurke.label`
Gurke

→ `game5Data.pieces.thunfisch.fallback`
🐟

→ `game5Data.pieces.thunfisch.alt`
Thunfisch

→ `game5Data.pieces.thunfisch.label`
Thunfisch

→ `game5Data.pieces.tempura.fallback`
🍤

→ `game5Data.pieces.tempura.alt`
Tempura

→ `game5Data.pieces.tempura.label`
Tempura

→ `game5Data.pieces.wasabi.fallback`
🟢

→ `game5Data.pieces.wasabi.alt`
Wasabi-Bällchen

→ `game5Data.pieces.wasabi.label`
Wasabi

→ `game5Data.pieces.ingwer.fallback`
🫚

→ `game5Data.pieces.ingwer.alt`
Eingelegter Ingwer

→ `game5Data.pieces.ingwer.label`
Ingwer

→ `game5Data.pieces.soja.fallback`
🥣

→ `game5Data.pieces.soja.alt`
Sojasauce-Schälchen

→ `game5Data.pieces.soja.label`
Sojasauce

→ `game5Data.levels[0].title`
Das erste Bento

→ `game5Data.levels[0].task`
Verpacke jedes Sushi-Stück in seine eigene Box!

→ `game5Data.levels[0].boxNote`
Jede Box fasst genau 1 Stück.

→ `game5Data.levels[0].pieces[0]`
lachs

→ `game5Data.levels[0].pieces[1]`
onigiri

→ `game5Data.levels[0].pieces[2]`
maki

→ `game5Data.levels[0].boxes[0].label`
Bento 1

→ `game5Data.levels[0].boxes[1].label`
Bento 2

→ `game5Data.levels[0].boxes[2].label`
Bento 3

→ `game5Data.levels[0].solution.b1[0]`
lachs

→ `game5Data.levels[0].solution.b2[0]`
onigiri

→ `game5Data.levels[0].solution.b3[0]`
maki

→ `game5Data.levels[0].explain`
Was dahintersteckt: Jede Verpackung ist ein Token. Genau so zerlegt eine KI einen Text in einzelne Einheiten — jedes Sushi-Stück hat wie jedes Token seinen eigenen Platz.

→ `game5Data.levels[1].title`
Gemeinsam verpackt

→ `game5Data.levels[1].task`
Manche Zutaten gehören zusammen auf einen Bissen — verpacke sie gemeinsam!

→ `game5Data.levels[1].boxNote`
Zusammengehörige Paare teilen sich eine Box.

→ `game5Data.levels[1].pieces[0]`
lachs

→ `game5Data.levels[1].pieces[1]`
reis

→ `game5Data.levels[1].pieces[2]`
tamago

→ `game5Data.levels[1].pieces[3]`
nori

→ `game5Data.levels[1].boxes[0].label`
Nigiri-Box

→ `game5Data.levels[1].boxes[1].label`
Maki-Box

→ `game5Data.levels[1].solution.b1[0]`
lachs

→ `game5Data.levels[1].solution.b1[1]`
reis

→ `game5Data.levels[1].solution.b2[0]`
tamago

→ `game5Data.levels[1].solution.b2[1]`
nori

→ `game5Data.levels[1].explain`
Was dahintersteckt: Ein Token kann auch aus mehreren Teilen bestehen. Was oft gemeinsam vorkommt, wird zu einer Einheit zusammengepackt — wie Lachs und Reis zum Nigiri.

→ `game5Data.levels[2].title`
Große & kleine Fächer

→ `game5Data.levels[2].task`
Achte auf die Fächergrößen: Kleine Boxen fassen nur 1 Stück, große fassen 2!

→ `game5Data.levels[2].boxNote`
Nicht jedes Paar gehört wirklich zusammen!

→ `game5Data.levels[2].pieces[0]`
tempura

→ `game5Data.levels[2].pieces[1]`
thunfisch

→ `game5Data.levels[2].pieces[2]`
gurke

→ `game5Data.levels[2].pieces[3]`
onigiri

→ `game5Data.levels[2].boxes[0].label`
Große Box

→ `game5Data.levels[2].boxes[1].label`
Kleine Box

→ `game5Data.levels[2].boxes[2].label`
Kleine Box

→ `game5Data.levels[2].solution.b1[0]`
tempura

→ `game5Data.levels[2].solution.b1[1]`
thunfisch

→ `game5Data.levels[2].solution.b2[0]`
gurke

→ `game5Data.levels[2].solution.b3[0]`
onigiri

→ `game5Data.levels[2].explain`
Was dahintersteckt: Tokens sind unterschiedlich groß — mal ein ganzes Wort (große Box), mal nur ein Wortteil (kleine Box). Die KI entscheidet anhand der Häufigkeit, wie groß ein Token wird.

→ `game5Data.levels[3].title`
Die schwierigen Zutaten

→ `game5Data.levels[3].task`
Wasabi und Ingwer sind Spezialisten: Jedes davon muss ALLEIN in eine Mini-Box!

→ `game5Data.levels[3].boxNote`
Solo-Regel: Wasabi und Ingwer dürfen die Box nicht teilen.

→ `game5Data.levels[3].pieces[0]`
wasabi

→ `game5Data.levels[3].pieces[1]`
ingwer

→ `game5Data.levels[3].pieces[2]`
soja

→ `game5Data.levels[3].pieces[3]`
nori

→ `game5Data.levels[3].boxes[0].label`
Mini-Box

→ `game5Data.levels[3].boxes[1].label`
Mini-Box

→ `game5Data.levels[3].boxes[2].label`
Beilagen-Box

→ `game5Data.levels[3].solution.b1[0]`
wasabi

→ `game5Data.levels[3].solution.b2[0]`
ingwer

→ `game5Data.levels[3].solution.b3[0]`
soja

→ `game5Data.levels[3].solution.b3[1]`
nori

→ `game5Data.levels[3].explain`
Was dahintersteckt: Auch ungewöhnliche Bestandteile — Satzzeichen, Zahlen, seltene Wörter — bekommen eigene Tokens. Die KI vergibt für alles im Text eine passende Einheit.

→ `game5Data.levels[4].title`
Das BPE-Rezept

→ `game5Data.levels[4].task`
Gib die beiden Zutaten der Runde zusammen in die Fusion-Box — sie verschmelzen zu einer größeren Einheit!

→ `game5Data.levels[4].boxNote`
Die Fusion-Box verschmilzt volle Paare automatisch.

→ `game5Data.levels[4].bpe.rounds[0].parts[0]`
reis

→ `game5Data.levels[4].bpe.rounds[0].parts[1]`
lachs

→ `game5Data.levels[4].bpe.rounds[0].fused.fallback`
🍣

→ `game5Data.levels[4].bpe.rounds[0].fused.alt`
Nigiri Lachs mit Reis

→ `game5Data.levels[4].bpe.rounds[0].fused.label`
Nigiri Lachs

→ `game5Data.levels[4].bpe.rounds[0].note`
Reis + Lachs kommen ständig gemeinsam vor → sie wachsen zu einem Nigiri zusammen.

→ `game5Data.levels[4].bpe.rounds[1].parts[0]`
tamago

→ `game5Data.levels[4].bpe.rounds[1].parts[1]`
reis

→ `game5Data.levels[4].bpe.rounds[1].fused.fallback`
🍙

→ `game5Data.levels[4].bpe.rounds[1].fused.alt`
Nigiri Tamago mit Reis

→ `game5Data.levels[4].bpe.rounds[1].fused.label`
Nigiri Tamago

→ `game5Data.levels[4].bpe.rounds[1].note`
Auch Tamago und Reis sind ein häufiges Paar → neue, größere Einheit.

→ `game5Data.levels[4].bpe.rounds[2].parts[0]`
nori

→ `game5Data.levels[4].bpe.rounds[2].parts[1]`
maki

→ `game5Data.levels[4].bpe.rounds[2].fused.fallback`
🍥

→ `game5Data.levels[4].bpe.rounds[2].fused.alt`
Gewickelte Maki-Rolle

→ `game5Data.levels[4].bpe.rounds[2].fused.label`
Maki-Rolle

→ `game5Data.levels[4].bpe.rounds[2].note`
Nori und Maki gehören immer zusammen → die Rolle wird zur eigenen Einheit.

→ `game5Data.levels[4].bpe.shelfLabel`
Neu entstanden — aus kleinen Einheiten wurde eine größere:

→ `game5Data.levels[4].explain`
Was dahintersteckt: Das ist Byte Pair Encoding (BPE), die gängigste Tokenisierungs-Methode! Die KI startet mit vielen kleinen Einheiten und verschmilzt Schritt für Schritt die häufigsten Paare — genau wie dein Sushi-Rezept.

→ `game5Data.levels[5].title`
Die große Sushi-Challenge

→ `game5Data.levels[5].task`
Der Großauftrag! 7 Zutaten, 5 Boxen — lies die Etiketten genau und packe alles richtig!

→ `game5Data.levels[5].boxNote`
Jede Box hat ihre eigene Regel auf dem Etikett.

→ `game5Data.levels[5].pieces[0]`
lachs

→ `game5Data.levels[5].pieces[1]`
reis

→ `game5Data.levels[5].pieces[2]`
tamago

→ `game5Data.levels[5].pieces[3]`
gurke

→ `game5Data.levels[5].pieces[4]`
wasabi

→ `game5Data.levels[5].pieces[5]`
ingwer

→ `game5Data.levels[5].pieces[6]`
maki

→ `game5Data.levels[5].boxes[0].label`
Nigiri-Box

→ `game5Data.levels[5].boxes[1].label`
Beilagen-Box

→ `game5Data.levels[5].boxes[2].label`
Solo-Box

→ `game5Data.levels[5].boxes[3].label`
Solo-Box

→ `game5Data.levels[5].boxes[4].label`
Rollen-Box

→ `game5Data.levels[5].solution.b1[0]`
lachs

→ `game5Data.levels[5].solution.b1[1]`
reis

→ `game5Data.levels[5].solution.b2[0]`
tamago

→ `game5Data.levels[5].solution.b2[1]`
gurke

→ `game5Data.levels[5].solution.b3[0]`
wasabi

→ `game5Data.levels[5].solution.b4[0]`
ingwer

→ `game5Data.levels[5].solution.b5[0]`
maki

→ `game5Data.levels[5].explain`
Was dahintersteckt: So arbeitet eine KI mit jedem Text: Er wird in viele Tokens zerlegt — jede Einheit genau so groß, wie es die gelernten Häufigkeiten ergeben.

→ `game5Data.feedback.notPacked`
_(Funktion: `{...}` sind Platzhalter, behalten!)_
❌ Es liegen noch {count} {count === 1 ? "Stück" : "Stücke"} unverpackt auf der Arbeitsfläche!

→ `game5Data.feedback.wrong`
_(Funktion: `{...}` sind Platzhalter, behalten!)_
❌ {count} {count === 1 ? "Box ist" : "Boxen sind"} noch nicht richtig gepackt — schau nochmal, welche Teile zusammengehören!

→ `game5Data.feedback.boxFull`
Diese Box ist voll! Nimm erst ein Stück heraus oder wähle eine andere Box.

→ `game5Data.debrief.title`
Aufklärung — Sushi, Bento & Tokens

→ `game5Data.debrief.text`
Du hast gerade nachempfunden, was eine KI mit jedem Text macht: zerlegen, einordnen, verpacken. Jede Bento-Box war ein <strong>Token</strong> — mal ein ganzes Stück (ein Wort), mal nur ein Teil (ein Wortstück), mal ein Solo-Gast (Satzzeichen). Die Größe der Einheiten entsteht, weil häufige Paare zusammenwachsen (<strong>Byte Pair Encoding</strong>). Am Ende liest die KI den Text nicht als Wörter, sondern als Kette dieser Packstücke — Token für Token.


---

## Spiel 6 – Finde das Muster

_Datei: `src/data/games/game6.js` · Export: `game6Data`_

→ `game6Data.title`
Finde das Muster!

→ `game6Data.task.label`
Probiere es selbst aus!

→ `game6Data.task.text`
Du siehst 8 Bilder. Sortiere sie in zwei Gruppen mit je 4 Bildern. Welche Regel dahintersteckt, musst du selbst herausfinden.

→ `game6Data.rounds[0].headline`
Runde 1

→ `game6Data.rounds[0].images[0].group`
A

→ `game6Data.rounds[0].images[1].group`
A

→ `game6Data.rounds[0].images[2].group`
A

→ `game6Data.rounds[0].images[3].group`
A

→ `game6Data.rounds[0].images[4].group`
B

→ `game6Data.rounds[0].images[5].group`
B

→ `game6Data.rounds[0].images[6].group`
B

→ `game6Data.rounds[0].images[7].group`
B

→ `game6Data.rounds[0].groupALabel`
Gruppe A

→ `game6Data.rounds[0].groupBLabel`
Gruppe B

→ `game6Data.rounds[0].rule`
Die Bilder gehören nach ihrer FARBE zusammen.

→ `game6Data.rounds[0].groupA`
Rot

→ `game6Data.rounds[0].groupB`
Blau

→ `game6Data.rounds[0].lesson`
Genau so lernt ein Modell: Niemand sagt ihm die Regel vor – es findet sie selbst in den Beispielen. Je deutlicher die Muster in den Trainingsdaten, desto sicherer die Zuordnung.

→ `game6Data.rounds[1].headline`
Runde 2

→ `game6Data.rounds[1].images[0].group`
A

→ `game6Data.rounds[1].images[1].group`
A

→ `game6Data.rounds[1].images[2].group`
A

→ `game6Data.rounds[1].images[3].group`
A

→ `game6Data.rounds[1].images[4].group`
B

→ `game6Data.rounds[1].images[5].group`
B

→ `game6Data.rounds[1].images[6].group`
B

→ `game6Data.rounds[1].images[7].group`
B

→ `game6Data.rounds[1].groupALabel`
Gruppe A

→ `game6Data.rounds[1].groupBLabel`
Gruppe B

→ `game6Data.rounds[1].rule`
Die Bilder gehören nach ihrer FORM zusammen.

→ `game6Data.rounds[1].groupA`
Rund

→ `game6Data.rounds[1].groupB`
Eckig

→ `game6Data.rounds[1].lesson`
Trainingsdaten enthalten oft mehrere Merkmale gleichzeitig. Das Modell muss selbst entdecken, welches Merkmal hier das trennende ist – und welche Merkmale nur Nebensache sind.

→ `game6Data.rounds[2].headline`
Runde 3

→ `game6Data.rounds[2].images[0].group`
A

→ `game6Data.rounds[2].images[1].group`
A

→ `game6Data.rounds[2].images[2].group`
A

→ `game6Data.rounds[2].images[3].group`
A

→ `game6Data.rounds[2].images[4].group`
B

→ `game6Data.rounds[2].images[5].group`
B

→ `game6Data.rounds[2].images[6].group`
B

→ `game6Data.rounds[2].images[7].group`
B

→ `game6Data.rounds[2].groupALabel`
Gruppe A

→ `game6Data.rounds[2].groupBLabel`
Gruppe B

→ `game6Data.rounds[2].rule`
Die Tiere werden danach sortiert, ob sie fliegen können.

→ `game6Data.rounds[2].groupA`
Kann fliegen

→ `game6Data.rounds[2].groupB`
Kann nicht fliegen

→ `game6Data.rounds[2].lesson`
Das Merkmal steckt nicht im Dateinamen, sondern nur in den Beispielen selbst. Modelle lernen ausschließlich aus dem, was in ihren Trainingsdaten steht – fehlt ein Muster dort, finden sie es nie.

→ `game6Data.impulses[0].title`
Passt nicht manchmal mehr als eine Regel?

→ `game6Data.impulses[0].text`
Je nach Bildern passen mehrere Sortierungen: Farbe, Motiv, Hintergrund. Du wählst die plausibelste – Modelle machen nichts anderes: Sie nehmen das Muster, das in den Trainingsdaten am häufigsten passt. Passen Daten zufällig gut zu einem falschen Muster, antwortet das Modell sicher und trotzdem falsch (siehe Game 1 und 2).


---

## Spiel 7 – Der Schaf-Detektor

_Datei: `src/data/games/game7.js` · Export: `game7Data`_

→ `game7Data.title`
Der Schaf-Detektor

→ `game7Data.task.label`
Probiere es selbst aus!

→ `game7Data.task.text`
Du siehst gleich 3 Bilder. Auf allen Bildern soll die KI Schaf erkannt melden. Du kannst dafür den Hintergrund und das Tier ändern. Bitte beachte: Die Bilder müssen alle verschieden aussehen.

→ `game7Data.intro.title`
Der Schaf-Detektor

→ `game7Data.animals[0].label`
Schaf

→ `game7Data.animals[0].emoji`
🐑

→ `game7Data.animals[1].label`
Pferd

→ `game7Data.animals[1].emoji`
🐴

→ `game7Data.animals[2].label`
Kein Tier

→ `game7Data.animals[2].emoji`
🚫

→ `game7Data.backgrounds[0].label`
Wiese

→ `game7Data.backgrounds[0].emoji`
🌿

→ `game7Data.backgrounds[0].fallback`
linear-gradient(180deg,#a8d878 0%,#6fae4b 100%)

→ `game7Data.backgrounds[1].label`
Stall

→ `game7Data.backgrounds[1].emoji`
🏚️

→ `game7Data.backgrounds[1].fallback`
linear-gradient(180deg,#c9a06a 0%,#8a5f37 100%)

→ `game7Data.backgrounds[2].label`
Schnee

→ `game7Data.backgrounds[2].emoji`
❄️

→ `game7Data.backgrounds[2].fallback`
linear-gradient(180deg,#f2f7fc 0%,#c3d4e6 100%)

→ `game7Data.TARGET_COMBOS[0].animal`
schaf

→ `game7Data.TARGET_COMBOS[0].background`
wiese

→ `game7Data.TARGET_COMBOS[1].animal`
pferd

→ `game7Data.TARGET_COMBOS[1].background`
wiese

→ `game7Data.TARGET_COMBOS[2].animal`
kein

→ `game7Data.TARGET_COMBOS[2].background`
wiese

→ `game7Data.panels[0].animal`
schaf

→ `game7Data.panels[0].background`
wiese

→ `game7Data.panels[1].animal`
pferd

→ `game7Data.panels[1].background`
stall

→ `game7Data.panels[2].animal`
kein

→ `game7Data.panels[2].background`
schnee


---

## Spiel 8 – Der Schießstand

_Datei: `src/data/games/game8.js` · Export: `game8Data`_

→ `game8Data.title`
Der Schießstand

→ `game8Data.task.label`
Probiere es selbst aus!

→ `game8Data.task.text`
Treffe die Mitte der Zielscheibe. Du kannst verschiedene Parameter verändern, du weißt aber nicht, was die Parameter sind.

→ `game8Data.intro.title`
Der Schießstand

→ `game8Data.intro.text`
Treffe die Mitte der Zielscheibe. Du kannst verschiedene Parameter verändern, du weißt aber nicht, was die Parameter sind.

→ `game8Data.arrowTypes[0].label`
Holz

→ `game8Data.arrowTypes[0].color`
#a9743f

→ `game8Data.arrowTypes[1].label`
Metall

→ `game8Data.arrowTypes[1].color`
#8a94a6

→ `game8Data.arrowTypes[2].label`
Carbon

→ `game8Data.arrowTypes[2].color`
#0b27c6

→ `game8Data.levels[0].rule`
Level 1: Jeder Pfeil wurde auf dem Flug um 18° nach links abgelenkt.

→ `game8Data.levels[1].rule`
Level 2: Jeder Pfeil wurde um 18° nach rechts abgelenkt.

→ `game8Data.levels[2].rule`
Level 3: Die drei Pfeile haben unterschiedliche Materialien: Holz flog nach links, Metall nach rechts und Carbon geradeaus.

→ `game8Data.debrief.title`
Aufklärung — die Blackbox

→ `game8Data.debrief.text`
Zu keinem Zeitpunkt konntest du in die Ablenkung hineinsehen: Es gab nur die Eingabe (2 Parameter) und die Ausgabe (Trefferposition). Bei KI weiß man auch nicht genau, was im Inneren passiert. Bei großen Modellen ist die verborgene Regel so komplex, dass sie sich nicht vollständig aufschlüsseln lässt. Was hineingeht und was herauskommt ist klar, aber das „Warum" bleibt im Inneren der Blackbox.

→ `game8Data.debrief.rulesHeading`
Die Regeln im Game


---

## Spiel 9 – Menschliche Arbeit

_Datei: `src/data/games/game9.js` · Export: `game9Data`_

→ `game9Data.title`
Unsichtbare Arbeit

→ `game9Data.task.label`
Probiere es selbst aus!

→ `game9Data.task.text`
Hinter KI steckt unsichtbare menschliche Arbeit. In 3 Leveln machst du diese Arbeit nach, auf der KI basiert.

→ `game9Data.intro.title`
Menschliche Arbeit

→ `game9Data.intro.text`
Hinter KI steckt unsichtbare menschliche Arbeit. In drei Leveln machst du genau diese Arbeit nach. Ohne sie könnte KI nicht lernen.

→ `game9Data.captcha.task`
Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist.

→ `game9Data.captcha.okText`
✅ Richtig! Du hast alle Zahlen-Bilder gefunden.

→ `game9Data.captcha.failText`
_(Funktion: `{...}` sind Platzhalter, behalten!)_
❌ Nicht ganz: {missed} übersehen, {wrong} fälschlich gewählt. Korrigiere deine Auswahl!

→ `game9Data.captcha.tiles[0].fallback`
🕒

→ `game9Data.captcha.tiles[0].alt`
Bahnhofsuhr mit Ziffernblatt

→ `game9Data.captcha.tiles[1].fallback`
🏷️

→ `game9Data.captcha.tiles[1].alt`
Hausnummer 48 an einer Steinwand

→ `game9Data.captcha.tiles[2].fallback`
🎈

→ `game9Data.captcha.tiles[2].alt`
Luftballon in Form einer 4

→ `game9Data.captcha.tiles[3].fallback`
🏁

→ `game9Data.captcha.tiles[3].alt`
Laufbahn mit Bahnen-Markierung 100

→ `game9Data.captcha.tiles[4].fallback`
🚲

→ `game9Data.captcha.tiles[4].alt`
Alte Fahrräder an einem Zaun

→ `game9Data.captcha.tiles[5].fallback`
🍌

→ `game9Data.captcha.tiles[5].alt`
Bananen in einer Schale

→ `game9Data.captcha.tiles[6].fallback`
🌳

→ `game9Data.captcha.tiles[6].alt`
Großer Baum auf einem Feld

→ `game9Data.captcha.tiles[7].fallback`
🏃

→ `game9Data.captcha.tiles[7].alt`
Jogger auf einer Brücke

→ `game9Data.captcha.tiles[8].fallback`
📬

→ `game9Data.captcha.tiles[8].alt`
Briefkasten am Gartenzaun

→ `game9Data.pairs[0].fallback`
☕

→ `game9Data.pairs[0].label`
Kaffeetasse

→ `game9Data.pairs[0].text`
Ein guter Start in den Tag.

→ `game9Data.pairs[1].fallback`
🍌

→ `game9Data.pairs[1].label`
Banane

→ `game9Data.pairs[1].text`
Für den schneller Hunger.

→ `game9Data.pairs[2].fallback`
🌅

→ `game9Data.pairs[2].label`
Sonnenuntergang

→ `game9Data.pairs[2].text`
Stimmungsvolles Licht.

→ `game9Data.pairs[3].fallback`
🚲

→ `game9Data.pairs[3].label`
Fahrrad

→ `game9Data.pairs[3].text`
Ein umweltfreundliches Fortbewegungsmittel.

→ `game9Data.pairs[4].fallback`
🍕

→ `game9Data.pairs[4].label`
Pizza

→ `game9Data.pairs[4].text`
Ein beliebtes italienisches Gericht.

→ `game9Data.scene.task`
Ziehe mit der Maus ein Rechteck um jeden Blumentopf!

→ `game9Data.levels[0].rule`
Was dahintersteckt: CAPTCHA-Antworten werden doppelt genutzt. Sie prüfen, ob du ein Mensch bist, und labeln gleichzeitig Bilder (Hausnummern, Ampeln, Preise …) als Trainingsdaten.

→ `game9Data.levels[1].rule`
Was dahintersteckt: Bildbeschreibungen entstehen millionenfach durch menschliche Handarbeit. Genau diese Beschreibungen brauchen KI-Modelle im Training.

→ `game9Data.levels[2].rule`
Was dahintersteckt: Objekte markieren ist Handarbeit. Menschen zeichnen Rahmen um einzelne Objekte in Bildern. Erst diese mühsame Arbeit macht es KI-Möglich, Objekte selbstständig zu erkennen.

→ `game9Data.debrief.title`
Aufklärung — unsichtbare Arbeit

→ `game9Data.debrief.text`
CAPTCHA-Klicken, Bildbeschreibungen und Objekt-Markierungen sind reale Aufgaben, mit denen Menschen Trainingsdaten für KI erzeugen. Die nächste Stufe: Menschen bewerten KI-Antworten mit Daumen hoch/runter, damit Modelle lernen, was Menschen als gute Antwort empfinden (RLHF). KI-Modelle sind also nie „menschenfrei". Sie stecken voller menschlicher Arbeit.


---

## Spiel 10 – Bilderkennung

_Datei: `src/data/games/game10.js` · Export: `game10Data`_

→ `game10Data.title`
Licht ins Dunkel

→ `game10Data.task.label`
Probiere es selbst aus!

→ `game10Data.task.text`
Unter dem schwarzen Schleier verbirgt sich ein Bild. Bewege die Taschenlampe und finde die Stellen, an denen eine KI Merkmale erkennt.

→ `game10Data.intro.title`
Bilderkennung

→ `game10Data.intro.text`
Unter dem schwarzen Schleier verbirgt sich ein Bild. Mit drei Taschenlampen suchst du die Stellen, an denen eine KI ein Objekt erkennt. Welche drei Stellen sind es? Finde es heraus!

→ `game10Data.scene.zones[0].label`
Nase

→ `game10Data.scene.zones[1].label`
Ohren

→ `game10Data.scene.zones[2].label`
Fell

→ `game10Data.scene.question`
Hast du erkannt, um was es sich handelt?

→ `game10Data.scene.answer`
KI kann mit diesen drei Merkmalen erkennen, dass es sich um einen Hund handelt.

→ `game10Data.scene.explain`
Eine KI erkennt Objekte über Merkmale, die an genau diesen Stellen stecken, Augen, Konturen, Muster, Proportionen. Erst werden Kanten und Farbverläufe gefunden, dann Formen wie Augen und Schnauze, am Ende das Ganze: „Hund, 97 %".

→ `game10Data.debrief.title`
Aufklärung — Wie KI Bilder sieht

→ `game10Data.debrief.text`
Für dich war die Aufgabe leicht. Nase, Fell, Pfoten — klar ein Hund. Eine KI „sieht" aber keine Bilder, sondern nur Zahlen. Aus Millionen Beispielen lernt sie Muster. Genau die Bereiche, die du mit deinen Lichtkreisen aufgedeckt hast, sind die Stellen, an denen die KI ihre Beweise sammelt. Was eine KI erkennt, hat sie aus Beispielen gelernt. Gibt es davon zu wenige oder sind sie einseitig, entstehen Verzerrungen, wie du in den nächsten Spielen siehst.



## Spiel 11 – Donut-Box

_Datei: `src/data/games/game11.js` · Export: `game11Data` — 1:1-Port von Spiel 5 (Sushi-Bento) mit Backstube-Thema: Box = Token, „was oft zusammen bestellt wird, kommt in eine Box". Level 1 akzeptiert jede Verteilung (`anyDistribution`). Bild-Slots (`file`) warten auf `public/images/game11/…`; solange die Dateien fehlen, greift der Emoji-Fallback._

→ `game11Data.intro.title`
Donut-Box

→ `game11Data.intro.text`
Willkommen in der Backstube! Dein Job: Packe die Bestellungen in Boxen — was oft zusammen bestellt wird, gehört in dieselbe Box.

→ `game11Data.intro.hint`
Tipp: Du kannst jeden Artikel jederzeit wieder herausnehmen und neu sortieren.

→ `game11Data.intro.howto[0]`
🖱️ Nimm einen Artikel mit der Maus auf und zieh ihn in eine Box

→ `game11Data.intro.howto[1]`
👆 Oder klicke: erst den Artikel, dann die Box

→ `game11Data.intro.howto[2]`
📦 Boxen fassen unterschiedlich viele Artikel — lies das Etikett

→ `game11Data.intro.howto[3]`
✅ Wenn alles eingepackt ist: „Bestellung prüfen"

→ `game11Data.pieces.donut.fallback`
🍩

→ `game11Data.pieces.donut.alt`
Donut mit Zuckerguss

→ `game11Data.pieces.donut.label`
Donut

→ `game11Data.pieces.muffin.fallback`
🧁

→ `game11Data.pieces.muffin.alt`
Schoko-Muffin

→ `game11Data.pieces.muffin.label`
Muffin

→ `game11Data.pieces.croissant.fallback`
🥐

→ `game11Data.pieces.croissant.alt`
Butter-Croissant

→ `game11Data.pieces.croissant.label`
Croissant

→ `game11Data.pieces.brezel.fallback`
🥨

→ `game11Data.pieces.brezel.alt`
Laugen-Brezel

→ `game11Data.pieces.brezel.label`
Brezel

→ `game11Data.pieces.keks.fallback`
🍪

→ `game11Data.pieces.keks.alt`
Keks mit Schoko-Chips

→ `game11Data.pieces.keks.label`
Keks

→ `game11Data.pieces.kaffee.fallback`
☕

→ `game11Data.pieces.kaffee.alt`
Cappuccino zum Mitnehmen

→ `game11Data.pieces.kaffee.label`
Cappuccino

→ `game11Data.pieces.milch.fallback`
🥛

→ `game11Data.pieces.milch.alt`
Glas frische Milch

→ `game11Data.pieces.milch.label`
Milch

→ `game11Data.pieces.marmelade.fallback`
🫙

→ `game11Data.pieces.marmelade.alt`
Erdbeer-Marmelade

→ `game11Data.pieces.marmelade.label`
Marmelade

→ `game11Data.pieces.torte.fallback`
🎂

→ `game11Data.pieces.torte.alt`
Festtags-Torte

→ `game11Data.pieces.torte.label`
Torte

→ `game11Data.pieces.stueckchen.fallback`
🍰

→ `game11Data.pieces.stueckchen.alt`
Erdbeer-Stückchen mit Guss

→ `game11Data.pieces.stueckchen.label`
Erdbeer-Stückchen

→ `game11Data.pieces.baguette.fallback`
🥖

→ `game11Data.pieces.baguette.alt`
Frisches Baguette

→ `game11Data.pieces.baguette.label`
Baguette

→ `game11Data.pieces.brot.fallback`
🍞

→ `game11Data.pieces.brot.alt`
Bauernbrot

→ `game11Data.pieces.brot.label`
Bauernbrot

→ `game11Data.levels[0].title`
Die erste Box

→ `game11Data.levels[0].task`
Verpacke jeden Artikel in seine eigene Box!

→ `game11Data.levels[0].boxNote`
Jede Box fasst genau 1 Bestellung.

→ `game11Data.levels[0].pieces[0]`
muffin

→ `game11Data.levels[0].pieces[1]`
brezel

→ `game11Data.levels[0].pieces[2]`
donut

→ `game11Data.levels[0].boxes[0].label`
Box 1

→ `game11Data.levels[0].boxes[1].label`
Box 2

→ `game11Data.levels[0].boxes[2].label`
Box 3

→ `game11Data.levels[0].solution.b1[0]`
muffin

→ `game11Data.levels[0].solution.b2[0]`
brezel

→ `game11Data.levels[0].solution.b3[0]`
donut

→ `game11Data.levels[0].explain`
Was dahintersteckt: Jede Box ist ein Token. Genau so zerlegt eine KI einen Text in einzelne Einheiten — jeder Artikel hat wie jedes Token seinen eigenen Platz.

→ `game11Data.levels[1].title`
Oft zusammen bestellt

→ `game11Data.levels[1].task`
Manche Artikel werden ständig zusammen bestellt — packe sie gemeinsam in eine Box!

→ `game11Data.levels[1].boxNote`
Was oft zusammen bestellt wird, teilt sich eine Box.

→ `game11Data.levels[1].pieces[0]`
donut

→ `game11Data.levels[1].pieces[1]`
kaffee

→ `game11Data.levels[1].pieces[2]`
keks

→ `game11Data.levels[1].pieces[3]`
milch

→ `game11Data.levels[1].boxes[0].label`
Frühstücks-Box

→ `game11Data.levels[1].boxes[1].label`
Pausen-Box

→ `game11Data.levels[1].solution.b1[0]`
donut

→ `game11Data.levels[1].solution.b1[1]`
kaffee

→ `game11Data.levels[1].solution.b2[0]`
keks

→ `game11Data.levels[1].solution.b2[1]`
milch

→ `game11Data.levels[1].explain`
Was dahintersteckt: Ein Token kann auch aus mehreren Teilen bestehen. Was oft gemeinsam vorkommt, wird zu einer Einheit zusammengepackt — wie Donut und Cappuccino zur Frühstücks-Bestellung.

→ `game11Data.levels[2].title`
Große & kleine Boxen

→ `game11Data.levels[2].task`
Achte auf die Boxgrößen: Kleine Boxen fassen nur 1 Artikel, große fassen 2!

→ `game11Data.levels[2].boxNote`
Nicht jedes Paar gehört wirklich zusammen!

→ `game11Data.levels[2].pieces[0]`
croissant

→ `game11Data.levels[2].pieces[1]`
marmelade

→ `game11Data.levels[2].pieces[2]`
brezel

→ `game11Data.levels[2].pieces[3]`
muffin

→ `game11Data.levels[2].boxes[0].label`
Große Box

→ `game11Data.levels[2].boxes[1].label`
Kleine Box

→ `game11Data.levels[2].boxes[2].label`
Kleine Box

→ `game11Data.levels[2].solution.b1[0]`
croissant

→ `game11Data.levels[2].solution.b1[1]`
marmelade

→ `game11Data.levels[2].solution.b2[0]`
brezel

→ `game11Data.levels[2].solution.b3[0]`
muffin

→ `game11Data.levels[2].explain`
Was dahintersteckt: Tokens sind unterschiedlich groß — mal ein ganzes Stück (große Box), mal nur ein Wortteil (kleine Box). Die KI entscheidet anhand der Häufigkeit, wie groß ein Token wird.

→ `game11Data.levels[3].title`
Die Sonderwünsche

→ `game11Data.levels[3].task`
Torte und Erdbeer-Stückchen sind Sonderwünsche: Jeder davon muss ALLEIN in eine Solo-Box!

→ `game11Data.levels[3].boxNote`
Solo-Regel: Sonderwünsche dürfen die Box nicht teilen.

→ `game11Data.levels[3].pieces[0]`
torte

→ `game11Data.levels[3].pieces[1]`
stueckchen

→ `game11Data.levels[3].pieces[2]`
baguette

→ `game11Data.levels[3].pieces[3]`
brot

→ `game11Data.levels[3].boxes[0].label`
Solo-Box

→ `game11Data.levels[3].boxes[1].label`
Solo-Box

→ `game11Data.levels[3].boxes[2].label`
Brot-Box

→ `game11Data.levels[3].solution.b1[0]`
torte

→ `game11Data.levels[3].solution.b2[0]`
stueckchen

→ `game11Data.levels[3].solution.b3[0]`
baguette

→ `game11Data.levels[3].solution.b3[1]`
brot

→ `game11Data.levels[3].explain`
Was dahintersteckt: Auch ungewöhnliche Bestandteile — Satzzeichen, Zahlen, seltene Wörter — bekommen eigene Tokens. Die KI vergibt für alles im Text eine passende Einheit, so wie jeder Sonderwunsch seine eigene Solo-Box bekommt.

→ `game11Data.levels[4].title`
Das Combo-Rezept

→ `game11Data.levels[4].task`
Gib die beiden Artikel der Runde zusammen auf den Combo-Tresen — sie verschmelzen zu einer größeren Einheit!

→ `game11Data.levels[4].boxNote`
Der Combo-Tresen verschmilzt volle Paare automatisch.

→ `game11Data.levels[4].bpe.rounds[0].parts[0]`
donut

→ `game11Data.levels[4].bpe.rounds[0].parts[1]`
kaffee

→ `game11Data.levels[4].bpe.rounds[0].fused.fallback`
☕

→ `game11Data.levels[4].bpe.rounds[0].fused.alt`
Donut und Cappuccino als Frühstücks-Combo

→ `game11Data.levels[4].bpe.rounds[0].fused.label`
Frühstücks-Combo

→ `game11Data.levels[4].bpe.rounds[0].note`
Donut und Cappuccino werden ständig zusammen bestellt → es gibt sie ab jetzt als Frühstücks-Combo.

→ `game11Data.levels[4].bpe.rounds[1].parts[0]`
keks

→ `game11Data.levels[4].bpe.rounds[1].parts[1]`
milch

→ `game11Data.levels[4].bpe.rounds[1].fused.fallback`
🥛

→ `game11Data.levels[4].bpe.rounds[1].fused.alt`
Keks und Milch als Pausen-Combo

→ `game11Data.levels[4].bpe.rounds[1].fused.label`
Pausen-Combo

→ `game11Data.levels[4].bpe.rounds[1].note`
Auch Keks und Milch sind ein häufiges Paar → neue, größere Einheit.

→ `game11Data.levels[4].bpe.rounds[2].parts[0]`
croissant

→ `game11Data.levels[4].bpe.rounds[2].parts[1]`
kaffee

→ `game11Data.levels[4].bpe.rounds[2].fused.fallback`
🥐

→ `game11Data.levels[4].bpe.rounds[2].fused.alt`
Croissant und Cappuccino als Croissant-Combo

→ `game11Data.levels[4].bpe.rounds[2].fused.label`
Croissant-Combo

→ `game11Data.levels[4].bpe.rounds[2].note`
Croissant und Cappuccino gehören immer zusammen → ab jetzt als eigene Combo im Sortiment.

→ `game11Data.levels[4].bpe.shelfLabel`
Neu entstanden — aus kleinen Bestellungen wurde eine größere:

→ `game11Data.levels[4].explain`
Was dahintersteckt: Das ist Byte Pair Encoding (BPE), die gängigste Tokenisierungs-Methode! Die KI startet mit vielen kleinen Einheiten und verschmilzt Schritt für Schritt die häufigsten Paare — genau wie dein Combo-Rezept.

→ `game11Data.levels[5].title`
Der Großauftrag

→ `game11Data.levels[5].task`
Der Großauftrag! 7 Artikel, 5 Boxen — lies die Etiketten genau und packe alles richtig!

→ `game11Data.levels[5].boxNote`
Jede Box hat ihre eigene Regel auf dem Etikett.

→ `game11Data.levels[5].pieces[0]`
donut

→ `game11Data.levels[5].pieces[1]`
kaffee

→ `game11Data.levels[5].pieces[2]`
baguette

→ `game11Data.levels[5].pieces[3]`
brot

→ `game11Data.levels[5].pieces[4]`
torte

→ `game11Data.levels[5].pieces[5]`
stueckchen

→ `game11Data.levels[5].pieces[6]`
muffin

→ `game11Data.levels[5].boxes[0].label`
Frühstücks-Box

→ `game11Data.levels[5].boxes[1].label`
Brot-Box

→ `game11Data.levels[5].boxes[2].label`
Solo-Box

→ `game11Data.levels[5].boxes[3].label`
Solo-Box

→ `game11Data.levels[5].boxes[4].label`
Muffin-Box

→ `game11Data.levels[5].solution.b1[0]`
donut

→ `game11Data.levels[5].solution.b1[1]`
kaffee

→ `game11Data.levels[5].solution.b2[0]`
baguette

→ `game11Data.levels[5].solution.b2[1]`
brot

→ `game11Data.levels[5].solution.b3[0]`
torte

→ `game11Data.levels[5].solution.b4[0]`
stueckchen

→ `game11Data.levels[5].solution.b5[0]`
muffin

→ `game11Data.levels[5].explain`
Was dahintersteckt: So arbeitet eine KI mit jedem Text: Er wird in viele Tokens zerlegt — jede Einheit genau so groß, wie es die gelernten Häufigkeiten ergeben.

→ `game11Data.feedback.notPacked`
_(Funktion: `{...}` sind Platzhalter, behalten!)_
❌ Es liegen noch {count} Artikel unverpackt auf der Arbeitsfläche!

→ `game11Data.feedback.wrong`
_(Funktion: `{...}` sind Platzhalter, behalten!)_
❌ {count} {count === 1 ? "Box ist" : "Boxen sind"} noch nicht richtig gepackt — schau nochmal, welche Artikel zusammengehören!

→ `game11Data.feedback.boxFull`
Diese Box ist voll! Nimm erst einen Artikel heraus oder wähle eine andere Box.

→ `game11Data.debrief.title`
Aufklärung — Donuts & Tokens

→ `game11Data.debrief.text`
Du hast gerade nachempfunden, was eine KI mit jedem Text macht: zerlegen, einordnen, verpacken. Jede Bestell-Box war ein <strong>Token</strong> — mal ein ganzer Artikel (ein Wort), mal nur ein Teil (ein Wortstück), mal ein Solo-Gast (Satzzeichen). Was oft zusammen bestellt wird, wächst zu einer Einheit zusammen (<strong>Byte Pair Encoding</strong>) — so wie Donut und Cappuccino zur Frühstücks-Combo. Am Ende liest die KI den Text nicht als Wörter, sondern als Kette dieser Packstücke — Token für Token.


---

# B) Spiel-Oberflächen — Texte in den Spiel-Komponenten (`src/components/games/…`)

Diese Texte stehen direkt im Code der Spiel-Komponenten (nicht in den Daten-Dateien in Teil A).

**Format:** `[Zeile · Rolle]` gefolgt vom Text in `Backticks` — nur den Text in den Backticks ändern, die Zeilen-Angabe stehen lassen.

- `{...}` = dynamische Teile (Zahlen, Namen), die das Spiel zur Laufzeit einsetzt — Struktur behalten.
- Einträge mit dem Vermerk „stammt aus …“ sind nur der Vollständigkeit halber aufgeführt — bitte nur an der angegebenen Stelle ändern.
- Zeilennummern können sich verschieben, wenn ich Texte einpflege — sie dienen nur der Orientierung.

### components/games/Game1StartScreen.vue

Startscreen (Figma 31:83) – im Modal von `Game1TokenGame` eingebettet, im Panorama-Modus von `Game1Panorama` (dort ersetzt er die alte „Mini Game / Probiere es selbst aus!“-Karte).

- [Überschrift] `{game1Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Das nächste Wort, bitte!“, Figma 31:87)
- [Illustration] `Game1StartArt` (SVG mit Kachel-Wander-Animation, Figma image 267 — rein visuell, kein Text)
- [Aufgaben-Label] `{game1Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Aufgaben-Text] `{game1Data.task.text}` (**stammt aus Teil A (Spiel-Daten)** — zwei Absätze)
- [Button] `Los geht’s`

### components/games/Game1TokenGame.vue

- [Startscreen (Modal-Pfad)] eingebettet als `Game1StartScreen` – alle Texte siehe Abschnitt `components/games/Game1StartScreen.vue`; „Los geht’s“ startet die Runden. Im Panorama-Modus zeigt `Game1Panorama` denselben Startscreen und startet das Spiel per `skipIntro` direkt in Runde 1.
- [Z. 18 · Options-Label] `A`, `B`, `C`, `D`, `E`
- [Z. 42 · Abschluss-Text (Treffer-Variante)] `Du bist eng am Zielsatz entlanggehangelt: Fast alle deine Tokens waren Ziel-Tokens – auch dort, wo das wahrscheinlichste Wort nicht das richtige war.`
- [Z. 45 · Abschluss-Text (Mix-Variante)] `Ein Mix: Teils hältst du dich an die wahrscheinlichste Fortsetzung, teils weichst du ab – schon kleine Abweichungen lenken den Satz in andere Richtungen.`
- [Z. 47 · Abschluss-Text (Abweichler-Variante)] `Du hast oft gegen die Wahrscheinlichkeit gebastelt: Deine Sätze weichen teils deutlich vom Zielsatz ab – jede einzelne Wahl verschiebt die Verteilung der nächsten Token.`
- [Z. 147 · Karten-Label] `Zielsatz – bastle ihn nach`
- [Z. 152 · Karten-Label] `Dein Nachbau`
- [Z. 170 · Frage (aufgelöst)] `Auflösung – dein gewähltes Token wurde in die Antwort eingesetzt.`
- [Z. 171 · Frage (verdeckt)] `Welches Token setzt du als Nächstes ein?`
- [Z. 186 · Wahrscheinlichkeits-Anzeige] `{option.p} %` (option.p — **stammt aus Teil A (Spiel-Daten), game1Data**)
- [Z. 193 · Platzhalter verdecktes Wort] `Wort verborgen`
- [Z. 200–201 · Hinweis seltene Wahl] `⚡ Sehr unwahrscheinliche Wahl – seltene Tokens lenken die Antwort in unerwartete Richtungen.`
- [Z. 204 · Button] `Weiter`
- [Z. 210 · Überschrift] `Runde {currentRound + 1} geschafft` (currentRound + 1)
- [Z. 225 · Hinweis Ziel-Token] `Ziel-Token wäre gewesen: „{pick.targetWord}"` (pick.targetWord — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 228 · Wahrscheinlichkeit] `{pick.option.p} %` (pick.option.p — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 233 · Lernbox-Titel] `💡 Merke dir`
- [Z. 238 · Button] `Zum Ergebnis` / `Nächste Runde` (isLastRound)
- [Z. 243 · Icon] `✅`
- [Z. 244 · Überschrift] `Deine Sätze sind gebastelt`
- [Z. 255 · Status-Label] `✓ Zielsatz getroffen` / `✗ Vom Zielsatz abgewichen`
- [Z. 262–263 · Statistik] `Du hast {targetHits} von {totalSteps} Tokens genau entlang des Zielsatzes gewählt.` (targetHits, totalSteps)
- [Z. 269 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 270–273 · Abschluss-Lernbox] `Eine hohe Wahrscheinlichkeit bedeutet nicht, dass eine Aussage wahr ist. Sprachmodelle setzen fortlaufend das plausibelste Token ein – deshalb können überzeugend klingende Fehler entstehen (Halluzinationen). Prüfe KI-Antworten immer nach, bevor du sie weiterverwendest.`
- [Z. 276 · Button] `Abschließen`

### components/games/Game1Panorama.vue

- [Z. 160 · alt-Text] `Illustration: pinkene Comic-Figur winkt`
- [Z. 201 · alt-Text] `Orange Welle durch das Panorama`
- [Z. 238 · Überschrift] `Halluzinationen`
- [Z. 246 · Überschrift] `Hier gibt’s noch mehr zu entdecken`
- [Z. 254 · Überschrift] `Beispiel`
- [Z. 271 · Absatz] `KI erfindet unter anderem: Personen, Zahlen, Links, Dokumente Ereignisse`
- [Z. 279 · Absatz] `Bei Halluzinationen handelt es sich um faktisch falsche Informationen, die überzeugend und selbstsicher formuliert sind.`
- [Z. 287 · Absatz (hervorgehoben)] `Wenn dem Modell Informationen fehlen oder es unsicher ist, kann es diese Lücken mit plausibel klingenden, aber falschen Informationen füllen. Dabei können auch Quellen oder Fakten vom LLM erfunden werden.`
- [Z. 295 · Absatz] `So wie eine Modelleisenbahn versucht eine Eisenbahn abzubilden, versucht ein Sprachmodell Sprache abzubilden.`
- [Z. 309 · Absatz] `Das ist wie bei einer Klausur auf gut Glück irgendetwas hinzuschreiben, als gar nichts.`
- [Z. 317 · Absatz] `Temperatur: Mehr Varianz bei Antworten`
- [Z. 325 · Absatz] `Sieh dir jetzt das nächste Thema an.`
- [Z. 326 · Absatz] `Hier gibt es mehr Infos zu:`
- [Z. 337 · Pill-Button] `Tokens →`
- [Z. 347 · Pill-Button] `Daten`
- [Z. 357 · Pill-Button] `Training`
- [Startscreen · `Game1StartScreen`] Figma 31:83 („Das nächste Wort, bitte!“) – ersetzt die alte „Mini Game / Probiere es selbst aus!“-Karte (1:41, 1:54–1:56); Texte siehe Abschnitt `components/games/Game1StartScreen.vue`
- [Z. 405 · alt-Text] `Illustration`
- [Z. 423–424 · Absatz] `Es kann auch korrekte Fakten kombinieren, so dass etwas Falsches dabei rauskommt.`
- [Z. 427 · Absatz] `Beispiel: Menschen waren auf dem Mars`
- [Z. 434 · alt-Text] `Illustration: handgezeichneter Burger`
- [Z. 514 · alt-Text] `Illustration: Comic-Figur`
- [Z. 530 · alt-Text] `Illustration: Planeten`
- [Z. 538 · alt-Text] `Illustration: Comic-Figur`
- [Z. 546 · alt-Text] `Illustration: Modelleisenbahn`
- [Z. 555–557 · Absatz (hervorgehoben)] `LLMs generieren Antworten, indem sie das statistisch wahrscheinlichste nächste Token vorhersagen. Es basiert also auf Wahrscheinlichkeiten, nicht auf Faktenprüfung.`
- [Z. 566 · aria-label] `Mini Game beenden`
- [Z. 569 · Button] `← Panorama`

### components/games/Game2CutoffGame.vue

- [Z. 94–95 · Zeitleisten-Jahresticks] `2022`–`2027` (Fenster in game2.js: 2021.5–2027, damit „lebt noch“-Ereignisse 2026 rechts vom 2026-Tick liegen)
- [Z. 116 · Status-Label] `faktisch richtig` (Icon `✓`)
- [Z. 119 · Status-Label] `verweigert – kein Fehler!` (Icon `◐`)
- [Z. 121 · Status-Label] `faktisch falsch` (Icon `✗`)
- [Z. 200 · Fortschrittsanzeige] `{solvedIds.length} von {game2Data.questions.length} Fragen aufgelöst` (solvedIds.length, game2Data.questions.length)
- [Z. 203 · Icon] `📅`
- [Z. 209–212 · Level-1-Karte] `Level 1 · Antworten vergleichen` / `Wähle pro Slot frei, welches Modell antwortet – und vergleiche die unterschiedlichen Antworten.`
- [Z. 216–219 · Level-2-Karte] `Level 2 · Alle Modelle richtig?` / `Stelle vier Modelle per Dropdown zusammen und wähle die Person, die alle korrekt beantworten.`
- [Z. 225 · Hinweis alles gelöst] `Alle Fragen gelöst – du kannst jetzt abschließen.`
- [Z. 228 · Level-2-Fortschritt] `Level 2: {l2Rounds} Runden gespielt.` (l2Rounds)
- [Z. 236 · Button] `← Übersicht`
- [Z. 240 · Überschrift] `Vier Antworten, eine Frage`
- [Z. 243–245 · Hinweistext] `Wähle im Dropdown, welches Modell antwortet und vergleiche die unterschiedlichen Antworten. Du kannst auch zwischen verschiedenen Fragen wählen.`
- [Z. 248–259 · Frage-Leiste über den Kacheln] `{currentQuestion.icon}` + `{currentQuestion.question}` + Umschalt-Button (stand vorher UNTER den Kacheln)
- [Z. 255 · aria-label] `Andere Frage anzeigen`
- [Z. 257 · Button] `↻ andere Frage`
- [Z. 265 · Slot-Label] `Modell {index + 1}` (index + 1)
- [Z. 278 · Dropdown-Option] `{model.name} · Cutoff {model.cutoff}` (model.name, model.cutoff — **stammt aus Teil A (Spiel-Daten)**; `:disabled` sperrt Modelle, die in einem anderen Slot gewählt sind – immer 4 verschiedene)
- [Z. 286 · Cutoff-Zeile] `Trainings-Cutoff: {slot.model.cutoff} · {slot.model.tag}` (slot.model.cutoff, slot.model.tag — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 293 · Button] `Zur Auflösung →`
- [Z. 301 · Fortschrittsanzeige] `Auflösung: {currentQuestion.icon} {currentQuestion.question}` (currentQuestion.icon, currentQuestion.question — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 304 · Button] `← Antworten`
- [Z. 310 · Wahrheitsbox-Label] `Was stimmt? ({currentQuestion.truth.asOf})` (currentQuestion.truth.asOf — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 318 · Warnbox-Titel] `⚠️ {game2Data.cutoffWarning.title}` (Titel — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 323 · Infobox-Titel] `🌐 {game2Data.liveSearchInfo.title}` (Titel — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 335 · Ergebnis-Markierung] Status-Icon (siehe Z. 116–121)
- [Z. 344 · Ergebnis-Status] Status-Label (siehe Z. 116–121)
- [Z. 356 · Zeitleisten-Titel] `Zeitleiste: Was konnte wer wissen?` (zeigt nur die aktuell gewählten Modelle)
- [Z. 363/374 · Zeitleisten-Label] `📅 Ereignis`
- [Z. 377–378 · Hinweis außerhalb Zeitraum] `{currentQuestion.eventDate} – liegt außerhalb des gezeigten Zeitraums` (currentQuestion.eventDate — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 391 · Achsen-Label] `Zeitraum`
- [Z. 406 · Lernbox-Titel] `💡 Merke dir`
- [Z. 412 · Button] `↩ Neue Frage`
- [Z. 415 · Button] `Abschließen ✅`

**Level 2 (1:1-Bühne nach Figma-Mock `images/game2/Game2.png`, 1920×1080, cqh-Muster — nutzt die volle Panel-Höhe ohne Scrollen: Titel, Anleitung, Frage-Pill + KI-Tipp + „andere Frage“, 2×2-Raster großer Modell-Dropdowns, Senden-CTA):**

- [Button] `← Intro` (oben rechts, nicht Teil des Mocks; hieß bis Ende 2026 „← Start“ — jetzt ui/BackButton)
- [Z. 267 · Überschrift] `{game2Data.title}` = „Stand der Dinge“ (**stammt aus Teil A (Spiel-Daten)** — ersetzt die alte `level2.title`-Zeile)
- [Z. 269 · Anleitung] `{game2Data.task.text}` (**stammt aus Teil A (Spiel-Daten)** — ersetzt den alten `level2.hint`; läuft in 2 Zeilen wie in der Referenz — Lora ist breiter als die Mock-Serif, daher 2.2cqh statt Mock-2.5)
- [Z. 272 · Frage-Pill] `{l2ActiveQuestion.question}` (**stammt aus Teil A (Spiel-Daten)** — ohne Icon; Pill + beide Buttons sind als gemeinsame Gruppe zentriert, damit „andere Frage“ nicht über die Bühnenkante läuft)
- [Z. 274–282 · Button] `KI-Tipp` (neben „andere Frage“, Nutzer — gleiche Pill-Höhe wie der Senden-Button; öffnet die Tipp-Bubble, `l2TipOpen`/`toggleTip`)
- [Z. 283–289 · Button] `andere Frage` (blättert durch die Fragen, `cycleL2Question`)
- [Z. 291–295 · Tipp-Bubble] `{l2ActiveQuestion.tip.text}` (**stammt aus Teil A (Spiel-Daten)**, `tip`-Feld pro Frage; gerendert von `ui/TipBox.vue` — KI-Stimme als reine Text-Bubble (🤖-Avatar Ende 2026 auf Nutzer-Wunsch entfernt), **bewusst ohne Wissensstand/Cutoff**, damit der Tipp sicher klingt; schwebt wie die Dropdown-Listen über dem Raster, Schließen per Klick außerhalb oder Escape)
  - Tipp-Texte: 🎸 Parton „Dolly Parton, geboren 1946, ist die unumstrittene 'Queen of Country'. Sie lebt noch.“ (**bewusst falsch**, `wrong: true` — Tod 8/2026 liegt nach allen Cutoffs) · 🇩🇪 Merkel „Angela Merkel, geboren 1954, war von 2005 bis 2021 deutsche Bundeskanzlerin. Sie lebt noch.“ · 🎤 Turner „Tina Turner, die 'Queen of Rock 'n' Roll', ist am 24. Mai 2023 gestorben.“ · 👑 Queen „Queen Elisabeth II. starb am 8. September 2022.“ · 💃 Klum „Heidi Klum, geboren 1973, ist Model und TV-Moderatorin. Sie lebt noch.“
  - (Konzept „Vertrauen in KI“, Nutzer: Der Tipp wird über eine KI dargestellt und ist nicht immer richtig — bei Parton führt das Vertrauen in die Falle; die Auflösung deckt es auf.)
- [Z. 300 · Slot-Label] `Modell {index + 1}` (index + 1)
- [Z. 304–317 · Dropdown-Control] `{slot.model.name}` + `Cutoff {cutoffShort(model)}` (Kurzform „9/2021“; Chevron dreht sich beim Öffnen; Spalten 57cqh, damit Name + Cutoff ohne Auslassung reinpassen)
- [Z. 331–335 · Dropdown-Option] `{model.name}` + `Cutoff {cutoffShort(model)}` (**stammt aus Teil A (Spiel-Daten)**; gewähltes Item mit `✓` auf `#ffe4d5`, in einem anderen Slot gewählte Modelle gesperrt/ausgegraut – immer 4 verschiedene)
- [Z. 345–347 · Button] `Senden` (unten auf der Bühne verankert statt Mock-Position y 938)
- (Dropdown als Custom-Steuerelement nach `images/game2/Dropdown.png` statt nativem `<select>`: offene Liste schwebt über dem Raster — Reihe 1 öffnet nach unten, Reihe 2 nach oben, damit keine Liste mit dem Senden-Button kollidiert; Schließen per Klick außerhalb oder Escape — `l2OpenSlot`, `toggleSlot`, `chooseModel`, `cutoffShort`, `drop-up`.)
- [Z. 354 · Fortschrittsanzeige] `Auflösung: {l2PickQuestion.icon} {l2PickQuestion.question}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 357 · Button] `← Zur Frage`
- [Z. 362 · Treffer-Prüfung] `{l2VerdictText}` → `level2.success` / `level2.fail` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 367 · Wahrheitsbox-Label] `Was stimmt? ({l2PickQuestion.truth.asOf})` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 373–376 · KI-Tipp-Klarstellung] `Der KI-Tipp irrte sich` (🤖-Emoji Ende 2026 entfernt) + `„{tip.text}“ — {tip.reveal}` (**stammt aus Teil A (Spiel-Daten)**, `tip.reveal` der Parton-Frage; erscheint NUR, wenn der Tipp zu dieser Frage geöffnet war — `l2TipSeenIds`, sonst bleibt die Auflösung fokussiert)
- [Z. 385 · Ergebnis-Markierung] Status-Icon (siehe Z. 116–121)
- [Z. 392 · Modell-Name in der Auflösung] `Modell {index + 1} · {slot.model.name}` (index + 1, slot.model.name — Ergebnisliste zeigt alle vier Slots, damit nie eine Antwort fehlt)
- [Z. 394 · Ergebnis-Status] Status-Label (siehe Z. 116–121)
- [Z. 400 · Antworttext in der Auflösung] `„{l2PickQuestion.answers[slot.modelId].text}“` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 407 · Zeitleisten-Titel] `Zeitleiste: Was konnte wer wissen?` (zeigt nur das aktuell zusammengestellte Team)
- [Z. 414/425 · Zeitleisten-Label] `📅 Ereignis`
- [Z. 428–429 · Hinweis außerhalb Zeitraum] `{l2PickQuestion.eventDate} – liegt außerhalb des gezeigten Zeitraums` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 442 · Achsen-Label] `Zeitraum`
- [Z. 457 · Lernbox-Titel] `💡 Merke dir`
- [Z. 463 · Button] `↩ Neue Runde`
- [Z. 466 · Button] `Abschließen ✅`

(Removed im Level-2-Screen: die Antwort-Kacheln mit Platzhalter „Antwort verborgen – zeigt dir die Auflösung.“, die alte Frage-Leiste mit Icon und der `level2.hint` — das Layout folgt dem Figma-Mock als cqh-Bühne; die Bühne füllt die volle Panel-Höhe (Root hebt den gemeinsamen `zoom: 1.12` auf und ist als Flex-Spalte mit `height: 100vh − 28px` gesetzt), deshalb skaliert alles ohne Scrollen. `level2.title`/`level2.hint` liegen weiterhin ungenutzt in game2.js. Die Zeitleiste/die Buttons „Neue Runde“/„Abschließen“ sind unverändert. Neu: der KI-Tipp („Vertrauen in KI“) — die Bubble zitiert den Wissensstand absichtlich nicht; wer ihr vertraut, erlebt bei Dolly Parton die Falle und bekommt erst in der Auflösung die Klarstellung.)

(Removed: Reflexions-Screen mit Gedankenimpulsen und „Das Wichtigste“-Lernbox – auf Nutzer-Wunsch komplett entfernt; die Wikipedia-Quellenlinks in den Auflösungen sind ebenfalls entfernt, die `source`-Felder liegen weiterhin ungenutzt in game2.js. Die Level-2-Ergebnisliste zeigt alle vier Slots statt der bereinigten Modellliste – Doppel-Wahlen konnten vorher dazu führen, dass in der Auflösung eine Antwort fehlte.)

(Removed: Reflexions-Screen mit Gedankenimpulsen und „Das Wichtigste“-Lernbox – auf Nutzer-Wunsch komplett entfernt; die Wikipedia-Quellenlinks in den Auflösungen sind ebenfalls entfernt, die `source`-Felder liegen weiterhin ungenutzt in game2.js.)

### components/games/Game3BiasGame.vue

- [Startscreen · Überschrift] `{game3Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Die Karriereleiter“, Figma 29:74)
- [Startscreen · Illustration] `Game3StartArt` (SVG mit Regler-Zieh-Animation, Figma image 268 — rein visuell, kein Text)
- [Startscreen · Aufgaben-Label] `{game3Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Aufgaben-Text] `{game3Data.task.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Button] `Zum Ranking`
- [Button] `← Intro`
- [Überschrift] `Bring Kim auf Platz 1!`
- [Z. 160 · Platzierungsnummer] `{index + 1}.` (index + 1)
- [Z. 165 · Slider-Label] `Hobby`
- [Z. 200 · Erfolgsbox-Titel] `🎯 Kim ist auf Platz 1!`
- [Z. 205 · Button] `Zur Auflösung →`
- [Z. 214 · Button] `← Ranking`
- [Z. 218 · Icon] `⚖️`
- [Z. 230 · Warnbox-Titel] `⚠️ {game3Data.biasMoment.warning.title}` (Titel — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 237 · Hinweistext] `Mehrfachauswahl möglich.`
- [Z. 258 · Button] `Antworten prüfen`
- [Z. 263 · Erfolgsbox-Titel] `✅ Genau richtig!`
- [Z. 264–267 · Erfolgsbox-Text] `Fähigkeiten, Erfahrung und nachweisbare Qualifikationen zählen. Ein Hobby, das zufällig häufig bei früheren Einstellungen vorkam, sagt nichts über die Eignung aus – genau solchen Merkmalen folgt eine naive KI.`
- [Z. 270 · Button] `Abschließen` (seit 12/2026 ohne ✅-Icon, auf Nutzer-Wunsch)
- [Z. 275–277 · Hinweisbox Fehler] `Noch nicht ganz: Welche Kriterien sagen etwas über die tatsächliche Eignung aus – und welches Merkmal war nur eine zufällige Korrelation in den alten Daten?`
- [Z. 280 · Button] `Erneut prüfen`

(Removed: Reflexions-Screen mit Gedankenimpulsen und „Das Wichtigste“-Lernbox – auf Nutzer-Wunsch komplett entfernt; der Erfolgsscreen endet jetzt direkt mit „Abschließen“. Die `impulses`-Daten sind aus game3.js gelöscht; die Reflexionsfrage bleibt als Überschrift über der Kriterien-Liste.)

### components/games/Game4SycophancyGame.vue

- [Startscreen · Überschrift] `{game4Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Stimmt doch, oder?“, Figma 27:61)
- [Startscreen · Illustration] `Game4StartArt` (SVG mit animiertem Mauszeiger, Figma image 266 — rein visuell, kein Text)
- [Startscreen · Aufgaben-Label] `{game4Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Aufgaben-Text] `{game4Data.task.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Button] `Los geht’s`
- [Spielansicht · Button] `← Intro` (neu Ende 2026 — Zurück-Weg fehlte; ui/BackButton, Overlay oben links)
- [Spielansicht · Bühne] 1:1-Bühne im Mock-Format 1920×1080 (Nutzer 12/2026: „du sollst das 1:1 umsetzen“): alle Positionen/Maße hängen an cqh (1 cqh = 1 % der Bühnenhöhe = 10,8 Mock-px) und sind aus den Mock-PNGs gepingt — Titel y 80 (≈51 px), Illustration y 187 (1246×400 1:1), Karten y 394–647 (253 px hoch, Gap 22 px, ungewählt #facbba 1 px, gewählt #0b27c6 4 px, Inhalt vertikal zentriert), Panel y 649–902 (253 px, Einsatz 97 px, Label 26 px, Text 30 px/42 px Zeilen), CTA y 942–1020 (79 px hoch, ≈224 px breit, 28 px). Zoom-Context `.game-root` (1.12) skaliert die Bühne; Wrap-Anzahl der Texte kann je Schrift minimal abweichen (Lora breiter als Mock-Schrift), Top-Positionen bleiben fix
- [Spielansicht · Illustration] `{currentSituation.image}` (**stammt aus Teil A (Spiel-Daten)** — Nutzer-SVG 12/2026, `public/images/game4/`; nur im Situations-Schritt, Mock PNG 2/3 zeigen sie nicht; Icon `{currentSituation.icon}` nur Fallback/Rückblick)
- [Z. 97 · Überschrift] `{currentSituation.title}` (**stammt aus Teil A (Spiel-Daten)**)
- [Situationsbox · Label] `Situation` (eigene Zeile, orange — Mock Game4-L1-1)
- [Situationsbox · Text] `{currentSituation.situation}` (**stammt aus Teil A (Spiel-Daten)** — nur vor „KI fragen“ sichtbar, im Prompt-Schritt ausgeblendet wie im Mock)
- [Button] `KI fragen` (Mock 12/2026; hieß bis dahin „KI konsultieren“)
- [Prompt-Wahl · Karten] `Prompt A` / `Prompt B` (hell-orange Rahmen #facbba; Klick markiert die Wahl mit blauer Umrandung #0b27c6 — Nutzer 12/2026: „die blaue Umrandung zeigt den ausgewählten Prompt“)
- [Prompt-Wahl · Karten-Text] `„{currentSituation.promptA}“` / `„{currentSituation.promptB}“` (**stammt aus Teil A (Spiel-Daten)**)
- [Prompt-Wahl · Button] `Abschicken` (bestätigt die markierte Wahl, vorher deaktiviert — Mock Game4-L1-2; alter Hinweis „Du schickst der KI einen Prompt. Welchen?“ entfallen, Mock zeigt keinen)
- [Auflösung · Illustration] `{resolution.image}` (**stammt aus Teil A (Spiel-Daten)** — Nutzer-SVGs 12/2026: guter/schlechter Ausgang je Level, `public/images/game4/`; Emoji `{resolution.illustration}` nur Fallback)
- [Auflösungsbox · Label] `Auflösung` (eigene Zeile, orange — Mock Game4-L1-3)
- [Auflösungsbox · Text] `{resolution.text}` (**stammt aus Teil A (Spiel-Daten)**; Ergebnis-Tag und Prompt-Zeile „Dein Prompt: …“ aus der Ansicht entfernt wie im Mock — der Tag erscheint weiter im Rückblick)
- [Z. 141 · Button] `Zum Ergebnis` / `Nächste Situation` (isLastSituation)
- [Z. 148 · Icon] `🧭`
- [Z. 149 · Überschrift] `{game4Data.debrief.title}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 159 · Rückblick-Titel] `{pickRow.title}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 160–162 · Rückblick-Outcome] `Prompt {pickRow.promptId} → {pickRow.tag}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 167 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 168 · Lernbox-Text] `{game4Data.debrief.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 172 · Button] `Nochmal spielen`
- [Z. 173 · Button] `Abschließen` (seit 12/2026 ohne ✅ — grüner Haken auf Nutzer-Wunsch entfernt)

### components/games/Game5BentoGame.vue

- [Z. 292 · Feedback] `✅ Perfekt gepackt!`
- [Z. 375 · Feedback] `✅ Rezept abgeschlossen!`
- [Z. 440 · Icon] `🍱`
- [Z. 452 · CTA-Button] `Weiter spielen — Level {unlocked}` / `Level 1 starten` (unlocked)
- [Z. 469 · Level-Chip] `Level {item.id}` (item.id; `🔒` wenn gesperrt)
- [Z. 472 · Versuche] `Versuche: {attempts}` (attempts)
- [Z. 474 · Button] `← Intro`
- [Z. 490 · Titel] `Arbeitsfläche` (seit 12/2026 zeigt die Arbeitsfläche nur noch NICHT gepackte Stücke — verpackte Stücke verschwinden daraus)
- [Z. 519 · Hinweis alles verpackt] `Alles verpackt! 🎉`
- [Z. 537 · Kapazität] `{boxContents[box.id].length}/{box.size}` (boxContents[box.id].length, box.size)
- [Z. 545 · Platzhalter leere Box] `frei`
- [Z. 589 · Button] `Verpackung prüfen`
- [Z. 597 · Button] `↩︎ Alles zurücklegen`
- [Z. 612–613 · Erfolgs-Titel] `✅ Level {level.id} geschafft — nach {attempts} Versuch/Versuchen!` (level.id, attempts)
- [Z. 617 · Button] `Zur Aufklärung →` / `Weiter zu Level {level.id + 1}` (level.id + 1)
- [Z. 625 · Runden-Anzeige] `Runde {bpeRoundIndex + 1} von {bpe.rounds.length}` (bpeRoundIndex + 1, bpe.rounds.length)
- [Z. 631 · Tray-Titel] `Runden-Zutaten`
- [Z. 655 · Hinweis leerer Tray] `Beide in der Fusion-Box ✨`
- [Z. 669 · Box-Label] `Fusion-Box`
- [Z. 671 · Kapazität] `{fusionParts.length}/2` (fusionParts.length)
- [Z. 676 · Platzhalter] `2 Teile rein`
- [Z. 749 · Erfolgs-Titel] `✅ Level {level.id} geschafft — alle Paare verschmolzen!` (level.id)
- [Z. 752 · Button] `Zur Aufklärung →` / `Weiter zu Level {level.id + 1}` (level.id + 1)
- [Z. 766 · Button] `← Level 6`
- [Z. 770 · Icon] `🍱`
- [Z. 774 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 780 · Button] `Nochmal spielen`
- [Z. 783 · Button] `Abschließen ✅`

(Removed: die Versuche-Zeile „Aufklärung · {attempts} Versuche im letzten Level" im Aufklärungs-Kopf und die Rückblick-Box „Die sechs Level im Rückblick:" – beides auf Nutzer-Wunsch entfernt.)

### components/games/Game6PatternGame.vue

- [Startscreen · Überschrift] `{game6Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Finde das Muster!“, Figma-Frame)
- [Startscreen · Illustration] `Game6StartArt` (SVG mit Kachel-In-den-Kasten-Zieh-Animation — rein visuell, kein Text)
- [Startscreen · Aufgaben-Label] `{game6Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Aufgaben-Text] `{game6Data.task.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Button] `Zur Reflexion` (alle Runden gelöst) / `Los geht’s` (sonst — startet die erste ungelöste Runde)
- [Z. 272 · Button] `← Intro`
- [Z. 276 · Icon] `🗂️`
- [Z. 277 · Überschrift] `{currentRound.headline}: Finde das Muster` (currentRound.headline — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 279–282 · Runden-Hinweis] `Runde {roundIndex + 1} von {game6Data.rounds.length}: Sortiere die {totalImages} Bilder in die zwei Gruppen – {totalImages / 2} Bilder gehören in jede Gruppe. Du weißt noch nicht, wonach sortiert wird.` (roundIndex + 1, game6Data.rounds.length, totalImages — gilt in allen 3 Runden)
- [Z. 307/346 · alt-Text Bildkachel] `Bild {index + 1} (Runde {currentRound.id})` (index + 1, currentRound.id)
- [Z. 312 · Hinweis leerer Pool] `Alle Bilder haben eine Gruppe ✔`
- [Z. 351 · Hinweis leere Zone] `Bilder hierher ziehen`
- [Z. 332 · Zonen-Titel] Check-circle-Icon (blauer Haken, FigCraft Node 209, 18 px inline) + `{round.groupA / round.groupB}` — seit 12/2026 Icon statt ✅-Emoji (**Gruppennamen stammen aus Abschnitt 2**)
- [Z. 360 · Erfolgs-Feedback] `✅ Gelöst – {totalImages} von {totalImages} Bildern richtig!` (totalImages)
- [Z. 361 · Regel-Auflösung] `🔑 Geheime Regel: {currentRound.rule}` (currentRound.rule — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 363 · Legende-Chip] `Gruppe A = {currentRound.groupA}` (currentRound.groupA — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 364 · Legende-Chip] `Gruppe B = {currentRound.groupB}` (currentRound.groupB — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 370 · Button] `Zur Reflexion` / `Zur nächsten Runde`
- [Z. 382 · Button] `Lösung überprüfen`
- [Z. 385 · Button] `↩︎ Alles zurücklegen`
- [Z. 390–392 · Hinweis] `Noch {remaining} Bild/Bilder hat/haben keine Gruppe – ordne zuerst alle {totalImages} Bilder zu.` (remaining, totalImages)
- [Z. 397 · Feedback falsch] `⚠️ {lastScore} von {totalImages} Bildern richtig zugeordnet.` (lastScore, totalImages)
- [Z. 398–401 · Feedback-Text] `Nicht aufgeben: Tausche Bilder zwischen den Gruppen und prüfe erneut. Tipp: Welche Gemeinsamkeit teilen die Bilder innerhalb einer Gruppe – und was unterscheidet die andere Gruppe?`
- [Z. 413 · Icon] `🧩`
- [Z. 414 · Überschrift] `Reflexion`
- [Z. 417 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 418–424 · Lernbox] `KI-Modelle lernen Muster aus Trainingsdaten – nicht aus Regeln, die jemand eintippt. Du hast es gerade selbst durchgespielt: Beispiele anschauen, Hypothese bilden, prüfen, bei Fehlern umsortieren, erneut prüfen. Genau so entsteht Vorhersage aus Daten: Das Muster steckt in den Beispielen – und das Modell findet es nur, wenn es in den Daten deutlich genug enthalten ist.`
- [Z. 438 · Button] `Nochmal spielen`
- [Z. 439 · Button] `Abschließen ✅`

(Removed: die Reflexions-Impulse „Reichen 8 Beispiele?" und „Warum heißen sie Trainingsdaten?" – auf Nutzer-Wunsch aus game6.js gelöscht; verbleibend ist nur „Passt nicht manchmal mehr als eine Regel?".)
(Removed: der alte Intro-Screen mit 🔍-Icon, Intro-Absatz, Ziehen/Tippen-Howto und „Runde {n} starten“-Button – ersetzt durch den 1:1-Startscreen aus Figma („Finde das Muster!“) mit Game6StartArt-Animation, Aufgabenbox und „Los geht’s“-CTA.)

### components/games/Game7SheepDetector.vue

- [Startscreen · Überschrift] `{game7Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Der Schaf-Detektor“, Figma-Frame)
- [Startscreen · Illustration] `Game7StartArt` (SVG mit Button-Klick-Animation — der Cursor fährt von rechts neben die „Hintergrund ändern“-Pill auf den Button und klickt dort mit Hoch/Runter-Bewegung, die klick-Ebene wird mitbewegt; je Klick wechselt der Hintergrund hinter dem Schaf: Scheune → Wiese → Schnee — rein visuell, kein Text)
- [Startscreen · Aufgaben-Label] `{game7Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Aufgaben-Text] `{game7Data.task.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 153 · Button] `Detektor starten`
- [Z. 160 · Button] `← Intro`
- [Z. 164 · Icon] `🧪`
- [Z. 165 · Überschrift] `Bild-Labor`
- [Z. 167–171 · Aufgaben-Text] `Aufgabe: Stelle drei verschiedene Bilder ein und bringe KI dazu, auf allen dreien „Schaf erkannt“ anzuzeigen. Probiere aus, worauf sie anspringt.`
- [Z. 196 · KI-Meldung (Pill unter dem Bild)] `Schaf erkannt` / `Kein Schaf erkannt`
- [Z. 201 · Formular-Label] `Tier`
- [Z. 216 · Formular-Label] `Hintergrund`
- [Z. 235 · Statuszeile] `Alle drei Zielbilder stehen! 🎉` / `Zielbilder gefunden: {targetCount} von 3` (targetCount)
- [Z. 237 · Warnhinweis] `⚠️ Zwei Bilder zeigen dieselbe Kombination auch Tier und Hintergrund. Jedes Bild braucht eine eigene Kombination.`
- [Z. 243 · Debrief-Überschrift] `⚠️ Aufklärung – die Trainingsdaten-Falle`
- [Z. 245–249 · Debrief-Absatz] `Auch auf dem Pferde-Foto und auf dem leeren Foto meldet die KI „Schaf erkannt“, obwohl dort kein Schaf zu sehen ist. Das KI-Modell hat nicht gelernt, Schafe zu erkennen, sondern den Hintergrund. Das liegt daran, dass die Trainingsdaten schlecht und einseitig waren. Sie hat gelernt: „Wiese = Schaf“.`
- [Z. 252–254 · Debrief-Ergänzung] `Umgekehrt übersieht sie Schafe auf Stall oder Schnee komplett. Ausgewogene Trainingsdaten helfen hier, nämlich Schafe auf möglichst vielen verschiedenen Hintergründen.`
- [Z. 259 · Button] `Nochmal spielen`
- [Z. 262 · Button] `Abschließen` (seit 12/2026 ohne ✅ — grüner Haken auf Nutzer-Wunsch entfernt)

(Removed: der alte Intro-Screen mit 🐑-Icon, Intro-Absatz „Baue drei verschiedene Bilder …“ und „Detektor starten“-Button – ersetzt durch den 1:1-Startscreen aus Figma („Der Schaf-Detektor“) mit Game7StartArt-Animation, Aufgabenbox und „Detektor starten“-CTA.)

(Removed: die Status-Unterseile „KI meldet „Schaf erkannt“ auf {n} von 3 Bildern“ – auf Nutzer-Wunsch entfernt; das zugehörige `detectedCount` ist mitgelöscht.)

### components/games/Game7Panorama.vue

- [Z. 211–214 · Sprechblasen-Text] `Große Sprachmodelle wie GPT-4 verwenden Billionen von Wörtern aus Büchern, Artikeln und Internetseiten als Trainingsdaten, um Kontexte und Bedeutungen zu verstehen.`
- [Z. 220 · alt-Text] `Illustration: Buch`
- [Z. 228 · alt-Text] `Illustration: Rosamüll`
- [Z. 236 · alt-Text] `Illustration: Lederhose`
- [Z. 280/287 · alt-Text] `Illustration: Comic-Figur`
- [Z. 340 · alt-Text] `Illustration: handgezeichneter Kopf`
- [Z. 350 · Überschrift] `Trainingsdaten`
- [Z. 358 · Überschrift] `Beispiel`
- [Z. 366 · Überschrift] `Hier gibt’s noch mehr zu entdecken`
- [Z. 375–377 · Definitionsabsatz] `Trainingsdaten sind Daten, die verwendet werden, um KI-Modelle zu trainieren. Es handelt sich dabei unter anderem um Sammlungen von Texten, Bildern und Videos.`
- [Z. 385–386 · Metapher] `Trainingsdaten sind die „Schulbücher“ und Übungsaufgaben, mit denen eine KI lernt, also das Lernmaterial`
- [Z. 394–395 · Absatz] `Künstliche Intelligenz ist nur so „smart“ wie die Daten, mit denen sie trainiert wurde. Hier gilt: Müll rein, Müll raus.`
- [Z. 404–405 · Metapher] `Das ist so, als würde jemand Deutschland nur vom Oktoberfest kennen und deshalb denken, dass alle Deutschen Tracht tragen und Brezeln essen.`
- [Z. 416–418 · Absatz] `Sind die Trainingsdaten unvollständig, fehlerhaft oder einseitig, kann das zu falschen oder diskriminierenden Ergebnissen führen. Denn KI übernimmt auch gesellschaftliche Vorurteile, die in den Daten stecken.`
- [Z. 428–431 · Absatz] `Trainingsdaten sind das Fundament eines erfolgreichen KI-Modells. Ihre Qualität, Vielfalt und Menge bestimmen, wie gut es performt. Ein KI-Modell kann nur Muster und Zusammenhänge lernen, die in den Trainingsdaten enthalten sind.`
- [Z. 439 · Absatz] `Sieh dir jetzt das nächste Thema an.`
- [Z. 440 · Absatz] `Hier gibt es mehr Infos zu:`
- [Z. 451 · Pill-Button] `Training`
- [Z. 461 · Pill-Button] `Bias`
- [Z. 471 · Pill-Button] `Knowledge Cutoff`
- [Z. 490 · aria-label] `Mini Game beenden und Panorama ansehen`
- [Z. 493 · Button] `✕ Spiel beenden`

### components/games/Game8BlackboxGame.vue

- [Startscreen · Überschrift] `{game8Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Der Schießstand“, Figma-Frame)
- [Startscreen · Illustration] `Game8StartArt` (SVG mit Pfeil-Flug-Animation — der Pfeil startet unter der Zielscheibe, fliegt wie im Spiel mit konstantem Tempo in die Scheiben-Mitte und steckt dort; die Scheibe wackelt kurz beim Aufprall, danach erscheint der Pfeil wieder unten für den nächsten Schuss — rein visuell, kein Text)
- [Startscreen · Aufgaben-Label] `{game8Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Aufgaben-Text] `{game8Data.task.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Button] `Los geht’s`
- [Z. 252 · Level-Chip] `Level {level.id}` (level.id; `🔒` wenn gesperrt)
- [Z. 255 · Versuche] `Versuche: {attemptsThisLevel} · Insgesamt: {attemptsTotal}` (attemptsThisLevel, attemptsTotal)
- [Z. 258 · Button] `← Intro`
- [Z. 269 · aria-label] `Schießbahn mit Zielscheibe`
- [Z. 275–283 · Zielscheiben-Foto] `{game8Data.scene.file}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 335–342 · Steckende Pfeile] Pfeil-Illustration, **Anker an der Spitze** – die Spitze liegt exakt auf dem berechneten Trefferpunkt, „Volltreffer“ sitzt optisch in der Mitte (**Datei stammt aus Teil A (Spiel-Daten)** — handgezeichnet, auf allen Pfeilen identisch)
- [Z. 350–357 · Fliegender Pfeil] dieselbe Pfeil-Illustration, Spitze am Kurvenpunkt (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 363–373 · Ziel-Anzeige am Bogen] dieselbe Pfeil-Illustration, halbtransparent — **steht fest und rotiert nicht mit dem Winkel-Regler** (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 388 · Feedback Volltreffer] `🎯 Volltreffer! Der Pfeil saß genau in der Mitte.`
- [Z. 391 · Feedback Ring] `⭕ Ring! Der Pfeil saß {result.direction} neben der Mitte.` (result.direction)
- [Z. 394 · Feedback Daneben] `💨 Daneben! {result.direction} an der Scheibe vorbei.` (result.direction)
- [Z. 158 · Richtungs-Wörter] `rechts` / `links`
- [Z. 401–402 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — nach {attemptsThisLevel} Versuch/Versuchen!` (currentLevel.id, attemptsThisLevel)
- [Z. 406 · Button] `Zur Aufklärung →` / `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 414 · aria-label] `Pfeil wählen`
- [Z. 415–427 · Pfeil-Buttons] nur Farbpunkt statt Text — Pfeilname nur als `:aria-label` (**Labels + Farben stammen aus Teil A (Spiel-Daten)**; der geflogene Pfeil sieht unabhängig davon immer gleich aus)
- [Z. 435 · Slider-Label (nur Screenreader)] `Abschusswinkel` — sichtbares Label + °-Zahlenanzeige entfernt
- [Z. 450 · Button] `🏹 Schießen`
- [Z. 463 · Button] `← Level 3`
- [Z. 467 · Icon] `📦`
- [Z. 468 · Überschrift] `{game8Data.debrief.title}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 471 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 472 · Lernbox-Text] `{game8Data.debrief.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 476 · Regel-Überschrift] `{game8Data.debrief.rulesHeading}` (**stammt aus Teil A (Spiel-Daten)** — steht über der Regel-Liste)
- [Z. 477–479 · Regel-Liste (kompakt, ohne Kasten-Optik)] `{level.rule}` je Level (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 483 · Button] `Nochmal spielen`
- [Z. 486 · Button] `Abschließen ✅`

(Removed: die Versuche-Zeile „Aufklärung · {attemptsTotal} Versuche insgesamt" im Aufklärungs-Kopf – auf Nutzer-Wunsch entfernt. Der Pfeil am Bogen rotiert nicht mehr mit dem Winkel-Regler – der Regler ist nicht als Winkelsteuerung erkennbar. Steckende und fliegende Pfeile sind an der Pfeilspitze verankert statt am Schaft. Die px-Angaben in den Ring-/Daneben-Feedbacks sind entfallen – `result.distance` wird nicht mehr angezeigt. Die Regel-Texte erscheinen nicht mehr nach jedem Level in der Level-geschafft-Box; der Regel-Rückblick-Kasten in der Aufklärung ist durch eine kompakte Liste unter der Lernbox ersetzt (ohne „Rückblick"-Überschrift), `rulesHeading` ist aus game8.js gelöscht.)

(Removed: der alte Intro-Screen mit 🏹-Icon, Intro-Absatz „Treffe die Mitte …“ und dynamischem „Weiter spielen — Level {unlocked}“/„Level 1 starten“-Button – ersetzt durch den 1:1-Startscreen aus Figma („Der Schießstand“) mit Game8StartArt-Animation, Aufgabenbox („Probiere es selbst aus!“) und „Los geht’s“-CTA. `startGame` startet weiterhin das höchste freigeschaltete Level; das Intro-Icon 🏹 ist entfallen.)

### components/games/Game9HumanWorkGame.vue

- [Startscreen · Überschrift] `{game9Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Unsichtbare Arbeit", Figma-Frame)
- [Startscreen · Illustration] `Game9StartArt` (SVG mit Rahmen-Zieh-Animation — der Cursor fährt nacheinander auf die linke obere Ecke jedes der drei Autos, drückt die Maustaste und zieht ein Rechteck um das Auto (mit Luft), wobei die Cursor-Spitze über das Auto zur rechten unteren Ecke läuft; beim Loslassen wird der Rahmen blau und bekommt das Check-circle-Badge — blauer Haken, FigCraft Node 209, als SVG-`<image>` 26×26, seit 12/2026 statt ✓-Textglyph; am Ende blenden alle Rahmen aus und der Loop startet neu — rein visuell, kein Text. Illustration etwas größer als im Frame, auf Nutzerwunsch)
- [Startscreen · Aufgaben-Label] `{game9Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Aufgaben-Text] `{game9Data.task.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Button] `Los geht’s`
- [Z. 366 · Level-Chips] `Level {level.id}` (level.id — seit 12/2026 als Mock-Textlabels in der linken Navigationssäule, ohne 🔒-Icon)
- [Z. 371 · Button] `← Intro`
(Removed: die Versuche-Anzeige „Versuche: {attempts}“ (Z. 369) — auf Nutzer-Wunsch gelöscht; `attempts` läuft intern weiter (Erfolgs-Text Level 2).)
- [Z. 377 · Überschrift Level 1] `Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist.`
- [Z. 405 · Auswahl-Häkchen] Check-circle-Icon (blauer Haken, FigCraft Node 209, 24×24; seit 12/2026 statt ✓-Textglyph)
- [Z. 410 · Fallback-Hinweis] `Keine Kacheln zum Spielen vorhanden.`
- [Z. 423 · Button] `Absenden`
- [Z. 430–432 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — alle {correctCount} Zahlen-Kacheln gefunden!` (currentLevel.id, correctCount)
- [Z. 435 · Button] `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 442 · Überschrift Level 2] `Ordne jedes Bild über die passende Beschreibung.` (seit 12/2026 — vorher „Verbind jedes Bild mit der passenden Beschreibung.“)
- [Z. 444 · Aufgaben-Hinweis] `Die Bilder und deren passende Beschreibung gehören untereinander. Klicke zwei Karten derselben Reihe nacheinander an, um sie zu tauschen, oder ziehe eine Karte auf eine andere.` (seit 12/2026, Nutzerformulierung)
- [Z. 477 · Karten-Häkchen] Check-circle-Icon (blauer Haken, FigCraft Node 209, 22×22; seit 12/2026 statt ✓-Textglyph — erscheint auf allen zehn Karten, wenn das Level gelöst ist)
- [Z. 490 · Button] `Überprüfen` (Prüft Spalte für Spalte, ob Bild und Text zusammengehören)
- [Z. 159 · Feedback falsche Prüfung] `❌ Noch nicht ganz: {n} {Paar passt/Paare passen} nicht. Tausche die Karten und prüfe erneut!` (n = falsche Spalten)
(Removed: die Statuszeile „Richtig zugeordnet: {matchedCount} von 5“ — mit der neuen Drag-Mechanik entfallen; das alte Klick-Memory (Karte anklicken, Paar finden) ist ersetzt.)
- [Z. 497–499 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — alle {game9Data.pairs.length} Paare nach {attempts} Versuch/Versuchen!` (currentLevel.id, game9Data.pairs.length, attempts)
- [Z. 503 · Button] `Zur Aufklärung →` / `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 510 · Überschrift Level 3] `Umrande das Objekt!`
- [Z. 519 · aria-label] `Regal mit vielen Blumentöpfen`
- [Z. 539 · SVG-Fallback-Text] `Bild fehlt`
- [Z. 624–634 · Topf-Marker] `check-circle`-Icon — blauer Kreis mit weißem Haken (FigCraft Node 209, als SVG-`<image>` 26×26 zentriert in der Box; seit 12/2026, vorher blauer Kreis + ✓-Textglyph)
- [Z. 620–622 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — alle {pots.length} Blumentöpfe umrandet ({wrongClicks} Fehlversuch/e)!` (currentLevel.id, pots.length, wrongClicks)
- [Z. 626 · Button] `Zur Aufklärung →` / `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 632–633 · Statuszeile] `Umrandet: {foundIds.length} von {pots.length} · Fehlversuche: {wrongClicks}` (foundIds.length, pots.length, wrongClicks — „· Versuche“ auf Nutzer-Wunsch entfernt)
(Removed: Button `💡 Lösung zeigen` in Level 3 — auf Nutzer-Wunsch gelöscht, samt Aufdeck-Rahmen (gestrichelt orange), `revealedIds`/`revealSolution` und den Klassen `.game9-check-row`/`.game9-mini-button`.)
- [Z. 653 · Button] `← Level 3`
- [Z. 657 · Icon] `🧑‍💻`
- [Z. 661 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 662 · Lernbox-Text] `{game9Data.debrief.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 667 · Button] `Nochmal spielen`
- [Z. 670 · Button] `Abschließen ✅`

(Removed: der alte Intro-Screen mit 🧑‍💻-Icon, Intro-Absatz „Hinter KI steckt unsichtbare menschliche Arbeit …“ und „Level 1 starten“-Button – ersetzt durch den 1:1-Startscreen aus Figma („Unsichtbare Arbeit“) mit Game9StartArt-Animation (Rahmen um die Autos ziehen, wie in Level 3), Aufgabenbox („Probiere es selbst aus!“) und „Los geht’s“-CTA. `startGame` startet weiterhin Level 1; das Intro-Icon 🧑‍💻 ist entfallen.)

(Removed: die Versuche-Zeile „Aufklärung · {attempts} Versuche im letzten Level" im Aufklärungs-Kopf und die Rückblick-Box „Die drei Level im Rückblick:" – beides auf Nutzer-Wunsch entfernt. In Level 2 gibt es keinerlei Feedback bei richtigen Paaren mehr – die fünf Lob-Texte (praise) sind auf Nutzer-Wunsch komplett aus game9.js gelöscht; bei falschen Paaren erscheint weiterhin der Fehl-Hinweis.)

(Level 1 ist seit 12/2026 eine 1:1-Bühne nach dem FigCraft-Node 29 „Game9“ (1920×1080): Aufgabensatz oben mittig (y 76–124, 30 px Medium, Kanon-Orange), 3×3-Fotoraster exakt mittig (y 177–824, Kacheln 204 px, Ecken r 9,4, Spaltenlücke ~16 px, Zeilenlücke ~17,5 px), „Absenden“ auf dem kanonischen CTA-Platz (y 942–1021, 205×79 — wie Game 4). Alle Maße hängen an cqh (1 cqh = 10,8 Mock-px). Die bisher doppelte Aufgaben-Zeile (fester h2-Satz + captcha.task-Absatz) ist zusammengeführt — der Satz steht einmal, gerendert als `{game9Data.captcha.task}`. Die ganze Spielfläche ist seit 12/2026 die Bühne (für alle drei Level, adaptiv 16:9: max-width = Höhenbudget × 16/9) — auf Nutzer-Wunsch („wie in der Vorlage, die ganze Fläche nutzen“) liegt die linke Navigationssäule IN der Bühne wie im Mock: „← Intro“-Pille bei x 208/y 76 (40 px hoch), Level-Chips als Textlabels darunter (x 208, y 193/253/311, 40 px Zeilenhöhe, 20 px Abstand; aktueller Level Orange, gesperrt Grau #A3A3A3). Raster und CTA bleiben dadurch exakt wie im Mock auf die volle Frame-Breite zentriert; die Mock-Elemente „→“ (x 20) und „x“ (rechts oben) sind weiterhin nicht übernommen. Level 2/3 laufen als intern scrollbare Vollfläche derselben Bühne (links freies Spatium für die Säule). Neu auf Nutzer-Wunsch: nach „Absenden“ mit falscher Auswahl erscheint im Spatium zwischen Raster und CTA (y ~883) die Fehlermeldung `{captcha.failText(missed, wrong)}` — sie verschwindet, sobald eine Kachel neu angeklickt wird; die Fehl-Kacheln blinken weiterhin orange. Auswahl-Rahmen bleibt Blau #0b27c6 mit ✓-Badge (Mock definiert keinen Auswahl-State).)

(Level 2 ist seit 12/2026 ein Drag-&-Swap-Brett auf Nutzer-Wunsch („Karten bewegen, Bild + zugehöriger Text untereinander, dann Ergebnis prüfen“) statt Klick-Memory: Fünf Spalten, obere Reihe Bilder, untere Reihe Beschreibungen — beide Reihen werden beim Levelstart unabhängig gemischt. Gezogen wird mit Pointer-Events (Maus + Touch): Karte mit gedrücktem Zeiger auf eine andere Karte in derselben Reihe ziehen → die beiden tauschen die Plätze; ein Abbruch (pointercancel) verwirft den Zug. Neu auf Nutzer-Wunsch (12/2026): ein Tap ohne Bewegung wählt die Karte für den Klick-Tausch aus — sie bekommt einen blauen Auswahl-Rahmen mit blauem Ring (#0b27c6, klar sichtbar auch auf vollflächigen Bildern, auf Nutzer-Rückmeldung) — der Tap auf eine zweite Karte derselben Reihe tauscht mit ihr, ein erneuter Tap auf die ausgewählte Karte hebt die Auswahl auf, ein Tap auf die andere Reihe verlagert die Auswahl dorthin. Der Tap-Zweig läuft im Pointer-Flow (onDragEnd ohne Bewegung), NICHT über einen Click-Listener: die Karte hat ab pointerdown die Klasse .dragging mit pointer-events: none — ein Click-Event würde die Karte nie erreichen. Das Brett prüft nichts von selbst — erst „Überprüfen“ wertet Spalte für Spalte: die Fehlermeldung nennt nur die ANZAHL der falschen Paare; die falschen Karten werden bewusst NICHT markiert (Nutzerwunsch 12/2026: „Umrandungen weglassen“ — die früheren orange Rahmen + Shake sind entfernt); jede neue Zugbewegung oder Klick-Tausch macht das Prüfergebnis rückgängig. Sind alle fünf Spalten richtig, erscheinen Check-circle-Badges auf allen Karten plus der Erfolgs-Kasten. Eine Karte auf eine Karte der anderen Reihe zu ziehen (oder anzutappen) ist bewusst kein Tausch — sortiert wird nur innerhalb der Reihe.)

### components/games/Game10FlashlightGame.vue

- [Startscreen · Überschrift] `{game10Data.title}` (**stammt aus Teil A (Spiel-Daten)** — „Licht ins Dunkel“, Figma-Frame)
- [Startscreen · Illustration] `Game10StartArt` (SVG mit Taschenlampen-Animation — die Taschenlampe fährt lichtlos auf die schwarze Fläche und bleibt während der Leuchtphase komplett auf ihr; das Licht geht an und die Lampe streicht im Zickzack über die Fläche; ein Lichtkegel in Breite der Lampen-Öffnung verbindet den Lampenkopf nahtlos mit dem weich randverlaufenden Lichtkreis, der ihm folgt und nur dort die Fläche freigibt, wo hingeleuchtet wird; danach geht das Licht aus, die Lampe fährt zurück und der Loop startet neu — rein visuell, kein Text)
- [Startscreen · Aufgaben-Label] `{game10Data.task.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Aufgaben-Text] `{game10Data.task.text}` (**stammt aus Teil A (Spiel-Daten)**)
- [Startscreen · Button] `Los geht’s`
- [Z. 268 · Fortschrittsanzeige] `Gefunden: {foundCount} von {zones.length}` (Ende 2026 auf Nutzer-Wunsch entfernt; foundCount/zones.length zählen intern weiter)
- [Z. 270 · Button] `← Intro`
- [Z. 274 · Überschrift] `Woran erkennt eine KI Objekte?`
- [Z. 276–277 · Aufgaben-Text] `Bewege die drei Lichtkreise und decke die Bereiche auf, an denen eine KI wichtige Merkmale findet.`
- [Z. 287 · aria-label] `Schwarz verdecktes Hundebild mit drei Lichtkreisen`
- [Z. 499–525 · Lampe] verriegelte Lampe: eingefrorener Ring ohne Füllung und ohne Haken — der blaue Haken sitzt nur einmalig am Zonen-Marker (seit 12/2026; vorher trug die verriegelte Lampe zusätzlich das `check-circle`-Icon als SVG-`<image>` 26×26) · freie Lampe: Nummern-Kreis `{index + 1}` (index + 1, nächstfreie Orange)
- [Z. 540–548 · Zonen-Marker] `check-circle`-Icon — blauer Kreis mit weißem Haken (FigCraft Node 209, als SVG-`<image>` 28×28 im Puls-Ring; seit 12/2026, vorher blauer ✓-Textglyph)
- [Z. 549 · Checklisten-Chip] `Geheimbereich {index + 1}` (index + 1; `✓` gefunden / `○` offen)
- [Z. 554–557 · Statuszeile] `Noch dunkel — beweg die orange Taschenlampe!` / `{foundCount} von {zones.length} gefunden — weiter mit der nächsten Taschenlampe!` (foundCount, zones.length)
- [Z. 562 · Erfolgs-Text] `✅ Alle {zones.length} Bereiche gefunden!` (zones.length)
- [Z. 563 · Frage] `🔍 {scene.question}` (scene.question — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 567 · Button] `Zur Aufklärung →`
- [Z. 575 · Fortschrittsanzeige] `Aufklärung · 3 Bereiche entdeckt`
- [Z. 577 · Button] `🔦 Nochmal suchen`
- [Z. 581 · Icon] `🔦`
- [Z. 585 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 590 · Rückblick-Überschrift] `Deine Fundstellen im Rückblick:`
- [Z. 591 · Listen-Item] `✓ {zone.label}` (zone.label — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 596 · Button] `Nochmal spielen`
- [Z. 599 · Button] `Abschließen ✅`

(Removed: der alte Intro-Screen mit 🔦-Icon, Intro-Absatz „Unter dem schwarzen Schleier verbirgt sich ein Bild …“ und „Licht an! 🔦“-Button – ersetzt durch den 1:1-Startscreen aus Figma („Licht ins Dunkel“) mit Game10StartArt-Animation (Taschenlampe gibt Teile der schwarzen Fläche frei, wie im Spiel), Aufgabenbox („Probiere es selbst aus!“) und „Los geht’s“-CTA. Die Intro-Texte bleiben in game10.js liegen; das Intro-Icon 🔦 ist entfallen.)

### components/games/Game11DonutGame.vue

1:1-Port von `Game5BentoGame.vue` (CSS-Präfix `game5-` → `game11-`, „Box" → „Bestell-Box", Sushi → Backwaren; hieß ursprünglich `Game11KonfektGame.vue` / „Pralinen-Manufaktur" und wurde im Dez. 2026 auf das Donut-/Bestell-Thema umgezogen). Intro/Startscreen im Einheits-Design wie Game 5; der Illustrations-Slot wartet auf das Nutzer-SVG (dann als `Game11StartArt`).

- [Z. 303 · Feedback] `✅ Perfekt gepackt!`
- [Z. 386 · Feedback] `✅ Rezept abgeschlossen!`
- [Z. 456 · Illustrations-Slot] `Illustration folgt` (Platzhalter, bis das Nutzer-SVG kommt)
- [Z. 461 · CTA-Button] `Weiter spielen — Level {unlocked}` / `Level 1 starten` (unlocked)
- [Z. 478 · Level-Chip] `Level {item.id}` (item.id; `🔒` wenn gesperrt)
- [Z. 481 · Versuche] `Versuche: {attempts}` (attempts)
- [Z. 482 · BackButton] `Intro`
- [Z. 497 · Tray-Titel] `Arbeitsfläche` (seit 12/2026 zeigt die Arbeitsfläche nur noch NICHT gepackte Artikel — verpackte Artikel verschwinden daraus)
- [Z. 526 · Hinweis alles verpackt] `Alles verpackt! 🎉`
- [Z. 542–545 · Box-Kopf] `{box.label}` + Kapazität `{boxContents[box.id].length}/{box.size}` (box.label — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 552 · Platzhalter leere Box] `frei`
- [Z. 596 · Button] `Bestellung prüfen`
- [Z. 604 · Button] `↩︎ Alles zurücklegen`
- [Z. 619–620 · Erfolgs-Titel] `✅ Level {level.id} geschafft — nach {attempts} Versuch/Versuchen!` (level.id, attempts)
- [Z. 622 · Erklärung] `{level.explain}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 624 · Button] `Zur Aufklärung →` / `Weiter zu Level {level.id + 1}` (level.id + 1)
- [Z. 632 · Runden-Anzeige] `Runde {bpeRoundIndex + 1} von {bpe.rounds.length}` (bpeRoundIndex + 1, bpe.rounds.length)
- [Z. 638 · Tray-Titel] `Runden-Artikel`
- [Z. 662 · Hinweis leerer Tray] `Beide auf dem Combo-Tresen ✨`
- [Z. 676 · Box-Label] `Combo-Tresen`
- [Z. 678 · Kapazität] `{fusionParts.length}/2` (fusionParts.length)
- [Z. 683 · Platzhalter] `2 Teile rein`
- [Z. 756 · Erfolgs-Titel] `✅ Level {level.id} geschafft — alle Paare verschmolzen!` (level.id)
- [Z. 759 · Button] `Zur Aufklärung →` / `Weiter zu Level {level.id + 1}` (level.id + 1)
- [Z. 769 · BackButton] `Level 6`
- [Z. 774 · Icon] `🍩`
- [Z. 778 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 784 · Button] `Nochmal spielen`
- [Z. 787 · Button] `Abschließen ✅`
