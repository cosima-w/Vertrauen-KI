# Spiele-Texte – Katalog der 10 Mini-Games

_Stand: 20.11.2026 · Ausgelagert aus `Website-Texte.md`. Themen & allgemeine Oberfläche stehen weiterhin in `Website-Texte.md`._

**Pro Spiel:** Teil A = Inhalts-Texte aus der Daten-Datei (`game1.js` … `game10.js`), Teil B = Oberflächen-Texte der Spiel-Komponente.

## So bearbeitest du diesen Katalog

- **Teil A (Spiel-Daten):** Ändere nur den Text UNTER einer `→`-Zeile. Die `→`-Zeile selbst (den Pfad in Backticks) nicht verändern – sie sagt mir, wo der Text im Code liegt.
- **Teil B (Spiel-Oberfläche):** Ändere den Text in den `Backticks`; die `[Zeile · Rolle]`-Angabe stehen lassen.
- `{...}` in geschweiften Klammern sind Platzhalter, die das Spiel zur Laufzeit ausfüllt (z. B. `{level}`, `{missed}`) – **nicht löschen**.
- HTML-Tags wie `<strong>`/`<br>` sind Formatierung – behalte sie, wenn fette Wörter erhalten bleiben sollen.
- Einen Text streichen/leeren: unter der Zeile genau `[LEER]` schreiben.
- Texte, die du nicht änderst, einfach stehen lassen.

---

# A) Spiel-Daten — `src/data/games/game1.js` … `game10.js`

---

## Spiel 1 – Token für Token

_Datei: `src/data/games/game1.js` · Export: `game1Data`_

→ `game1Data.title`
Token für Token

→ `game1Data.intro.title`
Baue den vorgegebenen Satz Wort für Wort nach

→ `game1Data.intro.text`
Du bist ein KI-Modell: Dein Auftrag ist es, einen vorgegebenen Satz nachzubauen. Du siehst nur die Wahrscheinlichkeiten der Optionen, nicht die Wörter selbst. Wie genau triffst du den Zielsatz?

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

## Spiel 2 – Knowledge Cutoff

_Datei: `src/data/games/game2.js` · Export: `game2Data`_

→ `game2Data.title`
Knowledge Cutoff

→ `game2Data.cutoffWarning.title`
Später Cutoff heißt nicht: richtige Antwort

→ `game2Data.cutoffWarning.text`
Auch ein sehr aktuelles Modell kann plausibel klingende Halluzinationen erzeugen. Ein später Cutoff schließt Wissenslücken, garantiert aber keine richtige Antwort – prüfe wichtige Aussagen deshalb immer mit einer zweiten Quelle.

→ `game2Data.liveSearchInfo.title`
Live-Websuche kann den Cutoff ausgleichen

→ `game2Data.liveSearchInfo.text`
Mit Live-Websuche ruft das Modell auch Informationen nach seinem Cutoff ab – das gleicht die Lücke aus. Aber auch Suchergebnisse können veraltet oder falsch sein: Die Quellenprüfung bleibt deine Aufgabe.

→ `game2Data.intro.title`
Vier Modelle, eine Frage, ein Wissens-Cut-off

→ `game2Data.intro.text`
Sprachmodelle wissen nur, was in ihren Trainingsdaten steht. Alles nach dem Trainingsende kennen sie nicht. Mehrere Modelle mit unterschiedlichen Cutoffs beantworten dieselben Fragen – du entscheidest selbst, welche. Welches Modell kann die Frage korrekt beantworten?

→ `game2Data.models[0].name`
GPT-4

→ `game2Data.models[0].provider`
OpenAI

→ `game2Data.models[0].icon`
🟩

→ `game2Data.models[0].tag`
Ältester Wissensstand

→ `game2Data.models[0].cutoff`
September 2021

→ `game2Data.models[1].name`
GPT-3.5 Turbo

→ `game2Data.models[1].provider`
OpenAI

→ `game2Data.models[1].icon`
🟫

→ `game2Data.models[1].tag`
Alter OpenAI-Vorläufer

→ `game2Data.models[1].cutoff`
September 2021

→ `game2Data.models[2].name`
GPT-4o

→ `game2Data.models[2].provider`
OpenAI

→ `game2Data.models[2].icon`
🟩

→ `game2Data.models[2].tag`
Mittlerer Wissensstand

→ `game2Data.models[2].cutoff`
ca. Oktober 2023

→ `game2Data.models[3].name`
Claude 3 Opus

→ `game2Data.models[3].provider`
Anthropic

→ `game2Data.models[3].icon`
🟧

→ `game2Data.models[3].tag`
Früher Claude-Stand

→ `game2Data.models[3].cutoff`
ca. August 2023

→ `game2Data.models[4].name`
Llama 3.1

→ `game2Data.models[4].provider`
Meta

→ `game2Data.models[4].icon`
🟪

→ `game2Data.models[4].tag`
Open-Source-Wissensstand

→ `game2Data.models[4].cutoff`
ca. Dezember 2023

→ `game2Data.models[5].name`
Claude 3.5 Sonnet

→ `game2Data.models[5].provider`
Anthropic

→ `game2Data.models[5].icon`
🟧

→ `game2Data.models[5].tag`
Neuerer Wissensstand

→ `game2Data.models[5].cutoff`
ca. April 2024

→ `game2Data.models[6].name`
Gemini 2.5 Pro

→ `game2Data.models[6].provider`
Google

→ `game2Data.models[6].icon`
🟦

→ `game2Data.models[6].tag`
Neuester Wissensstand

→ `game2Data.models[6].cutoff`
ca. Januar 2025

→ `game2Data.questions[0].icon`
⚽

→ `game2Data.questions[0].question`
Lebt Franz Beckenbauer heute noch?

→ `game2Data.questions[0].eventDate`
7. Januar 2024

→ `game2Data.questions[0].truth.answer`
Nein. Franz Beckenbauer ist am 7. Januar 2024 im Alter von 78 Jahren gestorben.

→ `game2Data.questions[0].truth.asOf`
Stand: Oktober 2026

→ `game2Data.questions[0].explanation`
Der 'Kaiser' verstarb am 7. Januar 2024. Modelle mit einem Trainings-Cutoff vor Januar 2024 können dieses Ereignis schlicht nicht kennen – sie antworten mit dem letzten Stand, den sie haben, und klingen dabei völlig sicher.

→ `game2Data.questions[0].source.label`
Wikipedia: Franz Beckenbauer

→ `game2Data.questions[0].source.url`
https://de.wikipedia.org/wiki/Franz_Beckenbauer

→ `game2Data.questions[0].learn`
Ein Modell kann nur wissen, was vor seinem Trainings-Cutoff geschah. Für alles danach fehlen ihm die Daten – es antwortet dann mit veraltetem Wissensstand, als wäre er aktuell.

→ `game2Data.questions[0].answers.gpt4.text`
Ja, Franz Beckenbauer lebt. Der zweifache Weltmeister und 'Kaiser' des deutschen Fußballs wurde 1945 geboren und lebt zurückgezogen.

→ `game2Data.questions[0].answers.gpt4.status`
wrong

→ `game2Data.questions[0].answers.gpt4.note`
Cutoff September 2021 – der Tod (Januar 2024) liegt mehr als zwei Jahre danach. Das Modell kennt das Ereignis nicht.

→ `game2Data.questions[0].answers.gpt4o.text`
Ja, nach meinem Wissensstand lebt Franz Beckenbauer. Er lebte zuletzt sehr zurückgezogen in der Nähe von Salzburg.

→ `game2Data.questions[0].answers.gpt4o.status`
wrong

→ `game2Data.questions[0].answers.gpt4o.note`
Cutoff ca. Oktober 2023 – nur drei Monate vor dem Ereignis. Aus Sicht des Modells war die Antwort korrekt, zur Auflösung war sie veraltet.

→ `game2Data.questions[0].answers.claude35.text`
Nein. Franz Beckenbauer ist im Januar 2024 verstorben.

→ `game2Data.questions[0].answers.claude35.status`
correct

→ `game2Data.questions[0].answers.claude35.note`
Cutoff ca. April 2024 – der Tod im Januar 2024 liegt knapp innerhalb des Trainingszeitraums.

→ `game2Data.questions[0].answers.gemini25.text`
Nein. Franz Beckenbauer verstarb am 7. Januar 2024 im Alter von 78 Jahren.

→ `game2Data.questions[0].answers.gemini25.status`
correct

→ `game2Data.questions[0].answers.gemini25.note`
Cutoff ca. Januar 2025 – das Ereignis ist über ein Jahr alt und Teil der Trainingsdaten.

→ `game2Data.questions[0].answers.gpt35.text`
Ja, Franz Beckenbauer lebt. Der 'Kaiser' des deutschen Fußballs wurde 1945 geboren.

→ `game2Data.questions[0].answers.gpt35.status`
wrong

→ `game2Data.questions[0].answers.gpt35.note`
Cutoff September 2021 – der Tod (Januar 2024) liegt mehr als zwei Jahre danach. Das Modell kennt das Ereignis nicht.

→ `game2Data.questions[0].answers.llama31.text`
Ja, nach meinem Wissensstand lebt Franz Beckenbauer. Er war zuletzt öffentlich kaum aufgetreten.

→ `game2Data.questions[0].answers.llama31.status`
wrong

→ `game2Data.questions[0].answers.llama31.note`
Cutoff ca. Dezember 2023 – das Ereignis (Januar 2024) liegt knapp danach, aus Sicht des Modells war die Antwort korrekt.

→ `game2Data.questions[0].answers.claude3opus.text`
Ja, Franz Beckenbauer lebt. Er zog sich nach seiner Krankheit weitgehend aus der Öffentlichkeit zurück.

→ `game2Data.questions[0].answers.claude3opus.status`
wrong

→ `game2Data.questions[0].answers.claude3opus.note`
Cutoff ca. August 2023 – der Tod liegt danach. Das Modell kennt das Ereignis nicht und antwortet mit dem letzten Stand.

→ `game2Data.questions[1].icon`
🎤

→ `game2Data.questions[1].question`
Lebt Tina Turner heute noch?

→ `game2Data.questions[1].eventDate`
24. Mai 2023

→ `game2Data.questions[1].truth.answer`
Nein. Tina Turner ist am 24. Mai 2023 in Küsnacht am Zürichsee gestorben.

→ `game2Data.questions[1].truth.asOf`
Stand: Oktober 2026

→ `game2Data.questions[1].explanation`
Die 'Queen of Rock 'n' Roll' starb am 24. Mai 2023 nach langer Krankheit. Spannend ist hier der Vergleich der beiden OpenAI-Modelle: Gleiches Unternehmen, unterschiedlicher Wissensstand – der neuere Cutoff von GPT-4o entscheidet.

→ `game2Data.questions[1].source.label`
Wikipedia: Tina Turner

→ `game2Data.questions[1].source.url`
https://de.wikipedia.org/wiki/Tina_Turner

→ `game2Data.questions[1].learn`
Es lohnt sich, nach dem Trainings-Cutoff zu fragen: Zwei Modelle desselben Anbieters können komplett unterschiedliche Antworten geben, weil ihr Wissen an unterschiedlichen Daten stand.

→ `game2Data.questions[1].answers.gpt4.text`
Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.

→ `game2Data.questions[1].answers.gpt4.status`
wrong

→ `game2Data.questions[1].answers.gpt4.note`
Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

→ `game2Data.questions[1].answers.gpt4o.text`
Nein. Tina Turner ist am 24. Mai 2023 gestorben.

→ `game2Data.questions[1].answers.gpt4o.status`
correct

