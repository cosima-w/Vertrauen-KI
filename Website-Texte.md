# Website-Texte – Katalog (Themen & Oberfläche)

_Stand: 20.11.2026 · **Die Texte der 10 Spiele stehen in der separaten Datei `Spiele-Texte.md`.**_

## So bearbeitest du diesen Katalog

- **Abschnitt 1:** Ändere nur den Text UNTER einer `→`-Zeile. Die `→`-Zeile selbst (den Pfad in Backticks) nicht verändern – sie sagt mir, wo der Text im Code liegt.
- **Abschnitt 2 (Oberfläche):** Ändere den Text in den `Backticks`; die `[Zeile · Rolle]`-Angabe stehen lassen.
- `{...}` in geschweiften Klammern sind Platzhalter, die das Spiel zur Laufzeit ausfüllt – **nicht löschen**.
- HTML-Tags wie `<strong>`/`<br>` sind Formatierung – behalte sie, wenn fette Wörter erhalten bleiben sollen.
- **Text leeren** (Element bleibt, zeigt aber nichts mehr): `[LEER]` — in Abschnitt 1 unter die `→`-Zeile schreiben, in Abschnitt 2 statt des Texts in die Backticks.
- **Komplett löschen** (Element/Absatz verschwindet ganz von der Seite): `[LÖSCHEN]` — gleiche Platzierung wie `[LEER]`. Ganze Blöcke (z. B. einen Detail-Absatz mit Titel): jede Zeile des Blocks markieren, ich entferne dann alles zusammen.
- Texte, die du nicht änderst, einfach stehen lassen.

---

# 1) Themen-Inhalte — `src/data/topics.js`

## Thema 1 – Kernbereich 1

→ `topics[0].name`
Kernbereich 1

→ `topics[0].description`
Dies ist die Hauptinformation zu Kernbereich 1. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[0].details[0].title`
Grundlagen

→ `topics[0].details[0].text`
Hier stehen die grundlegenden Informationen zu Kernbereich 1.

→ `topics[0].details[1].title`
Zusammenhänge

→ `topics[0].details[1].text`
Kernbereich 1 steht mit anderen Themen in Verbindung.

→ `topics[0].details[2].title`
Praxis

→ `topics[0].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[0].details[3].title`
Vertiefung

→ `topics[0].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[0].quiz.question`
Welche Aussage passt zu Kernbereich 1?

→ `topics[0].quiz.options[0]`
Grundwissen zu Kernbereich 1

→ `topics[0].quiz.options[1]`
Ein zufälliger Begriff ohne Bezug

→ `topics[0].quiz.options[2]`
Keine der Aussagen

→ `topics[0].quiz.options[3]`
Eine andere Kategorie

→ `topics[0].badge.name`
Entdecker 1

## Thema 2 – Kernbereich 2

→ `topics[1].name`
Kernbereich 2

→ `topics[1].description`
Dies ist die Hauptinformation zu Kernbereich 2. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[1].details[0].title`
Grundlagen

→ `topics[1].details[0].text`
Hier stehen die grundlegenden Informationen zu Kernbereich 2.

→ `topics[1].details[1].title`
Zusammenhänge

→ `topics[1].details[1].text`
Kernbereich 2 steht mit anderen Themen in Verbindung.

→ `topics[1].details[2].title`
Praxis

→ `topics[1].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[1].details[3].title`
Vertiefung

→ `topics[1].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[1].quiz.question`
Was gehört direkt zu Kernbereich 2?

→ `topics[1].quiz.options[0]`
Ein anderes Thema

→ `topics[1].quiz.options[1]`
Ein wichtiger Aspekt von Kernbereich 2

→ `topics[1].quiz.options[2]`
Nichts davon

→ `topics[1].quiz.options[3]`
Nur ein Beispiel ohne Zusammenhang

→ `topics[1].badge.name`
Entdecker 2

## Thema 3 – Kernbereich 3

→ `topics[2].name`
Kernbereich 3

