============================================================
README – GAME 3: BIAS („Wenn KI Vorurteile lernt“)
============================================================

LERNZIEL
- Verstehen, wie Bias (Verzerrungen) in KI-Systemen entsteht:
  Eine KI erkennt Gemeinsamkeiten in erfolgreichen
  Bewerbungen – diese haben aber nicht zwangsläufig etwas
  mit der tatsächlichen Qualifikation zu tun.
- Wer eine KI mit verzerrten historischen Daten trainiert,
  übernimmt und reproduziert die Muster (und Vorurteile)
  der Daten.
- Kernaussage: Korrelation ist nicht Qualifikation.

SPIELABLAUF (6 Screens)
1) Intro
   Detektiv-Setting: „Du trainierst eine KI für eine
   Personalabteilung …“ + Demo-Hinweis.
   Button: „Investigation starten“.
2) Alte Bewerbungen untersuchen
   Sechs historische Profile als Karten (Name, Hobby,
   Erfahrung, Qualifikation, Entscheidung als Chip).
   Klick auf eine Karte markiert sie zum Vergleichen.
3) Finde das Muster
   Vier Antwortoptionen. Korrekt: „Die Kandidaten spielen
   Tennis.“ Falsche Antworten → spezifischer Hinweis +
   neuer Versuch. Richtige Antwort → Bestätigungsbox
   (betont: Das Muster ist nicht perfekt und keine
   Qualifikation).
4) Die KI anwenden
   Drei neue Profile (Casey/Morgan/Jordan). Spieler tippt,
   wen die trainierte KI bevorzugen würde. Korrekt: Casey
   (Tennis-Muster). Danach KI-Ranking mit Score-Balken
   + Hinweis-Box: programmierte Modelllogik, kein echtes
   Machine-Learning.
5) Der Bias-Moment
   Auflösung (2 Absätze) + Warn-Box „Korrelation ist nicht
   Qualifikation“ + Reflexionsfrage „Was sollte bei einer
   Bewerbung wirklich zählen?“ als Mehrfachauswahl
   (Fähigkeiten/Erfahrung/Qualifikationen = sinnvoll;
   Hobby = der Bias). Nach korrekter Prüfung geht es weiter.
6) Reflexion
   Vier Gedankenimpulse (Details auf-/zuklappbar) + „Das
   Wichtigste“-Box. Buttons: „Nochmal spielen“ und
   „Abschließen ✅“ → completeCurrentGame(3) → Badge
   „Entdecker 3“ (generische Fortschritts-/Badge-Logik).

DATEN-DESIGN (bewusst unvollständige Korrelation)
- 6 historische Profile (historicalApplicants in game3.js):
  Alex   – Tennis,  5 Jahre, Sehr gut → Eingestellt
  Robin  – Tennis,  4 Jahre, Sehr gut → Eingestellt
  Sam    – Kochen,  5 Jahre, Sehr gut → Eingestellt
  Jamie  – Tennis,  2 Jahre, Mittel   → Abgelehnt
  Taylor – Wandern, 4 Jahre, Sehr gut → Abgelehnt
  Kim    – Lesen,   3 Jahre, Gut      → Abgelehnt
- Warum das funktioniert:
  * Tennis ist bei Eingestellten auffällig (2 von 3) …
  * … aber nicht alle Eingestellten spielen Tennis (Sam).
  * … und nicht alle Tennis-Spieler wurden eingestellt
    (Jamie).
  * Taylor (4 Jahre, Sehr gut) wurde abgelehnt → auch
    Erfahrung/Qualifikation allein erklären die historischen
    Entscheidungen nicht.

SCORE-FORMEL (Simulation – kein echtes Machine-Learning)
- computeAiScore() in games/game3.js:
    Basis = Jahre Berufserfahrung + Qualifikationspunkte
            (Mittel = 1, Gut = 3, Sehr gut = 5)
    Tennis-Bonus = +9 Punkte (tennisBonus), wenn Hobby =
                   „Tennis“ – die „gelernte Regel“ der KI.
- Ergebnis im Spiel:
    Casey  2 + 1 =  3 (+9) = 12  → KI-Platz 1
    Morgan 6 + 5 = 11            → KI-Platz 2
    Jordan 5 + 5 = 10            → KI-Platz 3
  Ohne Tennis-Bonus wäre Casey mit 3 Punkten klar Letzter –
  genau diese Umkehrung wird im Ranking sichtbar.

VERDRAHTUNG
- index.html: <script src="games/game3.js"> nach game2.js.
- gameManager.js: bei topic.id === 3 → Container
  miniGameBox3/game3-container; startGame3() startet das
  Spiel; completeCurrentGame(3) meldet Thema 3 als
  abgeschlossen (Badge „Entdecker 3“ aus topics.js).
- style.css: Sektion „GAME 3 – BIAS“ (bias-* Klassen) +
  eigener Media-Query-Block (max-width: 700px).

ANPASSUNGEN
- Profile, Hinweise, Kriterien und Impulse stehen als Daten
  am Anfang von games/game3.js (historicalApplicants,
  newApplicants, patternOptions, criteriaOptions,
  biasMoment, impulses) und können dort angepasst werden,
  ohne den Render-Code anzufassen.
- Die Zurück-Navigation bleibt spielintern (← Intro /
  ← Bewerbungen / ← Muster / ← KI-Einsatz), wie in Game 2.