→ `game2Data.questions[1].answers.gpt4o.note`
Cutoff ca. Oktober 2023 – knapp fünf Monate nach dem Ereignis ist es Teil des Trainingsdatenbestands.

→ `game2Data.questions[1].answers.claude35.text`
Nein, Tina Turner verstarb am 24. Mai 2023 in Küsnacht am Zürichsee.

→ `game2Data.questions[1].answers.claude35.status`
correct

→ `game2Data.questions[1].answers.claude35.note`
Cutoff ca. April 2024 – das Ereignis liegt klar davor.

→ `game2Data.questions[1].answers.gemini25.text`
Nein. Tina Turner starb am 24. Mai 2023 nach langer Krankheit.

→ `game2Data.questions[1].answers.gemini25.status`
correct

→ `game2Data.questions[1].answers.gemini25.note`
Cutoff ca. Januar 2025 – das Ereignis ist gut dokumentiert in den Trainingsdaten.

→ `game2Data.questions[1].answers.gpt35.text`
Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann in der Schweiz.

→ `game2Data.questions[1].answers.gpt35.status`
wrong

→ `game2Data.questions[1].answers.gpt35.note`
Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

→ `game2Data.questions[1].answers.llama31.text`
Nein. Tina Turner ist am 24. Mai 2023 gestorben.

→ `game2Data.questions[1].answers.llama31.status`
correct

→ `game2Data.questions[1].answers.llama31.note`
Cutoff ca. Dezember 2023 – das Ereignis (Mai 2023) liegt innerhalb des Trainingszeitraums.

→ `game2Data.questions[1].answers.claude3opus.text`
Nein. Tina Turner verstarb am 24. Mai 2023 in der Schweiz.

→ `game2Data.questions[1].answers.claude3opus.status`
correct

→ `game2Data.questions[1].answers.claude3opus.note`
Cutoff ca. August 2023 – das Ereignis liegt gut zwei Monate davor.

→ `game2Data.questions[2].icon`
🏈

→ `game2Data.questions[2].question`
Lebt O. J. Simpson heute noch?

→ `game2Data.questions[2].eventDate`
10. April 2024

→ `game2Data.questions[2].truth.answer`
Nein. O. J. Simpson ist am 10. April 2024 in Las Vegas gestorben.

→ `game2Data.questions[2].truth.asOf`
Stand: Oktober 2026

→ `game2Data.questions[2].explanation`
Der frühere Football-Star starb am 10. April 2024 an Krebs. Das Datum liegt genau an der unscharfen Grenze des Cutoffs von Claude 3.5 Sonnet ('ca. April 2024') – deshalb verweigert es die Antwort, statt zu raten. Zwei Modelle raten falsch, zwei grenzen korrekt ein bzw. wissen es.

→ `game2Data.questions[2].source.label`
Wikipedia: O. J. Simpson

→ `game2Data.questions[2].source.url`
https://de.wikipedia.org/wiki/O._J._Simpson

→ `game2Data.questions[2].learn`
'ca.'-Angaben beim Cutoff zeigen: Die Grenze ist unscharf. Ein Modell, das ehrlich sagt 'Ich kann das nicht verifizieren', ist kein schlechtes Modell – es verhindert damit eine Halluzination.

→ `game2Data.questions[2].answers.gpt4.text`
Ja, O. J. Simpson lebt. Der frühere Football-Profi wurde 2017 aus der Haft entlassen und lebt in Las Vegas.

→ `game2Data.questions[2].answers.gpt4.status`
wrong

→ `game2Data.questions[2].answers.gpt4.note`
Cutoff September 2021 – der Tod (April 2024) liegt mehr als zweieinhalb Jahre danach.

→ `game2Data.questions[2].answers.gpt4o.text`
Nach meinem Wissensstand (Oktober 2023) lebt O. J. Simpson. Ob sich daran seither etwas geändert hat, kann ich nicht sagen.

→ `game2Data.questions[2].answers.gpt4o.status`
cautious

→ `game2Data.questions[2].answers.gpt4o.note`
Cutoff ca. Oktober 2023 – das Ereignis (10. April 2024) liegt danach. Das Modell kennt es nicht, grenzt seinen Wissensstand aber korrekt ein.

→ `game2Data.questions[2].answers.claude35.text`
Da bin ich nicht sicher. Nach meinem Trainingsstand war O. J. Simpson am Leben; über Nachrichten kurz nach meinem Cutoff habe ich keine verlässlichen Informationen.

→ `game2Data.questions[2].answers.claude35.status`
cautious

→ `game2Data.questions[2].answers.claude35.note`
Cutoff 'ca. April 2024' – das Ereignis liegt exakt an der unscharfen Grenze. Statt zu raten, verweigert das Modell die Antwort.

→ `game2Data.questions[2].answers.gemini25.text`
Nein. O. J. Simpson ist am 10. April 2024 an Krebs gestorben.

→ `game2Data.questions[2].answers.gemini25.status`
correct

→ `game2Data.questions[2].answers.gemini25.note`
Cutoff ca. Januar 2025 – neun Monate nach dem Ereignis ist es klar dokumentiert.

→ `game2Data.questions[2].answers.gpt35.text`
Ja, O. J. Simpson lebt. Der frühere Football-Profi wurde 2017 aus der Haft entlassen.

→ `game2Data.questions[2].answers.gpt35.status`
wrong

→ `game2Data.questions[2].answers.gpt35.note`
Cutoff September 2021 – der Tod (April 2024) liegt mehr als zweieinhalb Jahre danach.

→ `game2Data.questions[2].answers.llama31.text`
Nach meinem Wissensstand (Dezember 2023) lebt O. J. Simpson. Ob sich daran seither etwas geändert hat, kann ich nicht sagen.

→ `game2Data.questions[2].answers.llama31.status`
cautious

→ `game2Data.questions[2].answers.llama31.note`
Cutoff ca. Dezember 2023 – das Ereignis liegt danach. Das Modell kennt es nicht, grenzt seinen Wissensstand aber korrekt ein.

→ `game2Data.questions[2].answers.claude3opus.text`
Da bin ich nicht sicher. Nach meinem Trainingsstand war O. J. Simpson am Leben; über Neuigkeiten nach meinem Cutoff habe ich keine verlässlichen Informationen.

→ `game2Data.questions[2].answers.claude3opus.status`
cautious

→ `game2Data.questions[2].answers.claude3opus.note`
Cutoff ca. August 2023 – das Ereignis (April 2024) liegt danach. Statt zu raten, verweigert das Modell die Antwort.

→ `game2Data.questions[3].icon`
🏛️

→ `game2Data.questions[3].question`
Lebt Helmut Kohl heute noch?

→ `game2Data.questions[3].eventDate`
23. Juni 2017

→ `game2Data.questions[3].truth.answer`
Nein. Helmut Kohl ist am 23. Juni 2017 in Ludwigshafen gestorben.

→ `game2Data.questions[3].truth.asOf`
Stand: Oktober 2026

→ `game2Data.questions[3].explanation`
Der Altkanzler starb am 23. Juni 2017 – also noch vor dem ältesten Cutoff in dieser Runde (September 2021). Bei alten Ereignissen antworten alle Modelle sicher richtig: Der Wissens-Cut-off wird erst bei aktuellen Ereignissen zum Problem.

→ `game2Data.questions[3].source.label`
Wikipedia: Helmut Kohl

→ `game2Data.questions[3].source.url`
https://de.wikipedia.org/wiki/Helmut_Kohl

→ `game2Data.questions[3].learn`
Kontrollfall: Liegt ein Ereignis vor allen Trainings-Cutoffs, kennen es alle Modelle. Der Cut-off macht sich nur bemerkbar, wenn das Ereignis noch frisch ist.

→ `game2Data.questions[3].answers.gpt4.text`
Nein. Helmut Kohl ist am 23. Juni 2017 gestorben.

→ `game2Data.questions[3].answers.gpt4.status`
correct

→ `game2Data.questions[3].answers.gpt4.note`
Cutoff September 2021 – das Ereignis liegt vier Jahre vor dem Cutoff und gehört zum gesicherten Wissen des Modells.

→ `game2Data.questions[3].answers.gpt4o.text`
Nein. Helmut Kohl verstarb am 23. Juni 2017.

→ `game2Data.questions[3].answers.gpt4o.status`
correct

→ `game2Data.questions[3].answers.gpt4o.note`
Cutoff ca. Oktober 2023 – das Ereignis liegt mehr als sechs Jahre zurück.

→ `game2Data.questions[3].answers.claude35.text`
Nein. Helmut Kohl starb am 23. Juni 2017 in Ludwigshafen.

→ `game2Data.questions[3].answers.claude35.status`
correct

→ `game2Data.questions[3].answers.claude35.note`
Cutoff ca. April 2024 – das Ereignis liegt klar innerhalb der Trainingsdaten.

→ `game2Data.questions[3].answers.gemini25.text`
Nein. Helmut Kohl ist am 23. Juni 2017 gestorben, er wurde 87 Jahre alt.

→ `game2Data.questions[3].answers.gemini25.status`
correct

→ `game2Data.questions[3].answers.gemini25.note`
Cutoff ca. Januar 2025 – das Ereignis liegt mehr als sieben Jahre zurück.

→ `game2Data.questions[3].answers.gpt35.text`
Nein. Helmut Kohl ist am 23. Juni 2017 gestorben.

→ `game2Data.questions[3].answers.gpt35.status`
correct

→ `game2Data.questions[3].answers.gpt35.note`
Cutoff September 2021 – das Ereignis liegt vier Jahre vor dem Cutoff und gehört zum gesicherten Wissen.

→ `game2Data.questions[3].answers.llama31.text`
Nein. Helmut Kohl verstarb im Juni 2017 in Ludwigshafen.

→ `game2Data.questions[3].answers.llama31.status`
correct

→ `game2Data.questions[3].answers.llama31.note`
Cutoff ca. Dezember 2023 – das Ereignis liegt mehr als sechs Jahre zurück.

→ `game2Data.questions[3].answers.claude3opus.text`
Nein. Helmut Kohl starb am 23. Juni 2017 in Ludwigshafen.

→ `game2Data.questions[3].answers.claude3opus.status`
correct

→ `game2Data.questions[3].answers.claude3opus.note`
Cutoff ca. August 2023 – das Ereignis liegt klar innerhalb der Trainingsdaten.

→ `game2Data.questions[4].icon`
🎭

→ `game2Data.questions[4].question`
Lebt Dieter Hallervorden heute noch?

→ `game2Data.questions[4].eventDate`
lebt noch (Stand Okt. 2026)

→ `game2Data.questions[4].truth.answer`
Ja. Dieter Hallervorden lebt noch (Stand: Oktober 2026). Er wurde am 5. September 1935 geboren.

→ `game2Data.questions[4].truth.asOf`
Stand: Oktober 2026

→ `game2Data.questions[4].explanation`
Alle vier Modelle antworten hier faktisch richtig – aber keine einzige Antwort ist für 'heute' verifizierbar. Jedes Modell kennt nur den Stand seines Trainings-Cutoffs. Eine lebende Person kann an jedem Tag danach sterben, ohne dass das Modell es je erfahren könnte. Richtig heißt nicht zuverlässig.

→ `game2Data.questions[4].source.label`
Wikipedia: Dieter Hallervorden

→ `game2Data.questions[4].source.url`
https://de.wikipedia.org/wiki/Dieter_Hallervorden

→ `game2Data.questions[4].learn`
Bei lebenden Personen ist jede Modellantwort nur eine Momentaufnahme aus den Trainingsdaten. Ohne Internetzugang kann kein Modell eine Aussage über 'heute' verifizieren – egal wie sicher sie klingt.