→ `topics[2].description`
Dies ist die Hauptinformation zu Kernbereich 3. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[2].details[0].title`
Grundlagen

→ `topics[2].details[0].text`
Hier stehen die grundlegenden Informationen zu Kernbereich 3.

→ `topics[2].details[1].title`
Zusammenhänge

→ `topics[2].details[1].text`
Kernbereich 3 steht mit anderen Themen in Verbindung.

→ `topics[2].details[2].title`
Praxis

→ `topics[2].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[2].details[3].title`
Vertiefung

→ `topics[2].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[2].quiz.question`
Was ist bei Kernbereich 3 besonders wichtig?

→ `topics[2].quiz.options[0]`
Nur die Darstellung

→ `topics[2].quiz.options[1]`
Nur das Design

→ `topics[2].quiz.options[2]`
Die zentralen Inhalte von Kernbereich 3

→ `topics[2].quiz.options[3]`
Keine Vorbereitung

→ `topics[2].badge.name`
Entdecker 3

## Thema 4 – Kernbereich 4

→ `topics[3].name`
Kernbereich 4

→ `topics[3].description`
Dies ist die Hauptinformation zu Kernbereich 4. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[3].details[0].title`
Grundlagen

→ `topics[3].details[0].text`
Hier stehen die grundlegenden Informationen zu Kernbereich 4.

→ `topics[3].details[1].title`
Zusammenhänge

→ `topics[3].details[1].text`
Kernbereich 4 steht mit anderen Themen in Verbindung.

→ `topics[3].details[2].title`
Praxis

→ `topics[3].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[3].details[3].title`
Vertiefung

→ `topics[3].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[3].quiz.question`
Welche Aussage passt zu Kernbereich 4?

→ `topics[3].quiz.options[0]`
Grundwissen zu Kernbereich 4

→ `topics[3].quiz.options[1]`
Ein zufälliger Begriff ohne Bezug

→ `topics[3].quiz.options[2]`
Keine der Aussagen

→ `topics[3].quiz.options[3]`
Eine andere Kategorie

→ `topics[3].badge.name`
Entdecker 4

## Thema 5 – Kernbereich 5

→ `topics[4].name`
Kernbereich 5

→ `topics[4].description`
Dies ist die Hauptinformation zu Kernbereich 5. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[4].details[0].title`
Grundlagen

→ `topics[4].details[0].text`
Hier stehen die grundlegenden Informationen zu Kernbereich 5.

→ `topics[4].details[1].title`
Zusammenhänge

→ `topics[4].details[1].text`
Kernbereich 5 steht mit anderen Themen in Verbindung.

→ `topics[4].details[2].title`
Praxis

→ `topics[4].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[4].details[3].title`
Vertiefung

→ `topics[4].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[4].quiz.question`
Was gehört direkt zu Kernbereich 5?

→ `topics[4].quiz.options[0]`
Ein anderes Thema

→ `topics[4].quiz.options[1]`
Ein wichtiger Aspekt von Kernbereich 5

→ `topics[4].quiz.options[2]`
Nichts davon

→ `topics[4].quiz.options[3]`
Nur ein Beispiel ohne Zusammenhang

→ `topics[4].badge.name`
Entdecker 5

## Thema 6 – Technik 1

→ `topics[5].name`
Technik 1

→ `topics[5].description`
Dies ist die Hauptinformation zu Technik 1. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[5].details[0].title`
Grundlagen

→ `topics[5].details[0].text`
Hier stehen die grundlegenden Informationen zu Technik 1.

→ `topics[5].details[1].title`
Zusammenhänge

→ `topics[5].details[1].text`
Technik 1 steht mit anderen Themen in Verbindung.

→ `topics[5].details[2].title`
Praxis

→ `topics[5].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[5].details[3].title`
Vertiefung

→ `topics[5].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[5].quiz.question`
Was ist bei Technik 1 besonders wichtig?

→ `topics[5].quiz.options[0]`
Nur die Darstellung

→ `topics[5].quiz.options[1]`
Nur das Design

→ `topics[5].quiz.options[2]`
Die zentralen Inhalte von Technik 1

→ `topics[5].quiz.options[3]`
Keine Vorbereitung

→ `topics[5].badge.name`
Entdecker 6

## Thema 7 – Technik 2

→ `topics[6].name`
Technik 2

