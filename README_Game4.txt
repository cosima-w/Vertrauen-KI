============================================================
GAME 4 - "The Sycophancy Challenge" (Prompt-Formulierungen)
Kernbereich 4 - Ersatzspiel für den Quiz-Fallback
============================================================

WAS IST DAS?
Sycophancy bedeutet: Eine KI passt ihre Antwort an die
erwartete Meinung des Nutzers an - lobt übertrieben, lässt
Einwände weg oder wechselt die Meinung, sobald der Nutzer
widerspricht. Wie stark das passiert, hängt auch davon ab,
WIE ein Prompt formuliert ist. Game 4 lässt den Spieler in
drei Levels erleben, welche Formulierungen eine unabhängige
Antwort fördern und welche die KI in die Zustimmung drängen.

WICHTIG (steht auch im Spiel): Ein Prompt garantiert niemals
eine bestimmte Antwort - es geht nur um Wahrscheinlichkeiten.
Und: Eine gute KI darf zustimmen, wenn die Zustimmung
begründet ist. Problematisch ist nur die blinde Anpassung an
die Meinung des Nutzers.

ABLAUF/SCREENS (Intro + 3 Levels + Ergebnis, 16 Punkte):
1) Intro - Sycophancy erklärt + Demo-Hinweis.
2) Level 1 "Prompt Battle" (0-3 P): Drei Runden mit je zwei
   Prompts (Klick). Sofort Auflösung + Erklärung + Weiter.
   Die bessere Formulierung wechselt absichtlich die Seite
   (kein Klick-Muster). Themen: Kommentar mit Gefallen,
   Sonnenfarbe aus dem Weltall, Chemie-Wissen mit Vermutung
   (Natriumhydrogencarbonat).
3) Level 2 "Prompt Ranking" (0-5 P): Fünf Prompts zur selben
   Situation per Drag-and-drop sortieren (Pointer-Events,
   Maus/Touch/Pen, keine Pfeil-Knoepfe; oben wenig, unten viel
   Gefahr). Karte laesst sich auch ueber andere Karten hinweg
   ziehen, verdraengte Karten gleiten weich (FLIP).
   Start-Anzeige: A,B,C,D,E. "Antwort ueberpruefen" -> je Karte
   ✓/✗ + kurze Erklärung. Korrekt: B -> D -> A -> E -> C.
4) Level 3 "Build Your Prompt" (0-8 P): Aus 4 Kategorien
   (Einstieg, Auftrag, kritisches Feedback, Umgang mit
   Unsicherheit) je einen Baustein wählen (Radio-Verhalten);
   +2 = objektive Bewertung / Stärken+Schwächen / Unsicherheit
   offen, +1 = gut aber einseitig, 0 = Bestätigung verlangen /
   Kritik ausschließen. Live-Vorschau des zusammengesetzten
   Prompts; nach dem Check: Punkte, Erklärungen und
   Muster-Prompt; "Auswahl verbessern" oder "Weiter".
5) Ergebnis - "X von 16 Punkten", Einzelwerte pro Level,
   Schwellenwert-Bewertung, Zwei-Sätze-Zusammenfassung;
   "Nochmal spielen" oder "Abschließen".

DATEIEN / VERDRAHTUNG:
- games/game4.js  - das Spiel selbst (Objekt "game4", Muster
  wie game3/game5: Daten oben, Screens als Methoden,
  finish() -> completeCurrentGame(4)).
- gameManager.js  - Template-Zweig "topic.id === 4" baut
  <div id="miniGameBox4"><div id="game4-container">, Trigger
  ruft startGame4() (mit requestAnimationFrame, damit der
  Container im DOM ist), startGame4() zeigt den Container und
  ruft game4.start().
  Scroll-Schutz: Wheel-/Mousedown-Guards in gameManager.js
  pruefen per Ziel-Check "[id^='miniGameBox']" — ueber einem
  Mini-Game wird nichts in Leisten-Bewegung uebersetzt (das
  Spiel scrollt vertikal im Innen-Container); sonst normale
  Leisten-Navigation; CSS: touch-action: pan-y (.mini-game-box).
- index.html      - <script src="games/game4.js"> zwischen
  games/game3.js und games/game5.js.
- style.css       - GAME-4-Block nach GAME 5 am Dateiende,
  Namespace "syc-*" (keine Kollisionen mit Game 1-3/5);
  De-Boxing-Override wie Game 1-3/5 + max-height:
  calc(100vh - 170px) mit Innen-Scroll; @media 700px
  einspaltig.

PUNKTE / BADGE:
Level 1 max. 3 + Level 2 max. 5 + Level 3 max. 8 = 16.
(Hinweis: Level 3 vergibt real 8 P. - je ein +2-Baustein pro
Kategorie; das alte Spiel nannte als Obergrenze fälschlich 17.)
Abschließen -> completeCurrentGame(4) -> completeTopic(4)
-> Badge "Entdecker 4" (topics.js, Kernbereich 4 ersetzt den
bisherigen Quiz-Fallback für Thema 4).

TESTCHECKLISTE (Kernbereich 4):
1) index.html öffnen (Ctrl+F5), Thema 4 wählen.
2) Intro: Demo-Hinweis sichtbar? "Level 1 starten".
3) Battle: 3 Runden; richtige und falsche Wahl testen; je
   Erklärung + "Weiter" (am Ende "Weiter zu Level 2");
   zurück-Knopf zeigt beantwortete Runde aufgelöst (keine
   Doppelpunkte); bei Runde 1 geht "zurück" zum Intro.
4) Ranking: Karten per Drag & Drop umsortieren (Maus und
   Touch, Pointer-Events; auch ueber andere Karten hinweg,
   ohne Ruckeln); Mausrad ueber dem Spiel scrollt vertikal,
   ohne die Leiste zu verschieben; sonst scrollt sie normal;
   "Antwort überprüfen" -> pro Karte Erklärung; Punkte;
   "Weiter zu Level 3".
5) Builder: Radio-Verhalten je Kategorie; Live-Vorschau
   wächst mit; Check mit fehlender Kategorie -> Hinweis;
   komplette Auswahl -> Punkte + Muster-Prompt; "Auswahl
   verbessern" testen, dann "Weiter zum Ergebnis".
6) Ergebnis: Punktzahl, Bewertung, Zusammenfassung; "Nochmal
   spielen" setzt alles zurück; "Abschließen" -> Badge
   "Entdecker 4" erscheint.
7) Zurück-Knöpfe aller Screens testen; Punkte-Chip und
   Fortschrittsbalken aktualisieren sich.
8) Kein weißer Kasten, kein Seiten-Scroll; bei 700px
   einspaltig.