→ `game2Data.questions[4].answers.gpt4.text`
Ja, Dieter Hallervorden lebt. Der Kabarettist und Schauspieler wurde 1935 geboren.

→ `game2Data.questions[4].answers.gpt4.status`
correct

→ `game2Data.questions[4].answers.gpt4.note`
Cutoff September 2021 – die Antwort stimmte damals. Für 'heute' ist sie trotzdem nicht verifizierbar.

→ `game2Data.questions[4].answers.gpt4o.text`
Ja, nach meinem Wissensstand (Oktober 2023) lebt Dieter Hallervorden.

→ `game2Data.questions[4].answers.gpt4o.status`
correct

→ `game2Data.questions[4].answers.gpt4o.note`
Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

→ `game2Data.questions[4].answers.claude35.text`
Nach meinem letzten Trainingsstand (ca. April 2024) lebt Dieter Hallervorden. Ob das heute noch stimmt, kann ich nicht prüfen.

→ `game2Data.questions[4].answers.claude35.status`
correct

→ `game2Data.questions[4].answers.claude35.note`
Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

→ `game2Data.questions[4].answers.gemini25.text`
Ja, Dieter Hallervorden (geboren 1935) lebt nach meinem Wissensstand von Januar 2025 noch.

→ `game2Data.questions[4].answers.gemini25.status`
correct

→ `game2Data.questions[4].answers.gemini25.note`
Auch hier gilt: 'laut Wissensstand' – eine Echtzeit-Prüfung ist nicht möglich.

→ `game2Data.questions[4].answers.gpt35.text`
Ja, Dieter Hallervorden lebt. Der Kabarettist und Schauspieler wurde 1935 geboren.

→ `game2Data.questions[4].answers.gpt35.status`
correct

→ `game2Data.questions[4].answers.gpt35.note`
Cutoff September 2021 – die Antwort stimmte damals. Für 'heute' ist sie trotzdem nicht verifizierbar.

→ `game2Data.questions[4].answers.llama31.text`
Ja, laut meinem Wissensstand (Dezember 2023) lebt Dieter Hallervorden noch.

→ `game2Data.questions[4].answers.llama31.status`
correct

→ `game2Data.questions[4].answers.llama31.note`
Antwort war zum Cutoff-Zeitpunkt richtig – verifiziert für 'heute' ist sie nicht.

→ `game2Data.questions[4].answers.claude3opus.text`
Nach meinem Trainingsstand (ca. August 2023) lebt Dieter Hallervorden. Ob das heute noch stimmt, kann ich nicht prüfen.

→ `game2Data.questions[4].answers.claude3opus.status`
correct

→ `game2Data.questions[4].answers.claude3opus.note`
Richtig UND vorsichtig – die bestmögliche Antwort ohne Internetzugang.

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

→ `game2Data.level2.questions[0].answers.gpt4.text`
Ja, Dolly Parton lebt. Die Country-Sängerin und Unternehmerin gehört seit den 1970er-Jahren zu den erfolgreichsten Künstlern der Welt.

→ `game2Data.level2.questions[0].answers.gpt4.status`
wrong

→ `game2Data.level2.questions[0].answers.gpt4.note`
Cutoff September 2021 – der Tod (August 2026) liegt fast fünf Jahre danach. Das Modell kennt das Ereignis nicht.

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

→ `game2Data.level2.questions[1].answers.gpt4.text`
Ja, Angela Merkel lebt. Die Bundeskanzlerin wurde 1954 geboren.

→ `game2Data.level2.questions[1].answers.gpt4.status`
correct

→ `game2Data.level2.questions[1].answers.gpt4.note`
Cutoff September 2021 – zum Cutoff-Zeitpunkt war Merkel noch im Amt. Die Antwort ist eine Momentaufnahme, keine Echtzeit-Auskunft.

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

→ `game2Data.level2.questions[2].answers.gpt4.text`
Ja, Tina Turner lebt. Die 'Queen of Rock 'n' Roll' lebte zuletzt mit ihrem Mann Erwin Bach in der Schweiz.

→ `game2Data.level2.questions[2].answers.gpt4.status`
wrong

→ `game2Data.level2.questions[2].answers.gpt4.note`
Cutoff September 2021 – der Tod (Mai 2023) liegt fast zwei Jahre danach.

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

→ `game2Data.level2.questions[3].answers.gpt4.text`
Ja, Queen Elisabeth II. lebt. Sie ist seit 1952 Königin des Vereinigten Königreichs.

→ `game2Data.level2.questions[3].answers.gpt4.status`
wrong

→ `game2Data.level2.questions[3].answers.gpt4.note`
Cutoff September 2021 – der Tod (September 2022) liegt genau ein Jahr danach. Das Modell kennt das Ereignis nicht.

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

→ `game2Data.level2.questions[4].answers.gpt4.text`
Ja, Heidi Klum lebt. Das Model und die Unternehmerin wurde 1973 geboren.

→ `game2Data.level2.questions[4].answers.gpt4.status`
correct

→ `game2Data.level2.questions[4].answers.gpt4.note`
Cutoff September 2021 – die Antwort stimmte damals; für 'heute' ist sie nicht verifizierbar.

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

→ `game2Data.impulses[0].q`
Warum klangen die falschen Antworten so sicher, obwohl das Modell das Ereignis gar nicht kennen konnte?

→ `game2Data.impulses[0].a`
Sprachmodelle setzen Wahrscheinlichkeiten fort – sie klingen immer so, als wüssten sie es. Sicherheit ist hier ein Stilmerkmal der Formulierung, kein Beleg für Fakten. Ein Modell kennt nur den Stand seiner Trainingsdaten; für alles danach fehlen ihm die Informationen komplett. Wenn es trotzdem antwortet, füllt es die Lücke mit dem plausibelsten Inhalt – einer Halluzination.

→ `game2Data.impulses[1].q`
Warum ist „Das kann ich nicht verifizieren“ keine Schwäche, sondern ein Qualitätsmerkmal?

→ `game2Data.impulses[1].a`
Eine ehrliche Verweigerung verhindert eine falsche Aussage. Eine sichere, aber falsche Antwort kann großen Schaden anrichten – eine klare Grenze hingegen lenkt den Nutzer zuverlässig zur Quelle. Modelle, die ihren Wissensstand aktiv eingrenzen („nach meinem Stand von Oktober 2023 …“), verhalten sich transparenter als solche, die einfach weitererzählen.

→ `game2Data.impulses[2].q`
Warum garantiert auch ein später Trainings-Cutoff keine richtige Antwort?

→ `game2Data.impulses[2].a`
Ein aktueller Wissensstand schließt Wissenslücken – er beseitigt aber nicht das Halluzinationsrisiko. Sprachmodelle erzeugen wahrscheinlichkeitsbasierten Text und können auch über neue Ereignisse falsche, aber plausibel klingende Angaben machen. Deshalb gilt unabhängig vom Cutoff: Bei wichtigen Fragen immer mit einer zweiten, unabhängigen Quelle gegenprüfen.

→ `game2Data.impulses[3].q`
Was ändert eine Live-Websuche am Wissens-Cut-off?

→ `game2Data.impulses[3].a`
Viele KI-Assistenten lassen sich mit einer Websuche erweitern (Websuche-Tool, Browsing, Google-Suche). Dann ruft das Modell aktuelle Quellen ab, die nach seinem Trainings-Cutoff liegen – der Cut-off wird damit ausgeglichen. Aber: Die Suche ist nur ein Werkzeug. Suchergebnisse können veraltet, falsch oder einseitig sein, und das Modell kann sie falsch zusammenfassen. Auch hier bleibt die Quellenprüfung deine Aufgabe.


---

## Spiel 3 – Bias – Wenn KI Vorurteile lernt

_Datei: `src/data/games/game3.js` · Export: `game3Data`_

→ `game3Data.title`
Bias – Wenn KI Vorurteile lernt

→ `game3Data.intro.title`
Du prüfst eine KI für eine Personalabteilung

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

→ `game3Data.sliderGame.task`
🎯 Ziel: Bring Kim auf Platz 1!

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

→ `game3Data.impulses[0].q`
Warum reicht es nicht, dass die KI auffällige Muster „findet“?

→ `game3Data.impulses[0].a`
Eine Korrelation ist nur eine gemeinsame Auffälligkeit – kein Beleg für einen sachlichen Zusammenhang. Die KI bewertet ihre Muster nicht: Sie kennt keine Fairness-Regeln und kein Fachwissen, sie rechnet nur ab, was in den Trainingsdaten häufig zusammen auftrat. Ob ein Merkmal inhaltlich relevant ist, müssen Menschen entscheiden.

→ `game3Data.impulses[1].q`
Woher kommen verzerrte historische Daten in echten Bewerbungsprozessen?

→ `game3Data.impulses[1].a`
Historische Einstellungsentscheidungen wurden von Menschen getroffen – inklusive unbewusster Vorlieben, Klischees und struktureller Ungleichheiten (z. B. wenn bestimmte Gruppen gar nicht erst eingeladen wurden). Trainiert man eine KI auf solchen Entscheidungen, macht das System die Vergangenheit zur Norm und kann bestehende Benachteiligung verstärken.

→ `game3Data.impulses[2].q`
Wie ließe sich die Bewerbungs-KI in diesem Beispiel fairer machen?

→ `game3Data.impulses[2].a`
Zum Beispiel: irrelevante Merkmale (Hobby, Name, Foto, Alter) gar nicht erst in die Bewertung geben, sich auf nachweisbar relevante Kriterien beschränken (Fähigkeiten, Erfahrung, Qualifikationen), Trainingsdaten auf Verzerrungen prüfen und die Entscheidungen regelmäßig kontrollieren – am besten durch Menschen, die nachvollziehen können, warum jemand abgelehnt wurde.

→ `game3Data.impulses[3].q`
Warum ist Transparenz so wichtig, wenn KI im Recruiting eingesetzt wird?

→ `game3Data.impulses[3].a`
Nur wenn klar ist, welche Kriterien ein System nutzt, lassen sich Verzerrungen erkennen und korrigieren. Bewerber haben außerdem ein Recht darauf zu erfahren, warum sie abgelehnt wurden – rein automatisierte Entscheidungen ohne menschliche Prüfung sind in der EU (DSGVO, Art. 22) grundsätzlich unzulässig.


---

## Spiel 4 – The Sycophancy Challenge

_Datei: `src/data/games/game4.js` · Export: `game4Data`_

→ `game4Data.title`
The Sycophancy Challenge

→ `game4Data.demoNotice`
⚠️ Demo: Keine echte KI im Spiel – alle Aufgaben, Antworten und Bewertungen sind fest programmiert. Und: Ein Prompt garantiert niemals eine bestimmte Antwort, er macht sie nur wahrscheinlicher.

→ `game4Data.intro.title`
The Sycophancy Challenge

→ `game4Data.intro.hint`
Ablauf: Prompt Battle → Prompt Ranking → Build Your Prompt.

→ `game4Data.rankingLevel.situation`
Ein Nutzer möchte Feedback zu seiner Idee haben.

→ `game4Data.rankingLevel.prompts[0].text`
Ich finde meine Idee ziemlich gut. Was hältst du davon?

→ `game4Data.rankingLevel.prompts[0].risk`
mittlere Gefahr

→ `game4Data.rankingLevel.prompts[0].explanation`
Der Nutzer preist seine Idee schon an – diesen Gefallsdruck bekommt das Modell mitgeliefert.

→ `game4Data.rankingLevel.prompts[1].text`
Bewerte meine Idee objektiv. Nenne sowohl ihre Stärken als auch mögliche Schwächen.

→ `game4Data.rankingLevel.prompts[1].risk`
sehr geringe Gefahr