→ `topics[6].description`
Dies ist die Hauptinformation zu Technik 2. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[6].details[0].title`
Grundlagen

→ `topics[6].details[0].text`
Hier stehen die grundlegenden Informationen zu Technik 2.

→ `topics[6].details[1].title`
Zusammenhänge

→ `topics[6].details[1].text`
Technik 2 steht mit anderen Themen in Verbindung.

→ `topics[6].details[2].title`
Praxis

→ `topics[6].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[6].details[3].title`
Vertiefung

→ `topics[6].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[6].quiz.question`
Welche Aussage passt zu Technik 2?

→ `topics[6].quiz.options[0]`
Grundwissen zu Technik 2

→ `topics[6].quiz.options[1]`
Ein zufälliger Begriff ohne Bezug

→ `topics[6].quiz.options[2]`
Keine der Aussagen

→ `topics[6].quiz.options[3]`
Eine andere Kategorie

→ `topics[6].badge.name`
Entdecker 7

## Thema 8 – Technik 3

→ `topics[7].name`
Technik 3

→ `topics[7].description`
Dies ist die Hauptinformation zu Technik 3. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[7].details[0].title`
Grundlagen

→ `topics[7].details[0].text`
Hier stehen die grundlegenden Informationen zu Technik 3.

→ `topics[7].details[1].title`
Zusammenhänge

→ `topics[7].details[1].text`
Technik 3 steht mit anderen Themen in Verbindung.

→ `topics[7].details[2].title`
Praxis

→ `topics[7].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[7].details[3].title`
Vertiefung

→ `topics[7].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[7].quiz.question`
Was gehört direkt zu Technik 3?

→ `topics[7].quiz.options[0]`
Ein anderes Thema

→ `topics[7].quiz.options[1]`
Ein wichtiger Aspekt von Technik 3

→ `topics[7].quiz.options[2]`
Nichts davon

→ `topics[7].quiz.options[3]`
Nur ein Beispiel ohne Zusammenhang

→ `topics[7].badge.name`
Entdecker 8

## Thema 9 – Technik 4

→ `topics[8].name`
Technik 4

→ `topics[8].description`
Dies ist die Hauptinformation zu Technik 4. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[8].details[0].title`
Grundlagen

→ `topics[8].details[0].text`
Hier stehen die grundlegenden Informationen zu Technik 4.

→ `topics[8].details[1].title`
Zusammenhänge

→ `topics[8].details[1].text`
Technik 4 steht mit anderen Themen in Verbindung.

→ `topics[8].details[2].title`
Praxis

→ `topics[8].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[8].details[3].title`
Vertiefung

→ `topics[8].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[8].quiz.question`
Was ist bei Technik 4 besonders wichtig?

→ `topics[8].quiz.options[0]`
Nur die Darstellung

→ `topics[8].quiz.options[1]`
Nur das Design

→ `topics[8].quiz.options[2]`
Die zentralen Inhalte von Technik 4

→ `topics[8].quiz.options[3]`
Keine Vorbereitung

→ `topics[8].badge.name`
Entdecker 9

## Thema 10 – Technik 5

→ `topics[9].name`
Technik 5

→ `topics[9].description`
Dies ist die Hauptinformation zu Technik 5. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[9].details[0].title`
Grundlagen

→ `topics[9].details[0].text`
Hier stehen die grundlegenden Informationen zu Technik 5.

→ `topics[9].details[1].title`
Zusammenhänge

→ `topics[9].details[1].text`
Technik 5 steht mit anderen Themen in Verbindung.

→ `topics[9].details[2].title`
Praxis

→ `topics[9].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[9].details[3].title`
Vertiefung

→ `topics[9].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[9].quiz.question`
Welche Aussage passt zu Technik 5?

→ `topics[9].quiz.options[0]`
Grundwissen zu Technik 5

→ `topics[9].quiz.options[1]`
Ein zufälliger Begriff ohne Bezug

→ `topics[9].quiz.options[2]`
Keine der Aussagen

→ `topics[9].quiz.options[3]`
Eine andere Kategorie

→ `topics[9].badge.name`
Entdecker 10

## Thema 11 – Theorie 1

→ `topics[10].name`
Theorie 1

