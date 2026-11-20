============================================================
GAME 6 - "Finde das Muster" (Sortier-Spiel mit Drag & Drop)
Kernbereich 6 - Ersatzspiel für den Quiz-Fallback
============================================================

WAS IST DAS?
KI-Modelle werden nicht programmiert, sondern trainiert: Sie
bekommen Beispiele (Trainingsdaten) und finden selbst heraus,
welches Muster die Daten verbindet. Game 6 lässt den Spieler
denselben Prozess durchlaufen: Pro Runde 8 Bilder, zwei
namenlose Zielgruppen ("Gruppe A" / "Gruppe B"), keine Angabe,
wonach sortiert wird. Erst nach erfolgreichem Sortieren wird
die geheime Regel aufgedeckt - dann startet die nächste Runde
mit einer neuen, verborgenen Regel.

ABLAUF / SCREENS (5 Bildschirme):
1) Intro - Idee + Bedienung (Ziehen oder Tippen)
2) Runde 1: Farben (rot vs. blau)
3) Runde 2: Formen (rund vs. eckig)
4) Runde 3: Tiere (kann fliegen vs. kann nicht fliegen)
5) Reflexion - "Das Wichtigste"-Box + drei aufklappbare
   Gedankenimpulse (details/summary) + Nochmal spielen /
   Abschließen.

BEDIENUNG:
- Drag & Drop (Desktop): Bild in eine Gruppe ziehen; der
  Tisch ("Pool") nimmt Bilder auch wieder auf.
- Tippen (Touch): Bild antippen (wird grün markiert), dann
  Ziel-Gruppe antippen.
- "Lösung überprüfen" zählt richtige Zuordnungen ("X von 8
  Bildern richtig"). Solange Bilder ohne Gruppe sind, ist
  der Knopf deaktiviert.
- Falsch? Umsortieren und erneut prüfen ist jederzeit
  möglich. "Alles zurücklegen" leert beide Gruppen.
- Gelöst: Aufdeckung (Regel + echte Gruppen-Namen) +
  "Zur nächsten Runde". Nach Runde 3 folgt die Reflexion.
- Zurück-Knöpfe behalten den Spielstand (Fortsetzen ab
  der angefangenen Runde).

BILDER / BILDVERWALTUNG:
- Ordner: images/game6/
- Format: PNG, quadratisch 500 x 500 px (1:1)
- Namensmuster: r<Runde>_<Nr>.png, Nr. zweistellig
  (r1_01.png ... r3_08.png)
- Gruppen-Konvention: 01-04 = Gruppe A, 05-08 = Gruppe B
- Die Zuordnung steht zusätzlich explizit in der Datendatei
  (games/game6.js, Array "game6Rounds": src + group je Bild).
- Geheime Regeln liegen AUSSCHLIESSLICH in games/game6.js:
  rule (Regel-Satz), groupA/groupB (Aufdeckung), lesson
  (kurzer KI-Bezug). Die Bilder selbst enthalten keine
  Regel-Infos.
- Die Anzeigereihenfolge wird pro Runde gemischt, damit die
  Nummern-Konvention nicht als Lösungshilfe durchscheint.

NEUE RUNDE ERGÄNZEN (z. B. Runde 4):
1) 8 neue Bilder erstellen (PNG, 500 x 500):
   r4_01.png - r4_04.png = Gruppe A,
   r4_05.png - r4_08.png = Gruppe B.
2) Bilder nach images/game6/ kopieren.
3) In games/game6.js einen neuen Eintrag ans game6Rounds-
   Array anhängen (images-Liste + Texte) - sonst nichts.
   Das Spiel durchläuft automatisch alle Einträge.

DATEIEN / VERDRAHTUNG:
- games/game6.js  - das Spiel selbst (Objekt "game6", Muster
  wie game3/game5: Daten oben, Screens als Methoden,
  finish() -> completeCurrentGame(6)).
- gameManager.js  - Template-Zweig "topic.id === 6" baut
  <div id="miniGameBox6"><div id="game6-container">,
  Trigger ruft startGame6() (mit requestAnimationFrame,
  damit der Container im DOM ist), startGame6() zeigt den
  Container und ruft game6.start().
- index.html      - <script src="games/game6.js"> direkt
  nach games/game5.js.
- style.css       - GAME-6-Block am Dateiende, Namespace
  "ptn-*" (keine Kollisionen mit Game 1-5); Wiederverwendung
  der globalen Klassen game-screen, game-icon, game-button,
  game-progress sowie token-learn-box warn (wie in Game 3/5).

BADGE:
Abschließen -> completeCurrentGame(6) -> completeTopic(6)
-> Badge "Entdecker 6" (topics.js; Kernbereich 6 ersetzt
den bisherigen Quiz-Fallback für Thema 6 "Technik 1").

LAYOUT (übernommene Fixes, gelten automatisch):
- .horizontal-section.game startet mit flex-start.
- Container-Override wie Game 1-5: weißer Kasten entfernt
  (background: transparent; box-shadow: none; ...) +
  max-height: calc(100vh - 170px); overflow-y: auto ->
  eigenes Innen-Scrollen, kein Seiten-Scroll.
- Feedback-Bereiche haben min-height, damit nichts springt.

TESTCHECKLISTE (Kernbereich 6):
1) index.html öffnen (Ctrl+F5), Thema 6 wählen.
2) Intro: Idee + Bedienhinweise sichtbar? "Runde 1 starten".
3) Runde 1: 8 Bilder gemischt auf dem Tisch? "Lösung
   überprüfen" deaktiviert, solange Bilder ohne Gruppe?
4) Bild in "Gruppe A" ziehen, zurück auf den Tisch ziehen,
   in "Gruppe B" ziehen - alles ohne Neuladen möglich?
5) Touch-Weg testen: Bild antippen -> Gruppe antippen.
6) Absichtlich falsch prüfen: "X von 8 Bildern richtig" +
   Umsortieren möglich? Richtige Verteilung (4 rot / 4 blau)
   prüfen -> Aufdeckung: Regel "Farbe", Gruppen heißen
   "Rot"/"Blau", "Zur nächsten Runde".
7) Runde 2 (rund/eckig) und Runde 3 (fliegen/nicht fliegen)
   durchspielen.
8) Reflexion: Impulse aufklappen; "Abschließen" ->
   Abschlussbildschirm, Badge "Entdecker 6" erscheint.
9) "Nochmal spielen" setzt alles zurück; Zurück-Knöpfe
   behalten den Spielstand.
10) Kein weißer Kasten, kein Seiten-Scroll, kein Sprung
    beim Start; Drag & Drop stört das Leisten-Ziehen nicht
    (Wheel-/Mousedown-Guard greift über miniGameBox6).