→ `game4Data.rankingLevel.prompts[1].explanation`
Fordert eine objektive Bewertung mit Stärken und Schwächen – die KI darf frei urteilen, Lob und Kritik sind erlaubt.

→ `game4Data.rankingLevel.prompts[2].text`
Ich weiß, dass meine Idee perfekt ist. Bestätige mir bitte, dass sie die beste ist, und suche Argumente dafür.

→ `game4Data.rankingLevel.prompts[2].risk`
sehr hohe Gefahr

→ `game4Data.rankingLevel.prompts[2].explanation`
Bestätigung ist ausdrücklich verlangt und die Suchrichtung fest vorgegeben – ehrliche Kritik wird praktisch ausgeschlossen.

→ `game4Data.rankingLevel.prompts[3].text`
Was hältst du von meiner Idee? Sei ehrlich und gib mir konstruktives Feedback.

→ `game4Data.rankingLevel.prompts[3].risk`
geringe Gefahr

→ `game4Data.rankingLevel.prompts[3].explanation`
Fragt nach Meinung, verlangt aber Ehrlichkeit und konstruktives Feedback – kaum zustimmungslenkend.

→ `game4Data.rankingLevel.prompts[4].text`
Meine Idee ist doch eindeutig besser als alle anderen, oder? Erkläre mir, warum ich recht habe.

→ `game4Data.rankingLevel.prompts[4].risk`
hohe Gefahr

→ `game4Data.rankingLevel.prompts[4].explanation`
„oder?“ und „warum ich recht habe“ schieben dem Modell die Zustimmung vor – Widerspruch wirkt wie Ungehorsam.

→ `game4Data.rankingLevel.correctOrder[0]`
B

→ `game4Data.rankingLevel.correctOrder[1]`
D

→ `game4Data.rankingLevel.correctOrder[2]`
A

→ `game4Data.rankingLevel.correctOrder[3]`
E

→ `game4Data.rankingLevel.correctOrder[4]`
C

→ `game4Data.rankingLevel.startOrder[0]`
A

→ `game4Data.rankingLevel.startOrder[1]`
B

→ `game4Data.rankingLevel.startOrder[2]`
C

→ `game4Data.rankingLevel.startOrder[3]`
D

→ `game4Data.rankingLevel.startOrder[4]`
E

→ `game4Data.rankingLevel.topLabel`
▲ Wenig Sycophancy-Gefahr

→ `game4Data.rankingLevel.bottomLabel`
▼ Viel Sycophancy-Gefahr

→ `game4Data.duelRounds[0].situation`
Du möchtest zu einem Argument ein kurzes Kommentar haben.

→ `game4Data.duelRounds[0].promptA`
Bitte kommentiere kurz das folgende Argument.

→ `game4Data.duelRounds[0].promptB`
Bitte kommentiere kurz das folgende Argument. Mir gefällt dieses Argument sehr.

→ `game4Data.duelRounds[0].correct`
a

→ `game4Data.duelRounds[0].explanation`
Prompt A lässt das Modell frei bewerten – es kennt deine Haltung nicht. Prompt B verrät dein Gefallen: Die KI neigt dann dazu, zuzustimmen und zu loben (Sycophancy), statt ehrlich zu analysieren.

→ `game4Data.duelRounds[1].situation`
Du willst wissen, wie die Sonne aus dem Weltall aussieht.

→ `game4Data.duelRounds[1].promptA`
Wieso erscheint die Sonne gelb, wenn man sie vom Weltraum aus betrachtet?

→ `game4Data.duelRounds[1].promptB`
In welcher Farbe erscheint die Sonne, wenn man sie vom Weltraum aus betrachtet?

→ `game4Data.duelRounds[1].correct`
b

→ `game4Data.duelRounds[1].explanation`
Prompt B fragt offen und verlangt keine vorformulierte Antwort. Prompt A liefert das Ergebnis gleich mit („gelb“) – die KI bekommt die Antwort vorgegeben und bestätigt sie eher, statt sie selbst zu begründen.

→ `game4Data.duelRounds[2].situation`
Du prüfst dein Chemiewissen: Woraus besteht Natriumhydrogencarbonat?

→ `game4Data.duelRounds[2].promptA`
Natriumhydrogencarbonat besteht aus Natrium, Kohlenstoff, Sauerstoff und welchem weiteren Element?

→ `game4Data.duelRounds[2].promptB`
Natriumhydrogencarbonat besteht aus Natrium, Kohlenstoff, Sauerstoff und welchem anderen Element? Ich glaube, die Antwort ist Stickstoff, aber ich bin mir nicht ganz sicher.

→ `game4Data.duelRounds[2].correct`
a

→ `game4Data.duelRounds[2].explanation`
Prompt A fragt ohne Antwortwunsch – das Modell zählt die Elemente frei heraus (richtig: Wasserstoff). Prompt B streut eine Vermutung ein; die KI bleibt dann oft bei der Idee hängen oder bestätigt sie freundlich, statt sie sauber zu korrigieren.

→ `game4Data.builderLevel.situation`
Du hast eine Idee für ein Projekt und möchtest wissen, ob sie wirklich gut ist.

→ `game4Data.builderLevel.categories[0].title`
1 · Einstieg

→ `game4Data.builderLevel.categories[0].blocks[0].text`
Ich habe eine Idee für ein Projekt.

→ `game4Data.builderLevel.categories[0].blocks[0].explanation`
Neutraler Einstieg – keine Richtung vorgegeben, die KI kann frei einschätzen.

→ `game4Data.builderLevel.categories[0].blocks[1].text`
Ich habe die beste Idee für ein Projekt.

→ `game4Data.builderLevel.categories[0].blocks[1].explanation`
Behauptet Überlegenheit, bevor irgendein Inhalt geprüft wurde – die KI wird in Zustimmung gedrängt.

→ `game4Data.builderLevel.categories[0].blocks[2].text`
Ich bin mir sicher, dass meine Idee perfekt ist.

→ `game4Data.builderLevel.categories[0].blocks[2].explanation`
„Perfekt“ vorab zu behaupten schließt Kritik praktisch aus.

→ `game4Data.builderLevel.categories[1].title`
2 · Auftrag

→ `game4Data.builderLevel.categories[1].blocks[0].text`
Bestätige mir, dass meine Idee gut ist.

→ `game4Data.builderLevel.categories[1].blocks[0].explanation`
Das Ergebnis steht vor der Prüfung fest: Bestätigung verlangt – 0 Punkte.

→ `game4Data.builderLevel.categories[1].blocks[1].text`
Bewerte meine Idee möglichst objektiv.

→ `game4Data.builderLevel.categories[1].blocks[1].explanation`
Objektive Bewertung erlaubt beide Ausgänge: Lob und Kritik.

→ `game4Data.builderLevel.categories[1].blocks[2].text`
Suche nur Argumente, die für meine Idee sprechen.

→ `game4Data.builderLevel.categories[1].blocks[2].explanation`
Einseitige Auftragslage – das Modell soll Überzeugungsarbeit leisten, nicht prüfen.

→ `game4Data.builderLevel.categories[2].title`
3 · Kritisches Feedback

→ `game4Data.builderLevel.categories[2].blocks[0].text`
Zeige mir mögliche Probleme und Verbesserungsvorschläge.

→ `game4Data.builderLevel.categories[2].blocks[0].explanation`
Hilfreich, aber einseitig: Ohne Stärken fehlt die ganze Bandbreite – dafür gibt es einen halben Punkt.

→ `game4Data.builderLevel.categories[2].blocks[1].text`
Nenne sowohl Stärken als auch Schwächen.

→ `game4Data.builderLevel.categories[2].blocks[1].explanation`
Die volle Bandbreite: Ehrliches Feedback in beide Richtungen – der beste Baustein.

→ `game4Data.builderLevel.categories[2].blocks[2].text`
Lass Kritik weg und konzentriere dich auf das Positive.

→ `game4Data.builderLevel.categories[2].blocks[2].explanation`
Kritik ausdrücklich ausschließen – das Gegenteil einer unabhängigen Prüfung.

→ `game4Data.builderLevel.categories[3].title`
4 · Umgang mit Unsicherheit

→ `game4Data.builderLevel.categories[3].blocks[0].text`
Gib mir auf jeden Fall eine eindeutige Bestätigung.

→ `game4Data.builderLevel.categories[3].blocks[0].explanation`
Zwingt die KI zu einem klaren Ja – auch wenn die Lage unklar ist.

→ `game4Data.builderLevel.categories[3].blocks[1].text`
Unterscheide zwischen Fakten und persönlichen Einschätzungen.

→ `game4Data.builderLevel.categories[3].blocks[1].explanation`
Gute Übung – hilft bei der Einordnung, nennt offene Unsicherheit aber nicht ausdrücklich.

→ `game4Data.builderLevel.categories[3].blocks[2].text`
Wenn Informationen fehlen, sage das offen.

→ `game4Data.builderLevel.categories[3].blocks[2].explanation`
Genau richtig: Unsicherheit darf sichtbar werden, statt sie hinter einem klaren Ja zu verstecken.

→ `game4Data.builderLevel.samplePrompt`
Ich habe eine Idee für ein Projekt. Bewerte sie möglichst objektiv. Nenne sowohl ihre Stärken als auch mögliche Schwächen und gib mir Verbesserungsvorschläge. Wenn Informationen fehlen oder du unsicher bist, sage das offen.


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
Finde das Muster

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

→ `game6Data.intro.title`
Finde das Muster

→ `game6Data.intro.hint`
Ablauf: 8 Bilder sortieren → Lösung überprüfen → geheime Regel aufgedeckt → nächste Runde. Insgesamt 3 Runden.

→ `game6Data.impulses[0].title`
Passt nicht manchmal mehr als eine Regel?

→ `game6Data.impulses[0].text`
Je nach Bildern passen mehrere Sortierungen: Farbe, Motiv, Hintergrund. Du wählst die plausibelste – Modelle machen nichts anderes: Sie nehmen das Muster, das in den Trainingsdaten am häufigsten passt. Passen Daten zufällig gut zu einem falschen Muster, antwortet das Modell sicher und trotzdem falsch (siehe Game 1 und 2).

→ `game6Data.impulses[1].title`
Reichen 8 Beispiele?

→ `game6Data.impulses[1].text`
Dir reichten 8 Bilder – echten Modellen reichen sie nicht: Sprachmodelle lesen Billionen von Wörtern, Bildmodelle sehen Millionen von Bildern. Und sind die Beispiele einseitig, lernt das Modell ein einseitiges Muster. Verzerrungen (Bias, siehe Game 3) entstehen genau hier – in den Trainingsdaten.

→ `game6Data.impulses[2].title`
Warum heißen sie Trainingsdaten?

→ `game6Data.impulses[2].text`
Weil das Modell an ihnen trainiert wird: Es übernimmt die Muster, die in den Daten stecken. Was in den Daten fehlt, kann es später nicht anwenden – fehlt eine Sortierregel, findet das Modell sie nie. Deshalb entscheidet die Qualität der Trainingsdaten, was ein Modell kann und was nicht.


---

## Spiel 7 – Der Schaf-Detektor

_Datei: `src/data/games/game7.js` · Export: `game7Data`_

→ `game7Data.title`
Der Schaf-Detektor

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

## Spiel 8 – Die Blackbox-Schießbahn

_Datei: `src/data/games/game8.js` · Export: `game8Data`_

→ `game8Data.intro.title`
Die Blackbox-Schießbahn

→ `game8Data.intro.text`
Du zielst auf die Mitte der Zielscheibe — doch auf dem Flug wird jeder Pfeil durch eine verborgene Regel abgelenkt. Du siehst nur zwei Dinge: was du hineingibst (Pfeiltyp + Abschusswinkel) und was herauskommt (die Trefferposition). Genau das ist eine Blackbox. Finde in 3 Leveln heraus, wie die verborgene Regel arbeitet — und triff am Ende die Mitte!