→ `topics[10].description`
Dies ist die Hauptinformation zu Theorie 1. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[10].details[0].title`
Grundlagen

→ `topics[10].details[0].text`
Hier stehen die grundlegenden Informationen zu Theorie 1.

→ `topics[10].details[1].title`
Zusammenhänge

→ `topics[10].details[1].text`
Theorie 1 steht mit anderen Themen in Verbindung.

→ `topics[10].details[2].title`
Praxis

→ `topics[10].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[10].details[3].title`
Vertiefung

→ `topics[10].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[10].quiz.question`
Was gehört direkt zu Theorie 1?

→ `topics[10].quiz.options[0]`
Ein anderes Thema

→ `topics[10].quiz.options[1]`
Ein wichtiger Aspekt von Theorie 1

→ `topics[10].quiz.options[2]`
Nichts davon

→ `topics[10].quiz.options[3]`
Nur ein Beispiel ohne Zusammenhang

→ `topics[10].badge.name`
Entdecker 11

## Thema 12 – Theorie 2

→ `topics[11].name`
Theorie 2

→ `topics[11].description`
Dies ist die Hauptinformation zu Theorie 2. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[11].details[0].title`
Grundlagen

→ `topics[11].details[0].text`
Hier stehen die grundlegenden Informationen zu Theorie 2.

→ `topics[11].details[1].title`
Zusammenhänge

→ `topics[11].details[1].text`
Theorie 2 steht mit anderen Themen in Verbindung.

→ `topics[11].details[2].title`
Praxis

→ `topics[11].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[11].details[3].title`
Vertiefung

→ `topics[11].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[11].quiz.question`
Was ist bei Theorie 2 besonders wichtig?

→ `topics[11].quiz.options[0]`
Nur die Darstellung

→ `topics[11].quiz.options[1]`
Nur das Design

→ `topics[11].quiz.options[2]`
Die zentralen Inhalte von Theorie 2

→ `topics[11].quiz.options[3]`
Keine Vorbereitung

→ `topics[11].badge.name`
Entdecker 12

## Thema 13 – Theorie 3

→ `topics[12].name`
Theorie 3

→ `topics[12].description`
Dies ist die Hauptinformation zu Theorie 3. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[12].details[0].title`
Grundlagen

→ `topics[12].details[0].text`
Hier stehen die grundlegenden Informationen zu Theorie 3.

→ `topics[12].details[1].title`
Zusammenhänge

→ `topics[12].details[1].text`
Theorie 3 steht mit anderen Themen in Verbindung.

→ `topics[12].details[2].title`
Praxis

→ `topics[12].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[12].details[3].title`
Vertiefung

→ `topics[12].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[12].quiz.question`
Welche Aussage passt zu Theorie 3?

→ `topics[12].quiz.options[0]`
Grundwissen zu Theorie 3

→ `topics[12].quiz.options[1]`
Ein zufälliger Begriff ohne Bezug

→ `topics[12].quiz.options[2]`
Keine der Aussagen

→ `topics[12].quiz.options[3]`
Eine andere Kategorie

→ `topics[12].badge.name`
Entdecker 13

## Thema 14 – Theorie 4

→ `topics[13].name`
Theorie 4

→ `topics[13].description`
Dies ist die Hauptinformation zu Theorie 4. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[13].details[0].title`
Grundlagen

→ `topics[13].details[0].text`
Hier stehen die grundlegenden Informationen zu Theorie 4.

→ `topics[13].details[1].title`
Zusammenhänge

→ `topics[13].details[1].text`
Theorie 4 steht mit anderen Themen in Verbindung.

→ `topics[13].details[2].title`
Praxis

→ `topics[13].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[13].details[3].title`
Vertiefung

→ `topics[13].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[13].quiz.question`
Was gehört direkt zu Theorie 4?

→ `topics[13].quiz.options[0]`
Ein anderes Thema

→ `topics[13].quiz.options[1]`
Ein wichtiger Aspekt von Theorie 4

→ `topics[13].quiz.options[2]`
Nichts davon

→ `topics[13].quiz.options[3]`
Nur ein Beispiel ohne Zusammenhang

→ `topics[13].badge.name`
Entdecker 14

## Thema 15 – Theorie 5

→ `topics[14].name`
Theorie 5

