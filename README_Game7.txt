============================================================
GAME 7 - "Der Schaf-Detektor" (Trainingsdaten-Mini-Game)
Kernbereich 7 - Shortcut-Learning mit Bildern
============================================================

WAS IST DAS?
Ein Bildmodell meldet "Schaf erkannt" - aber warum? Der
Spieler baut drei Bilder nach Belieben (je Bild Tier:
Schaf/Pferd/kein Tier + Hintergrund: Wiese/Stall/Schnee/
Stadt). Geloest ist das Spiel aber NICHT mit "3x dasselbe
Bild": Erst wenn die drei Bilder die drei verschiedenen
Ziel-Kombinationen zeigen - Wiese+Schaf, Wiese+Pferd und
Wiese+kein Tier (Reihenfolge egal, keine Doppelten) -,
erscheint die Aufklärung. Die simulierte KI hat dabei eine
versteckte Regel: Sie meldet "Schaf" IMMER dann, wenn der
Hintergrund eine Wiese ist - das Tier selbst ist egal. Die
drei Zielfotos beweisen es: Auch auf dem Pferde-Foto und
dem leeren Foto meldet sie "Schaf erkannt". Die
Trainingsdaten waren schlecht und einseitig - das Modell
hat gelernt "Wiese = Schaf", statt Schafe zu erkennen.

ABLAUF/SCREENS (2 Screens):
1) Intro - Idee + Aufgabe + Demo-Hinweis, Button
   "Detektor starten".
2) Bild-Labor - drei Bilder nebeneinander; je Bild:
   - gemeinsames Bild: Das Tier liegt direkt AUF dem
     Hintergrund (Overlay, keine zwei getrennten Bilder),
   - Auswahlfelder Tier + Hintergrund (unabhängig pro Bild),
   - KI-Meldung darunter ("Schaf erkannt" grün /
     "Kein Schaf erkannt" grau),
   - Statuszeile: "Zielbilder gefunden: X von 3" plus
     "KI meldet "Schaf erkannt" auf Y von 3 Bildern"
     (+ Hinweis, wenn zwei Bilder dieselbe Kombination
     zeigen - Doppelte zählen nicht).
   Stehen alle drei Ziel-Kombis (Wiese+Schaf, Wiese+Pferd,
   Wiese+kein Tier, Reihenfolge egal), erscheint die
   Aufklärung + "Nochmal spielen" / "Abschließen ✅".
   Wichtig: 3x dasselbe Bild (z. B. 3x Schaf/Wiese) loest
   das Spiel NICHT - die KI meldet zwar "3 von 3", aber
   "Zielbilder" bleibt unter 3 und der Doppelte-Hinweis
   erscheint.

Startaufstellung: Bild 1 = Schaf/Wiese (meldet sofort),
Bild 2 = Pferd/Stall, Bild 3 = Kein Tier/Schnee
(-> "Zielbilder gefunden: 1 von 3").

------------------------------------------------------------
BILDER - AKTUELLER BESTAND IN images/game7/:
------------------------------------------------------------
  wiese.png     - Hintergrund Wiese (Querformat)
  stall.png     - Hintergrund Stall
  schnee.png    - Hintergrund Schnee
  stadt.png     - FEHLT NOCH -> Stadt zeigt derzeit Farb-
                  verlauf + 🏙️-Platzhalter; Datei später
                  einfach unter diesem Namen nachlegen.
  schaf.png     - Tier Schaf (freigestellt, transparenter
                  Hintergrund)
  pferd.png     - Tier Pferd (ebenfalls freigestellt)
  kein-tier.png - Bild für "Kein Tier" (wird auf dem
                  Hintergrund gezeigt, wenn kein Tier
                  gewählt ist)

Wichtig:
- Die Tierbilder sollten freigestellt sein (Alphakanal),
  damit sie sich direkt auf das Hintergrundbild legen und
  ein gemeinsames Bild entsteht.
- Fehlen Dateien (z. Zt. stadt.png), zeigen die Bildflächen
  automatisch Farbverlauf + Emoji als Platzhalter - das
  Spiel bleibt dadurch sofort spielbar.
- Andere Dateinamen/Endungen? In games/game7.js oben in den
  Bloecken animals/backgrounds das Feld "file" anpassen.
- Details auch in images/game7/README_BILDER.txt.

DEMO-HINWEIS (steht auch im Intro):
Die Erkennung ist simuliert - sie zeigt vereinfacht, wie ein
Bildmodell mit einseitigen Trainingsdaten reagiert.

DATEIEN / VERDRAHTUNG:
- games/game7.js  - das Spiel selbst (Objekt "game7", Muster
  wie game5/game6: Daten oben, Screens als Methoden,
  finish() -> completeCurrentGame(7)).
- gameManager.js  - Template-Zweig "topic.id === 7" baut
  <div id="miniGameBox7"><div id="game7-container">,
  Trigger ruft startGame7() (mit requestAnimationFrame,
  damit der Container im DOM ist), startGame7() zeigt den
  Container und ruft game7.start().
- index.html      - <script src="games/game7.js"> direkt
  nach games/game6.js.
- style.css       - GAME-7-Block am Dateiende, Namespace
  "td-*" (keine Kollisionen mit Game 1-6); Wiederverwendung
  der globalen Klassen game-screen, game-icon, game-button,
  game-progress.

BADGE:
Abschließen -> completeCurrentGame(7) -> completeTopic(7)
-> Badge "Entdecker 7" (topics.js).

TESTCHECKLISTE (Kernbereich 7):
1) index.html öffnen (Ctrl+F5), Thema 7 wählen.
2) Intro: Demo-Hinweis sichtbar? "Detektor starten".
3) Bild-Labor: Bild 1 zeigt sofort "Schaf erkannt" (grün),
   Status "Zielbilder gefunden: 1 von 3".
4) Hintergrund Wiese bei Bild 2 (Pferd!) -> "Schaf erkannt",
   Zielbilder "2 von 3". Auch "Kein Tier" + Wiese meldet
   "Schaf erkannt".
5) Schaf auf Stall/Schnee/Stadt -> "Kein Schaf erkannt"
   (die KI übersieht es).
6) 3x dasselbe Bild (z. B. 3x Schaf/Wiese) -> KI meldet
   zwar "3 von 3", aber "Zielbilder" bleibt darunter +
   Hinweis "dieselbe Kombination" - Aufklärung erscheint
   NICHT.
7) Erst das Ziel-Trio (Wiese+Schaf, Wiese+Pferd,
   Wiese+kein Tier, beliebig auf die drei Bilder verteilt)
   -> Aufklärung erscheint (Regel "Wiese = Schaf"),
   Statuszeile grün.
8) "Nochmal spielen" setzt alles zurück (Zielbilder
   "1 von 3", Aufklärung weg). "Abschließen" ->
   Abschlussmeldung, Badge "Entdecker 7" erscheint.
9) Ohne Bilder in images/game7/ (bisher stadt.png):
   Farbverlauf + Emoji als Platzhalter, Spiel voll
   bedienbar.
10) Schmal (Fenster < 760 px): Bilder untereinander.