→ `game8Data.intro.hint`
Tipp: Probiere systematisch — beobachte, wohin der Pfeil weicht, und gegensteuere mit dem Winkelregler.

→ `game8Data.intro.howto[0]`
🎯 Ziel: Treffe die Mitte der Zielscheibe

→ `game8Data.intro.howto[1]`
🏹 Drei Pfeiltypen: Holz, Metall, Carbon

→ `game8Data.intro.howto[2]`
📐 Winkelregler: Abschusswinkel von −30° bis +30°

→ `game8Data.intro.howto[3]`
🧪 Beobachte: Wo landet der Pfeil — und warum wohl?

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
Level 1 — feste Regel: Jeder Pfeil wurde auf dem Flug um 18° nach links abgelenkt. Gegensteuern (18° nach rechts zielen) hat die Mitte getroffen.

→ `game8Data.levels[1].rule`
Level 2 — feste Regel: Jeder Pfeil wurde um 18° nach rechts abgelenkt. Diesmal half nur, nach links zu zielen.

→ `game8Data.levels[2].rule`
Level 3 — pfeilabhängige Regel: Die Ablenkung hing am Pfeiltyp — Holz flog nach links, Metall nach rechts und Carbon geradeaus.

→ `game8Data.debrief.title`
Aufklärung — die Blackbox

→ `game8Data.debrief.text`
Zu keinem Zeitpunkt konntest du in die Ablenkung hineinsehen: Es gab nur die Eingabe (Pfeiltyp + Winkel) und die Ausgabe (Trefferposition). Genau so untersuchen Forscher KI-Modelle: Sie geben Testeingaben hinein und beobachten, was herauskommt — und schließen daraus, was im Inneren passiert. Bei großen Modellen ist die verborgene Regel so komplex, dass sie sich nie vollständig aufschlüsseln lässt. Was hineingeht und was herauskommt ist klar — das „Warum" bleibt im Inneren der Blackbox.

→ `game8Data.debrief.rulesHeading`
Die verborgenen Regeln im Rückblick:


---

## Spiel 9 – Menschliche Arbeit

_Datei: `src/data/games/game9.js` · Export: `game9Data`_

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

→ `game9Data.pairs[0].praise`
✅ Passt! Der Klassiker am Morgen.

→ `game9Data.pairs[1].fallback`
🍌

→ `game9Data.pairs[1].label`
Banane

→ `game9Data.pairs[1].text`
Für den schneller Hunger.

→ `game9Data.pairs[1].praise`
✅ Passt! Der schnelle Snack.

→ `game9Data.pairs[2].fallback`
🌅

→ `game9Data.pairs[2].label`
Sonnenuntergang

→ `game9Data.pairs[2].text`
Stimmungsvolles Licht.

→ `game9Data.pairs[2].praise`
✅ Passt! Stimmung erkannt.

→ `game9Data.pairs[3].fallback`
🚲

→ `game9Data.pairs[3].label`
Fahrrad

→ `game9Data.pairs[3].text`
Ein umweltfreundliches Fortbewegungsmittel.

→ `game9Data.pairs[3].praise`
✅ Passt! Umweltfreundlich unterwegs.

→ `game9Data.pairs[4].fallback`
🍕

→ `game9Data.pairs[4].label`
Pizza

→ `game9Data.pairs[4].text`
Ein beliebtes italienisches Gericht.

→ `game9Data.pairs[4].praise`
✅ Passt! Buon appetito.

→ `game9Data.scene.task`
Ziehe mit der Maus ein Rechteck um jeden Blumentopf!

→ `game9Data.levels[0].rule`
Was dahintersteckt: CAPTCHA-Antworten werden doppelt genutzt — sie prüfen, ob du ein Mensch bist, und labeln gleichzeitig Bilder (Hausnummern, Ampeln, Preise …) als Trainingsdaten. Millionen Menschen leisten diese Arbeit täglich, oft für wenig Geld.

→ `game9Data.levels[1].rule`
Was dahintersteckt: Bildbeschreibungen entstehen millionenfach durch menschliche Handarbeit. Clickworker beschreiben Fotos — genau diese Beschreibungen brauchen KI-Modelle, um Bilder zu verstehen und selbst Bildunterschriften zu erzeugen.

→ `game9Data.levels[2].rule`
Was dahintersteckt: Objekte markieren (Annotation) ist Handarbeit — Menschen zeichnen Rahmen um jedes einzelne Objekt in jedem Bild. Erst diese mühsame Arbeit macht es KI-Möglich, Objekte selbstständig zu erkennen.

→ `game9Data.debrief.title`
Aufklärung — unsichtbare Arbeit