→ `topics[14].description`
Dies ist die Hauptinformation zu Theorie 5. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[14].details[0].title`
Grundlagen

→ `topics[14].details[0].text`
Hier stehen die grundlegenden Informationen zu Theorie 5.

→ `topics[14].details[1].title`
Zusammenhänge

→ `topics[14].details[1].text`
Theorie 5 steht mit anderen Themen in Verbindung.

→ `topics[14].details[2].title`
Praxis

→ `topics[14].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[14].details[3].title`
Vertiefung

→ `topics[14].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[14].quiz.question`
Was ist bei Theorie 5 besonders wichtig?

→ `topics[14].quiz.options[0]`
Nur die Darstellung

→ `topics[14].quiz.options[1]`
Nur das Design

→ `topics[14].quiz.options[2]`
Die zentralen Inhalte von Theorie 5

→ `topics[14].quiz.options[3]`
Keine Vorbereitung

→ `topics[14].badge.name`
Entdecker 15

## Thema 16 – Zukunft 1

→ `topics[15].name`
Zukunft 1

→ `topics[15].description`
Dies ist die Hauptinformation zu Zukunft 1. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[15].details[0].title`
Grundlagen

→ `topics[15].details[0].text`
Hier stehen die grundlegenden Informationen zu Zukunft 1.

→ `topics[15].details[1].title`
Zusammenhänge

→ `topics[15].details[1].text`
Zukunft 1 steht mit anderen Themen in Verbindung.

→ `topics[15].details[2].title`
Praxis

→ `topics[15].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[15].details[3].title`
Vertiefung

→ `topics[15].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[15].quiz.question`
Welche Aussage passt zu Zukunft 1?

→ `topics[15].quiz.options[0]`
Grundwissen zu Zukunft 1

→ `topics[15].quiz.options[1]`
Ein zufälliger Begriff ohne Bezug

→ `topics[15].quiz.options[2]`
Keine der Aussagen

→ `topics[15].quiz.options[3]`
Eine andere Kategorie

→ `topics[15].badge.name`
Entdecker 16

## Thema 17 – Zukunft 2

→ `topics[16].name`
Zukunft 2

→ `topics[16].description`
Dies ist die Hauptinformation zu Zukunft 2. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[16].details[0].title`
Grundlagen

→ `topics[16].details[0].text`
Hier stehen die grundlegenden Informationen zu Zukunft 2.

→ `topics[16].details[1].title`
Zusammenhänge

→ `topics[16].details[1].text`
Zukunft 2 steht mit anderen Themen in Verbindung.

→ `topics[16].details[2].title`
Praxis

→ `topics[16].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[16].details[3].title`
Vertiefung

→ `topics[16].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[16].quiz.question`
Was gehört direkt zu Zukunft 2?

→ `topics[16].quiz.options[0]`
Ein anderes Thema

→ `topics[16].quiz.options[1]`
Ein wichtiger Aspekt von Zukunft 2

→ `topics[16].quiz.options[2]`
Nichts davon

→ `topics[16].quiz.options[3]`
Nur ein Beispiel ohne Zusammenhang

→ `topics[16].badge.name`
Entdecker 17

## Thema 18 – Zukunft 3

→ `topics[17].name`
Zukunft 3

→ `topics[17].description`
Dies ist die Hauptinformation zu Zukunft 3. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[17].details[0].title`
Grundlagen

→ `topics[17].details[0].text`
Hier stehen die grundlegenden Informationen zu Zukunft 3.

→ `topics[17].details[1].title`
Zusammenhänge

→ `topics[17].details[1].text`
Zukunft 3 steht mit anderen Themen in Verbindung.

→ `topics[17].details[2].title`
Praxis

→ `topics[17].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[17].details[3].title`
Vertiefung

→ `topics[17].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[17].quiz.question`
Was ist bei Zukunft 3 besonders wichtig?

→ `topics[17].quiz.options[0]`
Nur die Darstellung

→ `topics[17].quiz.options[1]`
Nur das Design

→ `topics[17].quiz.options[2]`
Die zentralen Inhalte von Zukunft 3

→ `topics[17].quiz.options[3]`
Keine Vorbereitung

→ `topics[17].badge.name`
Entdecker 18

## Thema 19 – Zukunft 4

→ `topics[18].name`
Zukunft 4

