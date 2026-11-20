============================================================
GAME 5 - "Was kommt als Nächstes?" (Sequenz-Game)
Kernbereich 5 - Ersatzspiel für den Quiz-Fallback
============================================================

WAS IST DAS?
Mit einem Sprachmodell kommunizieren heißt: ihm ein Szenario
geben, das es aufnimmt und in einen Startzustand bringt
(Initialisierung) - und das es dann Schritt für Schritt
weiterspinnt. Game 5 lässt den Spieler die Modellrolle
spielen: Er sieht Sequenzen und wählt aus mehreren
Fortsetzungsoptionen jeweils die wahrscheinlichste. Die
Modell-Sicht wird durch Prozentwerte sichtbar gemacht.

ABLAUF/SCREENS (5 Bildschirme):
1) Intro - Szenario -> Initialisierung -> Fortsetzung
2) Runde 1: Zahlenfolge fortsetzen (Fibonacci, 3 Schritte,
   %-Optionen; falsch = Option wird deaktiviert + Tipp,
   richtig = Auflösung + weiter)
3) Runde 2: Chronologische Reihenfolge bringen - vier
   Bundeskanzler in der richtigen Reihenfolge anklicken
   (Rückgängig möglich; falsche Komplett-Reihenfolge = Tipp +
   Reset, richtige = Auflösung)
4) Runde 3: Bildgeschichte weiterspinnen (2 Emoji-Schritte:
   Setzling -> Baum -> Apfel). Der letzte Schritt zeigt:
   Die wahrscheinlichste Fortsetzung ist nicht die einzige
   mögliche (Kreativität/Temperatur).
5) Reflexion - "Das Wichtigste"-Box + drei aufklappbare
   Gedankenimpulse (details/summary) + Nochmal spielen /
   Abschließen.

DEMO-HINWEIS (steht auch im Spiel-Intro):
Alle Prozentwerte sind vereinfachte Beispielwerte - keine
echten Modell-Wahrscheinlichkeiten. Die Zahlenfolge folgt der
Fibonacci-Regel (jede Zahl = Summe der beiden Vorgänger);
die Prozentwerte pendeln um ~55-70 % (Beginn) bis ~58-62 %
(spaeter) - gefühlt, wie sicher sich ein Modell bei einem
klaren Muster fühlt.

DATEIEN / VERDRAHTUNG:
- games/game5.js  - das Spiel selbst (Objekt "game5",
  Muster wie game3.js: Daten oben, Screens als Methoden,
  finish() -> completeCurrentGame(5)).
- gameManager.js  - Template-Zweig "topic.id === 5" baut
  <div id="miniGameBox5"><div id="game5-container">,
  Trigger ruft startGame5() (mit requestAnimationFrame,
  damit der Container im DOM ist), startGame5() zeigt den
  Container und ruft game5.start().
- index.html      - <script src="games/game5.js"> direkt
  nach games/game3.js.
- style.css       - GAME-5-Block am Dateiende, Namespace
  "seq-*" (keine Kollisionen mit Game 1-3); Wiederverwendung
  der globalen Klassen game-screen, game-icon, game-button,
  game-progress sowie token-learn-box warn (wie in Game 3).

BADGE:
Abschließen -> completeCurrentGame(5) -> completeTopic(5)
-> Badge "Entdecker 5" (topics.js, Kernbereich 5 ersetzt
den bisherigen Quiz-Fallback für Thema 5).

LAYOUT (übernommene Fixes, gelten automatisch):
- .horizontal-section.game startet mit flex-start -> Inhalt
  beginnt fix oben (~90px), kein Sprung.
- Container-Override wie Game 1-3: weißer Kasten entfernt
  (background: transparent; box-shadow: none; ...) +
  max-height: calc(100vh - 170px); overflow-y: auto ->
  eigenes Innen-Scrollen, kein Seiten-Scroll.
- Feedback-Bereiche haben min-height, damit nichts springt.

TESTCHECKLISTE (Kernbereich 5):
1) index.html öffnen (Ctrl+F5), Thema 5 wählen.
2) Intro: Demo-Hinweis sichtbar? "Sequenzen starten".
3) Zahlenfolge: falsche Zahl klicken -> wird grau, Tipp.
   8 -> 13 -> 21 wählen, Chips wachsen mit, Auflösungen
   erscheinen; nach Schritt 3 "Zur nächsten Runde".
4) Reihenfolge: Kanzler in Reihenfolge klicken
   (Adenauer, Schmidt, Kohl, Merkel). Rückgängig testen.
   Falsche Reihenfolge -> Tipp + "Erneut versuchen".
5) Bildgeschichte: 🌳 dann 🍎 wählen; letzte Auflösung
   nennt "nicht die einzige mögliche".
6) Reflexion: Impulse aufklappen; "Abschließen" ->
   Abschlussbildschirm, Badge "Entdecker 5" erscheint.
7) Zurück-Knöpfe der Screens testen; "Nochmal spielen"
   setzt alles zurück.
8) Kein weißer Kasten, kein Seiten-Scroll, kein Sprung
   beim Start.