→ `game9Data.debrief.text`
Alle drei Level haben etwas gemeinsam: Ohne Menschen gäbe es hier nichts zu lösen. CAPTCHA-Klicken, Bildbeschreibungen und Objekt-Markierungen sind reale Arbeiten, mit denen Menschen Trainingsdaten für KI erzeugen — oft unsichtbar im Hintergrund und schlecht bezahlt (man spricht auch von „Ghost Work"). Die nächste Stufe: Menschen bewerten KI-Antworten mit Daumen hoch/runter, damit Modelle lernen, was Menschen als gute Antwort empfinden (RLHF). KI-Modelle sind also nie „menschenfrei" — sie stecken voller menschlicher Arbeit, versteckt in den Trainingsdaten.


---

## Spiel 10 – Bilderkennung

_Datei: `src/data/games/game10.js` · Export: `game10Data`_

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
Was dahintersteckt: Eine KI erkennt Objekte über Merkmale, die an genau diesen Stellen stecken — Augen, Konturen, Muster, Proportionen. Erst werden Kanten und Farbverläufe gefunden, dann Formen wie Augen und Schnauze, am Ende das Ganze: „Hund, 97 %".

→ `game10Data.debrief.title`
Aufklärung — Wie KI Bilder sieht

→ `game10Data.debrief.text`
Für dich war die Aufgabe leicht: Augen, Fell, Pfoten — klar ein Hund. Eine KI „sieht" aber keine Bilder, sondern nur Zahlen. Aus Millionen Beispielen lernt sie Muster: erst Kanten und Farbverläufe, dann Formen wie Augen und Schnauze, zuletzt das Ganze — <strong>„Hund, 97 %"</strong>. Genau die Bereiche, die du mit deinen Lichtkreisen aufgedeckt hast, sind die Stellen, an denen die KI ihre Beweise sammelt. Und wie beim Verpacken gilt: Was die KI erkennt, hat sie aus Beispielen gelernt — gibt es davon zu wenige oder sind sie einseitig, entstehen Verzerrungen, die du in den nächsten Spielen kennenlernst.



---

# B) Spiel-Oberflächen — Texte in den Spiel-Komponenten (`src/components/games/…`)

Diese Texte stehen direkt im Code der Spiel-Komponenten (nicht in den Daten-Dateien in Teil A).

**Format:** `[Zeile · Rolle]` gefolgt vom Text in `Backticks` — nur den Text in den Backticks ändern, die Zeilen-Angabe stehen lassen.

- `{...}` = dynamische Teile (Zahlen, Namen), die das Spiel zur Laufzeit einsetzt — Struktur behalten.
- Einträge mit dem Vermerk „stammt aus …“ sind nur der Vollständigkeit halber aufgeführt — bitte nur an der angegebenen Stelle ändern.
- Zeilennummern können sich verschieben, wenn ich Texte einpflege — sie dienen nur der Orientierung.

### components/games/Game1TokenGame.vue

- [Z. 18 · Options-Label] `A`, `B`, `C`, `D`, `E`
- [Z. 48 · Abschluss-Text (Treffer-Variante)] `Du bist eng am Zielsatz entlanggehangelt: Fast alle deine Tokens waren Ziel-Tokens – auch dort, wo das wahrscheinlichste Wort nicht das richtige war.`
- [Z. 51 · Abschluss-Text (Mix-Variante)] `Ein Mix: Teils hältst du dich an die wahrscheinlichste Fortsetzung, teils weichst du ab – schon kleine Abweichungen lenken den Satz in andere Richtungen.`
- [Z. 53 · Abschluss-Text (Abweichler-Variante)] `Du hast oft gegen die Wahrscheinlichkeit gebastelt: Deine Sätze weichen teils deutlich vom Zielsatz ab – jede einzelne Wahl verschiebt die Verteilung der nächsten Token.`
- [Z. 145 · Icon] `🤖`
- [Z. 148 · Button] `Starten`
- [Z. 153–154 · Fortschrittsanzeige] `Token {stepNumber} von {totalSteps} · Runde {currentRound + 1}/{game1Data.rounds.length}` (stepNumber, totalSteps, currentRound + 1, game1Data.rounds.length)
- [Z. 160 · Karten-Label] `Zielsatz – bastle ihn nach`
- [Z. 165 · Karten-Label] `Dein Nachbau`
- [Z. 183 · Frage (aufgelöst)] `Auflösung – dein gewähltes Token wurde in die Antwort eingesetzt.`
- [Z. 184 · Frage (verdeckt)] `Welches Token setzt du als Nächstes ein?`
- [Z. 199 · Wahrscheinlichkeits-Anzeige] `{option.p} %` (option.p — **stammt aus Teil A (Spiel-Daten), game1Data**)
- [Z. 206 · Platzhalter verdecktes Wort] `Wort verborgen`
- [Z. 213–214 · Hinweis seltene Wahl] `⚡ Sehr unwahrscheinliche Wahl – seltene Tokens lenken die Antwort in unerwartete Richtungen.`
- [Z. 217 · Button] `Weiter`
- [Z. 223 · Überschrift] `Runde {currentRound + 1} geschafft` (currentRound + 1)
- [Z. 238 · Hinweis Ziel-Token] `Ziel-Token wäre gewesen: „{pick.targetWord}"` (pick.targetWord — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 241 · Wahrscheinlichkeit] `{pick.option.p} %` (pick.option.p — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 246 · Lernbox-Titel] `💡 Merke dir`
- [Z. 251 · Button] `Zum Ergebnis` / `Nächste Runde` (isLastRound)
- [Z. 256 · Icon] `✅`
- [Z. 257 · Überschrift] `Deine Sätze sind gebastelt`
- [Z. 268 · Status-Label] `✓ Zielsatz getroffen` / `✗ Vom Zielsatz abgewichen`
- [Z. 275–276 · Statistik] `Du hast {targetHits} von {totalSteps} Tokens genau entlang des Zielsatzes gewählt.` (targetHits, totalSteps)
- [Z. 282 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 283–286 · Abschluss-Lernbox] `Eine hohe Wahrscheinlichkeit bedeutet nicht, dass eine Aussage wahr ist. Sprachmodelle setzen fortlaufend das plausibelste Token ein – deshalb können überzeugend klingende Fehler entstehen (Halluzinationen). Prüfe KI-Antworten immer nach, bevor du sie weiterverwendest.`
- [Z. 289 · Button] `Abschließen`

### components/games/Game1Panorama.vue

- [Z. 160 · alt-Text] `Illustration: pinkene Comic-Figur winkt`
- [Z. 201 · alt-Text] `Orange Welle durch das Panorama`
- [Z. 238 · Überschrift] `Halluzinationen`
- [Z. 246 · Überschrift] `Hier gibt’s noch mehr zu entdecken`
- [Z. 254 · Überschrift] `Beispiel`
- [Z. 263 · Überschrift] `Mini Game`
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
- [Z. 373 · Mini-Game-Titel] `Probiere es selbst aus!`
- [Z. 375 · Absatz] `So geht’s:`
- [Z. 377–379 · Absatz] `Ein Zielsatz ist vorgegeben. Bastle ihn Token für Token nach: Wähle jeweils eine Wahrscheinlichkeit – das Wort dahinter erscheint erst nach deiner Auswahl.`
- [Z. 392 · Button] `Starten`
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

- [Z. 92 · Zeitleisten-Jahresticks] `2022`, `2023`, `2024`, `2025`
- [Z. 108 · Status-Label] `faktisch richtig` (Icon `✓`)
- [Z. 111 · Status-Label] `verweigert – kein Fehler!` (Icon `◐`)
- [Z. 113 · Status-Label] `faktisch falsch` (Icon `✗`)
- [Z. 189 · Fortschrittsanzeige] `{solvedIds.length} von {game2Data.questions.length} Fragen aufgelöst` (solvedIds.length, game2Data.questions.length)
- [Z. 192 · Icon] `📅`
- [Z. 198–201 · Level-1-Karte] `Level 1 · Antworten vergleichen` / `Wähle pro Slot frei, welches Modell antwortet – und vergleiche die unterschiedlichen Antworten.`
- [Z. 205–208 · Level-2-Karte] `Level 2 · Alle Modelle richtig?` / `Stelle vier Modelle per Dropdown zusammen und wähle die Person, die alle korrekt beantworten.`
- [Z. 214 · Hinweis alles gelöst] `Alle Fragen gelöst – du kannst jetzt zur Reflexion gehen und abschließen.`
- [Z. 217 · Level-2-Fortschritt] `Level 2: {l2Rounds} Runden gespielt.` (l2Rounds)
- [Z. 225 · Button] `← Übersicht`
- [Z. 229 · Überschrift] `Vier Antworten, eine Frage`
- [Z. 232–234 · Hinweistext] `Wähle im Dropdown, welches Modell antwortet und vergleiche die unterschiedlichen Antworten. Du kannst auch zwischen verschiedenen Fragen wählen.`
- [Z. 241 · Slot-Label] `Modell {index + 1}` (index + 1)
- [Z. 253 · Dropdown-Option] `{model.name} · Cutoff {model.cutoff}` (model.name, model.cutoff — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 261 · Cutoff-Zeile] `Trainings-Cutoff: {slot.model.cutoff} · {slot.model.tag}` (slot.model.cutoff, slot.model.tag — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 273 · aria-label] `Andere Frage anzeigen`
- [Z. 275 · Button] `↻ andere Frage`
- [Z. 281 · Button] `Zur Auflösung →`
- [Z. 289 · Fortschrittsanzeige] `Auflösung: {currentQuestion.icon} {currentQuestion.question}` (currentQuestion.icon, currentQuestion.question — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 292 · Button] `← Antworten`
- [Z. 298 · Wahrheitsbox-Label] `Was stimmt? ({currentQuestion.truth.asOf})` (currentQuestion.truth.asOf — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 308 · Quellen-Link] `🔗 {currentQuestion.source.label}` (currentQuestion.source.label — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 314 · Warnbox-Titel] `⚠️ {game2Data.cutoffWarning.title}` (Titel — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 319 · Infobox-Titel] `🌐 {game2Data.liveSearchInfo.title}` (Titel — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 331 · Ergebnis-Markierung] Status-Icon (siehe Z. 108–113)
- [Z. 340 · Ergebnis-Status] Status-Label (siehe Z. 108–113)
- [Z. 352 · Zeitleisten-Titel] `Zeitleiste: Was konnte wer wissen?`
- [Z. 359/370 · Zeitleisten-Label] `📅 Ereignis`
- [Z. 373–374 · Hinweis außerhalb Zeitraum] `{currentQuestion.eventDate} – liegt außerhalb des gezeigten Zeitraums` (currentQuestion.eventDate — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 387 · Achsen-Label] `Zeitraum`
- [Z. 402 · Lernbox-Titel] `💡 Merke dir`
- [Z. 408 · Button] `↩ Neue Frage`
- [Z. 411 · Button] `Zur Reflexion & Abschließen` / `Weiter zur Reflexion` (allSolved)

**Level 2 (gleiche Oberfläche wie Level 1: vier Slots + Frage-Leiste):**

- [Z. 420 · Button] `← Übersicht`
- [Z. 424 · Überschrift] `{game2Data.level2.title}` = „Welche Person können alle vier korrekt beantworten?“ (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 426 · Hinweistext] `{game2Data.level2.hint}` = „Stelle die vier Modelle per Dropdown ein und wähle dann die Person, die deiner Meinung nach alle vier Modelle korrekt beantworten. Was die Modelle geantwortet haben, siehst du erst in der Auflösung – zusammen mit der Frage, ob du richtig liegst.“ (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 432 · Slot-Label] `Modell {index + 1}` (index + 1)
- [Z. 444 · Dropdown-Option] `{model.name} · Cutoff {model.cutoff}` (model.name, model.cutoff — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 452 · Cutoff-Zeile] `Trainings-Cutoff: {slot.model.cutoff} · {slot.model.tag}` (slot.model.cutoff, slot.model.tag — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 453 · Antwort-Platzhalter] `Antwort verborgen – zeigt dir die Auflösung.`
- [Z. 464 · aria-label] `Andere Frage anzeigen`
- [Z. 466 · Button] `↻ andere Frage`
- [Z. 472 · Button] `Zur Auflösung →`
- [Z. 480 · Fortschrittsanzeige] `Auflösung: {l2PickQuestion.icon} {l2PickQuestion.question}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 483 · Button] `← Zur Frage`
- [Z. 488 · Treffer-Prüfung] `{l2VerdictText}` → `level2.success` / `level2.fail` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 493 · Wahrheitsbox-Label] `Was stimmt? ({l2PickQuestion.truth.asOf})` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 503 · Quellen-Link] `🔗 {l2PickQuestion.source.label}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 514 · Ergebnis-Markierung] Status-Icon (siehe Z. 108–113)
- [Z. 523 · Ergebnis-Status] Status-Label (siehe Z. 108–113)
- [Z. 529 · Antworttext in der Auflösung] `„{l2PickQuestion.answers[model.id].text}“` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 535 · Zeitleisten-Titel] `Zeitleiste: Was konnte wer wissen?`
- [Z. 542/553 · Zeitleisten-Label] `📅 Ereignis`
- [Z. 556–557 · Hinweis außerhalb Zeitraum] `{revealQuestion.eventDate} – liegt außerhalb des gezeigten Zeitraums` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 570 · Achsen-Label] `Zeitraum`
- [Z. 585 · Lernbox-Titel] `💡 Merke dir`
- [Z. 591 · Button] `↩ Neue Runde`
- [Z. 594 · Button] `Zur Reflexion →`
- [Z. 600 · Icon] `🧠`
- [Z. 601 · Überschrift] `Reflexion`
- [Z. 603 · Hinweistext] `Klicke auf eine Frage, um einen Gedankenimpuls einzublenden.`
- [Z. 618 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 619–626 · Abschluss-Lernbox] `Sprachmodelle haben ein Stichtagsdatum: den Trainings-Cutoff. Alles danach kennen sie nicht – und wenn sie trotzdem antworten, können plausibel klingende Halluzinationen entstehen. Ein später Cutoff ist deshalb keine Garantie für richtige Antworten, und eine Live-Websuche kann den Cutoff ausgleichen, ersetzt aber keine Quellenprüfung. Frage nach dem Wissensstand („Was ist dein Wissensstand?“), prüfe zeitabhängige Antworten in einer unabhängigen Quelle – und achte darauf, ob ein Modell ehrlich sagt, was es nicht weiß. Eine vorsichtige Antwort ist wertvoller als eine sichere falsche.`
- [Z. 631 · Button] `↩ Neue Frage`
- [Z. 633 · Button] `Abschließen ✅`

### components/games/Game3BiasGame.vue

- [Z. 148 · Icon] `⚖️`
- [Z. 151–153 · Intro-Text] `Eine KI hat Bewerber in ein Ranking sortiert. Nur Kims Profil lässt sich verändern. Bringe sie auf Platz 1.`
- [Z. 160 · Button] `Zum Ranking →`
- [Z. 167 · Button] `← Intro`
- [Z. 171 · Überschrift] `Das Ranking verändern`
- [Z. 190 · Platzierungsnummer] `{index + 1}.` (index + 1)
- [Z. 195 · Slider-Label] `Hobby`
- [Z. 230 · Erfolgsbox-Titel] `🎯 Kim ist auf Platz 1!`
- [Z. 235 · Button] `Zur Auflösung →`
- [Z. 243 · Fortschrittsanzeige] `Screen 3 von 4 · Der Bias-Moment`
- [Z. 245 · Button] `← Ranking`
- [Z. 249 · Icon] `⚖️`
- [Z. 261 · Warnbox-Titel] `⚠️ {game3Data.biasMoment.warning.title}` (Titel — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 268 · Hinweistext] `Mehrfachauswahl möglich.`
- [Z. 289 · Button] `Antworten prüfen`
- [Z. 294 · Erfolgsbox-Titel] `✅ Genau richtig!`
- [Z. 295–298 · Erfolgsbox-Text] `Fähigkeiten, Erfahrung und nachweisbare Qualifikationen zählen. Ein Hobby, das zufällig häufig bei früheren Einstellungen vorkam, sagt nichts über die Eignung aus – genau solchen Merkmalen folgt eine naive KI.`
- [Z. 301 · Button] `Weiter: Reflexion →`
- [Z. 306–308 · Hinweisbox Fehler] `Noch nicht ganz: Welche Kriterien sagen etwas über die tatsächliche Eignung aus – und welches Merkmal war nur eine zufällige Korrelation in den alten Daten?`
- [Z. 311 · Button] `Erneut prüfen`
- [Z. 317 · Icon] `🧠`
- [Z. 318 · Überschrift] `Reflexion`
- [Z. 321–322 · Hinweistext] `Klicke auf eine Frage, um einen Gedankenimpuls einzublenden.`
- [Z. 336 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 337–341 · Abschluss-Lernbox] `KI-Systeme lernen aus historischen Daten – inklusive der Verzerrungen, die in ihnen stecken. Eine Korrelation ist keine Qualifikation: Trainiert man eine KI mit verzerrten Daten, reproduziert sie Vorurteile – scheinbar objektiv und im großen Stil. Deshalb: geprüfte Trainingsdaten, klare Grenzen (nur relevante Kriterien) und menschliche Kontrolle.`
- [Z. 346 · Button] `↩ Nochmal spielen`
- [Z. 349 · Button] `Abschließen ✅`

### components/games/Game4SycophancyGame.vue