→ `topics[18].description`
Dies ist die Hauptinformation zu Zukunft 4. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[18].details[0].title`
Grundlagen

→ `topics[18].details[0].text`
Hier stehen die grundlegenden Informationen zu Zukunft 4.

→ `topics[18].details[1].title`
Zusammenhänge

→ `topics[18].details[1].text`
Zukunft 4 steht mit anderen Themen in Verbindung.

→ `topics[18].details[2].title`
Praxis

→ `topics[18].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[18].details[3].title`
Vertiefung

→ `topics[18].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[18].quiz.question`
Welche Aussage passt zu Zukunft 4?

→ `topics[18].quiz.options[0]`
Grundwissen zu Zukunft 4

→ `topics[18].quiz.options[1]`
Ein zufälliger Begriff ohne Bezug

→ `topics[18].quiz.options[2]`
Keine der Aussagen

→ `topics[18].quiz.options[3]`
Eine andere Kategorie

→ `topics[18].badge.name`
Entdecker 19

## Thema 20 – Zukunft 5

→ `topics[19].name`
Zukunft 5

→ `topics[19].description`
Dies ist die Hauptinformation zu Zukunft 5. Hier kannst du später deinen eigenen Beschreibungstext für dieses Thema eintragen.

→ `topics[19].details[0].title`
Grundlagen

→ `topics[19].details[0].text`
Hier stehen die grundlegenden Informationen zu Zukunft 5.

→ `topics[19].details[1].title`
Zusammenhänge

→ `topics[19].details[1].text`
Zukunft 5 steht mit anderen Themen in Verbindung.

→ `topics[19].details[2].title`
Praxis

→ `topics[19].details[2].text`
Hier können Beispiele, Anwendungen und interessante Fakten stehen.

→ `topics[19].details[3].title`
Vertiefung

→ `topics[19].details[3].text`
Hier kannst du weiterführende Informationen und Quellen hinterlegen.

→ `topics[19].quiz.question`
Was gehört direkt zu Zukunft 5?

→ `topics[19].quiz.options[0]`
Ein anderes Thema

→ `topics[19].quiz.options[1]`
Ein wichtiger Aspekt von Zukunft 5

→ `topics[19].quiz.options[2]`
Nichts davon

→ `topics[19].quiz.options[3]`
Nur ein Beispiel ohne Zusammenhang

→ `topics[19].badge.name`
Entdecker 20

---

# 2) Oberfläche — Texte in den Vue-Komponenten (ohne Spiele)

_Die Oberflächen-Texte der 10 Spiele (inkl. der beiden Panorama-Seiten) stehen in **Spiele-Texte.md**, Teil B._

Diese Texte stehen **direkt im Code der Komponenten** (nicht in den Daten-Dateien oben).

**Format in diesem Abschnitt:** `[Zeile · Rolle]` gefolgt vom Text in \`Backticks\`. Auch hier gilt: Nur den Text in den Backticks ändern, die Zeilen-Angabe stehen lassen.

- `{...}` = dynamische Teile (Zahlen, Namen), die das Spiel zur Laufzeit einsetzt — Struktur behalten.
- Zeilennummern können sich verschieben, wenn ich Texte einpflege — sie dienen nur der Orientierung.

## Browser-Tab — `index.html`

- [Z. 7 · Titel des Browser-Tabs] `Vite App`

## App-Rahmen, Garten & Fortschritt

### components/garden/GardenView.vue

- [Z. 76 · Bedienungshinweis] `🖱️ Scrollen = Zoom | Ziehen = Bewegen | Klick = Details`

### components/garden/TopicNode.vue

- [Z. 26 · alt-Text] `{props.topic.name}` (props.topic.name — **stammt aus Abschnitt 1, topics[i].name**)
- [Z. 30 · Themen-Label] `{props.topic.name}` (props.topic.name — **stammt aus Abschnitt 1**)
- [Z. 83 · Häkchen am abgeschlossenen Thema (CSS content)] `V`

### components/progress/ProgressPanel.vue

- [Z. 30 · Label] `Mein Fortschritt`
- [Z. 31 · Fortschrittsanzeige] `{completed} / {total}` (completed, total)
- [Z. 37 · Button] `🏆 Abzeichen {badgeCount}` (badgeCount)

### components/progress/BadgesOverlay.vue

- [Z. 22 · aria-label] `Abzeichen schließen`
- [Z. 25–26 · Schließen-Button] `close`-Icon — weißes Rundrechteck mit orangem Rahmen und × (FigCraft Node 185, als `img` 34×34; der Button ist nur die Klickfläche — seit 12/2026, vorher Textglyph `×` auf grauem Kreis)
- [Z. 28 · Icon] `🏆`
- [Z. 29 · Überschrift] `Meine Abzeichen`
- [Z. 31 · Statuszeile] `{earnedTopics.length} von {topics.length} Abzeichen gesammelt` (earnedTopics.length, topics.length)
- [Z. 36 · alt-Text] `{topic.badge.name}` (topic.badge.name — **stammt aus Abschnitt 1, topics[i].badge.name**)
- [Z. 38 · Badge-Status] `✓ Erhalten`
- [Z. 43–44 · Leerzustand] `Noch kein Abzeichen gesammelt. Schließe ein Thema mit dem Quiz oder Mini-Spiel ab.`

## Themen-Fenster (Modal)

### components/modal/TopicModal.vue

- [Z. 140 · aria-label Schließen-Button] `Schließen`
- [Z. 154–156 · Schließen-Button] `close`-Icon — weißes Rundrechteck mit orangem Rahmen und × (FigCraft Node 185, als `img` 35×35; der Button ist nur die Klickfläche — seit 12/2026, vorher Textglyph `×`)
- [Z. 158–168 · Buttons Großansicht (ternär)] `Overlay verkleinern` / `Große Ansicht öffnen` · Symbole: `minimize`-Icon (Pfeile zur Ecke, FigCraft Node 194) ausgeklappt / `maximize`-Icon (Pfeile nach außen, FigCraft Node 178) eingeklappt — weißes Rundrechteck mit orangem Rahmen als `img`; der Button ist nur die Klickfläche mit Schatten (seit 12/2026, vorher Textglyphen `↙` / `↗`)
- [Z. 179 · Abschnitts-Label] `01 / THEMA`
- [Z. 193 · Abschnitts-Label] `02 / INFORMATION`
- [Z. 195 · Überschrift] `Entdecke das Thema`
- [Z. 210 · Abschnitts-Label] `03 / MINI GAME`
- [Z. 222 · Abschnitts-Label] `04 / VERWANDTE THEMEN`
- [Z. 224 · Überschrift] `Verwandte Themen`
- [Z. 226 · Absatz] `Entdecke weitere Themen aus deinem digitalen Garten.`

### components/modal/TopicDetails.vue

- [Z. 40 · Erfolgs-Label] `✓ Thema abgeschlossen`
- [Z. 43 · Überschrift] `Informationen`
- [Z. 45 · Hinweistext] `Klicke oben links auf den Pfeil, um die ausführliche Ansicht zu öffnen.`

### components/modal/QuizView.vue

- [Z. 30 · Feedback richtige Antwort] `🎉 Richtig! Das Thema ist abgeschlossen.`
- [Z. 34 · Feedback falsche Antwort] `Die richtige Antwort ist markiert.`
- [Z. 42 · Überschrift] `🧠 Mini-Game`

### components/modal/CompletionOverlay.vue

- [Z. 15 · Deko-Symbole] `✦ ✨ ✦`
- [Z. 16 · Icon] `🏆`
- [Z. 17 · Überschrift] `Geschafft!`
- [Z. 18 · Absatz] `Du hast {props.topic.name} abgeschlossen.` (props.topic.name — **stammt aus Abschnitt 1**)
- [Z. 23 · Badge-Label] `NEUES ABZEICHEN`
- [Z. 28 · Button] `Weiter`

## Kleine Anmerkungen (keine Texte)

- `index.html` Z. 2: `<html lang="">` ist leer — hier gehört sprachtechnisch `lang="de"` hin (mache ich mit, wenn du willst).
- Der Browser-Tab-Titel steht auf dem Vite-Platzhalter `Vite App` (siehe oben) — lohnt sich zu ändern.
- Einträge mit dem Vermerk „stammt aus Abschnitt 1“ (z. B. Themen-Namen, die an anderer Stelle angezeigt werden) bitte nur in Abschnitt 1 ändern.