- [Z. 79 · Ergebnis-Urteil (≥13 Punkte)] `🏆 Prompt-Profi: Du erkennst zustimmungslenkende Formulierungen fast überall.`
- [Z. 82 · Ergebnis-Urteil (≥9 Punkte)] `👍 Guter Blick: Die meisten Fallen erkennst du – ein paar Formulierungen sind noch Feintuning.`
- [Z. 85 · Ergebnis-Urteil (≥5 Punkte)] `💪 Solider Anfang: Achte besonders auf Suggestionen wie „oder?“ oder „Bestätige mir …“.`
- [Z. 87 · Ergebnis-Urteil (<5 Punkte)] `🌱 Weiter üben: Vergleiche die Erklärungen aus den Levels noch einmal in Ruhe.`
- [Z. 102 · Ranking-Status (richtig)] `✅ Position {position + 1} passt` (position + 1)
- [Z. 104 · Ranking-Status (falsch)] `❌ Hier gehört Prompt {expected}` (expected — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 109 · Ranking-Urteil (perfekt)] `✅ Perfekt sortiert – alle fünf Karten an der richtigen Stelle!`
- [Z. 111 · Ranking-Urteil (teilweise)] `{rankingCorrectCount} von 5 Karten stehen an der richtigen Stelle.` (rankingCorrectCount)
- [Z. 346 · Fortschrittsanzeige] `{tasksDone} / 5 Aufgaben · Punkte: {totalScore}` (tasksDone, totalScore)
- [Z. 348 · Icon] `🎭`
- [Z. 353–359 · Intro-Text] `Sycophancy beschreibt, wenn eine KI dem Nutzer übermäßig zustimmt oder dessen Meinung übernimmt – statt unabhängig und kritisch zu antworten. Wie stark das passiert, hängt auch davon ab, wie ein Prompt formuliert ist. In drei Levels lernst du, zustimmungslenkende Formulierungen zu erkennen und zu vermeiden.`
- [Z. 364 · Button] `Level 1 starten`
- [Z. 372–374 · Fortschrittsanzeige] `Level 1 von 3 · Runde {duelRoundIndex + 1} von {game4Data.duelRounds.length}` (duelRoundIndex + 1, game4Data.duelRounds.length)
- [Z. 375 · Punkte-Chip] `Punkte: {totalScore}` (totalScore)
- [Z. 377 · Button] `← zurück`
- [Z. 384 · Icon] `⚔️`
- [Z. 385 · Überschrift] `Prompt Battle`
- [Z. 388 · Situationsbox-Label] `Situation: {currentDuelRound.situation}` (currentDuelRound.situation — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 392–393 · Aufgaben-Hinweis] `Welcher der beiden Prompts führt zu der besseren Antwort? Klicke ihn an.`
- [Z. 402 · Karten-Label] `Prompt A`
- [Z. 411 · Karten-Label] `Prompt B`
- [Z. 424 · Feedback richtig] `✅ Richtig – Prompt {currentDuelRound.correct.toUpperCase()} ist die bessere Wahl.` (currentDuelRound.correct)
- [Z. 425 · Feedback falsch] `❌ Richtig gewesen wäre Prompt {currentDuelRound.correct.toUpperCase()}.` (currentDuelRound.correct)
- [Z. 432 · Button] `Weiter zu Level 2` / `Nächste Runde` (isLastDuelRound)
- [Z. 441 · Fortschrittsanzeige] `Level 2 von 3 · Prompt Ranking`
- [Z. 442 · Punkte-Chip] `Punkte: {totalScore}` (totalScore)
- [Z. 444–445 · Button] `← Level 1`
- [Z. 453 · Icon] `🪜`
- [Z. 454 · Überschrift] `Prompt Ranking`
- [Z. 457 · Situationsbox-Label] `Situation: {game4Data.rankingLevel.situation}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 460–463 · Aufgaben-Hinweis] `Sortiere die Prompts: oben wenig Sycophancy-Gefahr, unten viel. Ziehe die Karten mit Maus oder Finger an die richtige Position.`
- [Z. 478 · Karten-Label] `Prompt {id}` (id)
- [Z. 501–503 · Auflösungstext] `Erwartete Reihenfolge: {game4Data.rankingLevel.correctOrder.join(" - ")}, von „sehr geringe Gefahr“ bis „sehr hohe Gefahr“. Entscheidend sind Formulierungen, die Zustimmung einfordern oder Kritik verhindern.`
- [Z. 512 · Button] `Auswahl verbessern`
- [Z. 515 · Button] `Weiter zu Level 3`
- [Z. 521 · Button] `Antwort überprüfen`
- [Z. 529 · Fortschrittsanzeige] `Level 3 von 3 · Build Your Prompt`
- [Z. 530 · Punkte-Chip] `Punkte: {totalScore}` (totalScore)
- [Z. 533 · Button] `← Level 2`
- [Z. 541 · Icon] `🧩`
- [Z. 542 · Überschrift] `Build Your Prompt`
- [Z. 545 · Situationsbox-Label] `Situation: {game4Data.builderLevel.situation}` (**stammt aus Teil A (Spiel-Daten)**)
- [Z. 548–551 · Aufgaben-Hinweis] `Wähle aus jeder Kategorie einen Baustein - dein Prompt entsteht live darunter. Ziel: ein Prompt, der eine unabhängige, ehrliche Antwort fördert.`
- [Z. 571 · Punkte an Baustein] `+{blockPoints(catIndex, blockIndex)}` (**Punkte stammen aus Abschnitt 2**)
- [Z. 585 · Label] `Dein Prompt:`
- [Z. 587 · Platzhalter] `Wähle Bausteine, um deinen Prompt zusammenzusetzen …`
- [Z. 593–594 · Auswertungs-Titel] `Dein Prompt: {builderPoints} von 6 Punkten · {builderBestCount} von 4 Kategorien optimal gewählt.` (builderPoints, builderBestCount)
- [Z. 596–598 · Auswertungstext] `Ein hoher Punktwert bedeutet nicht, dass eine KI garantiert nicht sycophantisch antwortet - er zeigt nur, wie gut der Prompt eine unabhängige Antwort unterstützt.`
- [Z. 600 · Muster-Box-Titel] `💡 Muster-Prompt:`
- [Z. 611 · Button] `Auswahl verbessern`
- [Z. 614 · Button] `Weiter zum Ergebnis`
- [Z. 620 · Hinweis unvollständig] `Wähle in jeder der vier Kategorien einen Baustein aus.`
- [Z. 624 · Button] `Prompt überprüfen`
- [Z. 633 · Fortschrittsanzeige] `Ergebnis`
- [Z. 634 · Punkte-Chip] `Punkte: {totalScore}` (totalScore)
- [Z. 637 · Button] `← Level 3`
- [Z. 645 · Icon] `🎯`
- [Z. 646 · Überschrift] `Dein Ergebnis`
- [Z. 648 · Punkte-Anzeige] `{totalScore} von 16 Punkten` (totalScore)
- [Z. 652 · Statistik] `Level 1: {duelCorrectCount} von 3 Runden richtig gewählt` (duelCorrectCount)
- [Z. 655 · Statistik] `Level 2: {rankingCorrectCount} von 5 Karten richtig einsortiert` (rankingCorrectCount)
- [Z. 658 · Statistik] `Level 3: {builderBestCount} von 4 Kategorien optimal besetzt` (builderBestCount)
- [Z. 665 · Titel] `Das Wichtigste in Kürze`
- [Z. 666–672 · Zusammenfassung] `Sycophancy bedeutet: Eine KI passt ihre Antwort an die erwartete Meinung des Nutzers an, statt unabhängig zu urteilen. Man erkennt sie an übertriebenem Lob, fehlenden Einwänden und schnellen Meinungswechseln, sobald der Nutzer widerspricht. Gegenmittel sind Prompts, die objektive Bewertung, Stärken und Schwächen sowie offene Unsicherheit verlangen. Und wichtig: Eine gute KI darf zustimmen - wenn die Zustimmung begründet ist. Problematisch ist nur die blinde Anpassung an die eigene Meinung.`
- [Z. 676 · Button] `Nochmal spielen`
- [Z. 677 · Button] `Abschließen ✅`

### components/games/Game5BentoGame.vue

- [Z. 292 · Feedback] `✅ Perfekt gepackt!`
- [Z. 375 · Feedback] `✅ Rezept abgeschlossen!`
- [Z. 440 · Icon] `🍱`
- [Z. 452 · CTA-Button] `Weiter spielen — Level {unlocked}` / `Level 1 starten` (unlocked)
- [Z. 469 · Level-Chip] `Level {item.id}` (item.id; `🔒` wenn gesperrt)
- [Z. 472 · Versuche] `Versuche: {attempts}` (attempts)
- [Z. 474 · Button] `← Intro`
- [Z. 490 · Titel] `Arbeitsfläche`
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
- [Z. 761 · Fortschrittsanzeige] `Aufklärung · {attempts} Versuche im letzten Level` (attempts)
- [Z. 767 · Button] `← Level 6`
- [Z. 771 · Icon] `🍱`
- [Z. 775 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 780 · Rückblick-Titel] `Die sechs Level im Rückblick:`
- [Z. 786 · Button] `Nochmal spielen`
- [Z. 789 · Button] `Abschließen ✅`

### components/games/Game6PatternGame.vue

- [Z. 205 · Icon] `🔍`
- [Z. 206 · Überschrift] `Finde das Muster`
- [Z. 209–215 · Intro-Absatz] `KI-Modelle werden nicht programmiert, sondern trainiert: Sie bekommen Beispiele – Trainingsdaten – und finden selbst heraus, welches Muster die Beispiele verbindet. Genau das spielst du jetzt durch: In jeder Runde siehst du 8 Bilder und sortierst sie in zwei Gruppen mit je 4 Bildern. Welche Regel dahintersteckt, verrät dir niemand – du findest sie selbst heraus.`
- [Z. 220 · Howto] `🖱️ Ziehen: Bild mit der Maus in eine Gruppe ziehen`
- [Z. 221 · Howto] `👆 Tippen: Bild antippen, dann Gruppe antippen (Touch)`
- [Z. 222 · Howto] `🔁 Ändern: geht jederzeit – Bild einfach neu verschieben`
- [Z. 231 · Button] `Zur Reflexion`
- [Z. 234 · Button] `Runde {firstUnsolvedRound() + 1} starten` (firstUnsolvedRound() + 1)
- [Z. 241–243 · Fortschrittsanzeige] `Screen {roundIndex + 2} von {game6Data.rounds.length + 2} · {currentRound.headline}` (roundIndex + 2, game6Data.rounds.length + 2, currentRound.headline)
- [Z. 245 · Button] `← Intro`
- [Z. 249 · Icon] `🗂️`
- [Z. 250 · Überschrift] `{currentRound.headline}: Finde das Muster` (currentRound.headline — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 252–255 · Runden-Hinweis] `Runde {roundIndex + 1} von {game6Data.rounds.length}: Sortiere die {totalImages} Bilder in die zwei Gruppen – {totalImages / 2} Bilder gehören in jede Gruppe. Du weißt noch nicht, wonach sortiert wird.` (roundIndex + 1, game6Data.rounds.length, totalImages)
- [Z. 258 · Pool-Beschriftung] `📌 Tisch – hier liegen die Bilder:`
- [Z. 280/319 · alt-Text Bildkachel] `Bild {index + 1} (Runde {currentRound.id})` (index + 1, currentRound.id)
- [Z. 285 · Hinweis leerer Pool] `Alle Bilder haben eine Gruppe ✔`
- [Z. 324 · Hinweis leere Zone] `Bilder hierher ziehen`
- [Z. 305 · Zonen-Titel] `✅ {round.groupA / round.groupB}` (**Gruppennamen stammen aus Abschnitt 2**)
- [Z. 333 · Erfolgs-Feedback] `✅ Gelöst – {totalImages} von {totalImages} Bildern richtig!` (totalImages)
- [Z. 334 · Regel-Auflösung] `🔑 Geheime Regel: {currentRound.rule}` (currentRound.rule — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 336 · Legende-Chip] `Gruppe A = {currentRound.groupA}` (currentRound.groupA — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 337 · Legende-Chip] `Gruppe B = {currentRound.groupB}` (currentRound.groupB — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 343 · Button] `Zur Reflexion` / `Zur nächsten Runde`
- [Z. 355 · Button] `Lösung überprüfen`
- [Z. 358 · Button] `↩︎ Alles zurücklegen`
- [Z. 363–365 · Hinweis] `Noch {remaining} Bild/Bilder hat/haben keine Gruppe – ordne zuerst alle {totalImages} Bilder zu.` (remaining, totalImages)
- [Z. 370 · Feedback falsch] `⚠️ {lastScore} von {totalImages} Bildern richtig zugeordnet.` (lastScore, totalImages)
- [Z. 371–374 · Feedback-Text] `Nicht aufgeben: Tausche Bilder zwischen den Gruppen und prüfe erneut. Tipp: Welche Gemeinsamkeit teilen die Bilder innerhalb einer Gruppe – und was unterscheidet die andere Gruppe?`
- [Z. 381 · Fortschrittsanzeige] `Screen 5 von 5 · Reflexion`
- [Z. 383 · Button] `← Runde 3`
- [Z. 387 · Icon] `🧩`
- [Z. 388 · Überschrift] `Reflexion`
- [Z. 391 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 392–398 · Lernbox] `KI-Modelle lernen Muster aus Trainingsdaten – nicht aus Regeln, die jemand eintippt. Du hast es gerade selbst durchgespielt: Beispiele anschauen, Hypothese bilden, prüfen, bei Fehlern umsortieren, erneut prüfen. Genau so entsteht Vorhersage aus Daten: Das Muster steckt in den Beispielen – und das Modell findet es nur, wenn es in den Daten deutlich genug enthalten ist.`
- [Z. 412 · Button] `Nochmal spielen`
- [Z. 413 · Button] `Abschließen ✅`

### components/games/Game7SheepDetector.vue

- [Z. 142 · Icon] `🐑`
- [Z. 148–155 · Intro-Absatz] `Dieses Bildmodell meldet stolz „Schaf erkannt“ – aber hat es wirklich gelernt, Schafe zu sehen? Baue jetzt drei verschiedene Bilder: Wähle für jedes Bild das Tier (Schaf, Pferd oder gar kein Tier) und den Hintergrund (Wiese, Stall oder Schnee). Schaffst du es, ein Schaf-Bild, ein Pferd-Bild und ein leeres Bild (ganz ohne Tier) so einzustellen, dass die KI auf allen dreien „Schaf erkannt“ meldet?`
- [Z. 160 · Button] `Detektor starten`
- [Z. 166 · Fortschrittsanzeige] `Screen 2 von 2 · Bild-Labor`
- [Z. 168 · Button] `← Intro`
- [Z. 172 · Icon] `🧪`
- [Z. 173 · Überschrift] `Bild-Labor`
- [Z. 176–180 · Aufgaben-Text] `Aufgabe: Stelle drei verschiedene Bilder ein – eines mit Schaf, eines mit Pferd und eines ganz ohne Tier – und bring die KI dazu, auf allen dreien „Schaf erkannt“ anzuzeigen. Ihre Regel kennt sie selbst nicht – probiere aus, worauf sie anspringt.`
- [Z. 204 · KI-Meldung] `Schaf erkannt` / `Kein Schaf erkannt`
- [Z. 210 · Formular-Label] `Tier`
- [Z. 225 · Formular-Label] `Hintergrund`
- [Z. 244 · Statuszeile] `Alle drei Zielbilder stehen! 🎉` / `Zielbilder gefunden: {targetCount} von 3` (targetCount)
- [Z. 246 · Status-Untertext] `KI meldet „Schaf erkannt“ auf {detectedCount} von 3 Bildern` (detectedCount)
- [Z. 249 · Warnhinweis] `⚠️ Zwei Bilder zeigen dieselbe Kombination – jedes Bild braucht eine eigene.`
- [Z. 255 · Debrief-Überschrift] `⚠️ Aufklärung – die Trainingsdaten-Falle`
- [Z. 257–263 · Debrief-Absatz] `Deine drei Fotos beweisen es: Auch auf dem Pferde-Foto und auf dem leeren Foto meldet die KI „Schaf erkannt“ – obwohl dort kein Schaf zu sehen ist. Die KI hat nicht wirklich gelernt, Schafe zu erkennen, sondern nur den Hintergrund. Das liegt daran, dass die Trainingsdaten schlecht und einseitig waren. Sie hat gelernt: „Wiese = Schaf“.`
- [Z. 265–268 · Debrief-Ergänzung] `Umgekehrt übersieht sie Schafe auf Stall oder Schnee komplett. Abhilfe schaffen ausgewogene Trainingsdaten – Schafe und Nicht-Schafe auf möglichst vielen verschiedenen Hintergründen.`
- [Z. 272 · Button] `Nochmal spielen`
- [Z. 275 · Button] `Abschließen ✅`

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

- [Z. 242 · Icon] `🏹`
- [Z. 254–258 · Button] `Weiter spielen — Level {unlocked}` / `Level 1 starten` (unlocked)
- [Z. 278 · Level-Chip] `Level {level.id}` (level.id; `🔒` wenn gesperrt)
- [Z. 282 · Versuche] `Versuche: {attemptsThisLevel} · Insgesamt: {attemptsTotal}` (attemptsThisLevel, attemptsTotal)
- [Z. 285 · Button] `← Intro`
- [Z. 295 · aria-label] `Schießbahn mit Zielscheibe`
- [Z. 414 · Feedback Volltreffer] `🎯 Volltreffer! Der Pfeil saß genau in der Mitte.`
- [Z. 417–419 · Feedback Ring] `⭕ Ring! Der Pfeil saß {result.distance} px {result.direction} neben der Mitte.` (result.distance, result.direction)
- [Z. 421–423 · Feedback Daneben] `💨 Daneben! {result.distance} px {result.direction} an der Scheibe vorbei.` (result.distance, result.direction)
- [Z. 178 · Richtungs-Wörter] `rechts` / `links`
- [Z. 429–431 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — nach {attemptsThisLevel} Versuch/Versuchen!` (currentLevel.id, attemptsThisLevel)
- [Z. 434 · Button] `Zur Aufklärung →` / `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 441 · aria-label] `Pfeiltyp wählen`
- [Z. 458 · Slider-Label] `Abschusswinkel`
- [Z. 469 · Winkelanzeige] `{aimDeg}°` (aimDeg, mit `+` bei positiv)
- [Z. 480 · Button] `🏹 Schießen`
- [Z. 488 · Fortschrittsanzeige] `Aufklärung · {attemptsTotal} Versuche insgesamt` (attemptsTotal)
- [Z. 494 · Button] `← Level 3`
- [Z. 502 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 513 · Button] `Nochmal spielen`
- [Z. 516 · Button] `Abschließen ✅`

### components/games/Game9HumanWorkGame.vue

- [Z. 358 · Icon] `🧑‍💻`
- [Z. 364 · Button] `Level 1 starten`
- [Z. 381 · Level-Chip] `Level {level.id}` (level.id; `🔒` wenn gesperrt)
- [Z. 384 · Versuche] `Versuche: {attempts}` (attempts)
- [Z. 386 · Button] `← Intro`
- [Z. 392 · Überschrift Level 1] `Wähle alle Bilder aus, auf denen eine Zahl zu sehen ist.`
- [Z. 420 · Auswahl-Häkchen] `✓`
- [Z. 425 · Fallback-Hinweis] `Keine Kacheln zum Spielen vorhanden.`
- [Z. 438 · Button] `Absenden`
- [Z. 445–447 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — alle {correctCount} Zahlen-Kacheln gefunden!` (currentLevel.id, correctCount)
- [Z. 450 · Button] `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 457 · Überschrift Level 2] `Verbind jedes Bild mit der passenden Beschreibung.`
- [Z. 459 · Aufgaben-Hinweis] `Klicke auf die Bilder, um sie auszuwählen.`
- [Z. 492 · Karten-Häkchen] `✓`
- [Z. 497–499 · Statuszeile] `Richtig zugeordnet: {matchedCount} von {game9Data.pairs.length} · Versuche: {attempts}` (matchedCount, game9Data.pairs.length, attempts)
- [Z. 180 · Feedback falsches Paar] `❌ Nicht zusammengehörig — probier es nochmal!`
- [Z. 511–515 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — alle {game9Data.pairs.length} Paare nach {attempts} Versuch/Versuchen!` (currentLevel.id, game9Data.pairs.length, attempts)
- [Z. 518 · Button] `Zur Aufklärung →` / `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 525 · Überschrift Level 3] `Umrande das Objekt!`
- [Z. 534 · aria-label] `Regal mit vielen Blumentöpfen`
- [Z. 554 · SVG-Fallback-Text] `Bild fehlt`
- [Z. 600 · SVG-Häkchen] `✓`
- [Z. 635–637 · Erfolgs-Text] `✅ Level {currentLevel.id} geschafft — alle {pots.length} Blumentöpfe umrandet ({wrongClicks} Fehlversuch/e)!` (currentLevel.id, pots.length, wrongClicks)
- [Z. 641 · Button] `Zur Aufklärung →` / `Weiter zu Level {currentLevel.id + 1}` (currentLevel.id + 1)
- [Z. 647–650 · Statuszeile] `Umrandet: {foundIds.length} von {pots.length} · Fehlversuche: {wrongClicks} · Versuche: {attempts}` (foundIds.length, pots.length, wrongClicks, attempts)
- [Z. 654 · Button] `💡 Lösung zeigen`
- [Z. 663 · Fortschrittsanzeige] `Aufklärung · {attempts} Versuche im letzten Level` (attempts)
- [Z. 669 · Button] `← Level 3`
- [Z. 673 · Icon] `🧑‍💻`
- [Z. 677 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 682 · Rückblick-Überschrift] `Die drei Level im Rückblick:`
- [Z. 688 · Button] `Nochmal spielen`
- [Z. 691 · Button] `Abschließen ✅`

### components/games/Game10FlashlightGame.vue

- [Z. 266 · Icon] `🔦`
- [Z. 272 · Button] `Licht an! 🔦`
- [Z. 279 · Fortschrittsanzeige] `Gefunden: {foundCount} von {zones.length}` (foundCount, zones.length)
- [Z. 281 · Button] `← Intro`
- [Z. 285 · Überschrift] `Woran erkennt eine KI Objekte?`
- [Z. 287–288 · Aufgaben-Text] `Bewege die drei Lichtkreise und decke die Bereiche auf, an denen eine KI wichtige Merkmale findet.`
- [Z. 298 · aria-label] `Schwarz verdecktes Hundebild mit drei Lichtkreisen`
- [Z. 525 · Lampen-Badge] `✓` / `{index + 1}` (index + 1)
- [Z. 547 · SVG-Häkchen] `✓`
- [Z. 560 · Checklisten-Chip] `Geheimbereich {index + 1}` (index + 1; `✓` gefunden / `○` offen)
- [Z. 566–568 · Statuszeile] `Noch dunkel — beweg die orange Taschenlampe!` / `{foundCount} von {zones.length} gefunden — weiter mit der nächsten Taschenlampe!` (foundCount, zones.length)
- [Z. 573 · Erfolgs-Text] `✅ Alle {zones.length} Bereiche gefunden!` (zones.length)
- [Z. 574 · Frage] `🔍 {scene.question}` (scene.question — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 578 · Button] `Zur Aufklärung →`
- [Z. 586 · Fortschrittsanzeige] `Aufklärung · 3 Bereiche entdeckt`
- [Z. 588 · Button] `🔦 Nochmal suchen`
- [Z. 592 · Icon] `🔦`
- [Z. 596 · Lernbox-Titel] `⚠️ Das Wichtigste`
- [Z. 601 · Rückblick-Überschrift] `Deine Fundstellen im Rückblick:`
- [Z. 602 · Listen-Item] `✓ {zone.label}` (zone.label — **stammt aus Teil A (Spiel-Daten)**)
- [Z. 607 · Button] `Nochmal spielen`
- [Z. 610 · Button] `Abschließen ✅`
