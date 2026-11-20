MEIN DIGITALER GARTEN – GAME 2

Dieses Paket enthält Game 2 bereits integriert.

Ordnerstruktur:
- index.html
- style.css
- topics.js
- progress.js
- badges.js
- gameManager.js
- games/game1.js
- games/game2.js
- images/

WICHTIG:
Deine eigenen Bilder thema1.jpg bis thema20.jpg in den Ordner images/ kopieren.

Game 2 („Knowledge Cutoff“ / Wissens-Cut-off):
1. Übersicht: Aufgabenbeschreibung + Demo-Hinweis + alle 4 Modelle
   (GPT-4, GPT-4o, Claude 3.5 Sonnet, Gemini 2.5 Pro) mit Trainings-Cutoff
   und Rolle + Fragenauswahl (5 Fragen aus der Kategorie „Leben sie noch?“)
   – alles auf einem Bildschirm
2. Antwortvergleich: alle 4 Antworten gleichzeitig sichtbar; per Dropdown
   „Anzeige“ lässt sich auf ein einzelnes (z. B. älteres) Modell eingrenzen
3. Zeitleiste: Trainings-Cutoffs der Modelle gegenüber dem Ereignisdatum
4. Auflösung: wahre Antwort + Erklärung + Quellenlink + Status-Markierung
   pro Modell (✓ richtig / ◐ verweigert / ✗ falsch) + Warnkasten „Später
   Cutoff heißt nicht: richtige Antwort“ (Halluzinationen) + Hinweiskasten
   „Live-Websuche kann den Cutoff ausgleichen“
5. Reflexion: 4 Impulsfragen + Kasten „Das Wichtigste“ (beide Kernbotschaften
   enthalten)
6. Abschluss: „Abschließen“ verbindet das Spiel mit der bestehenden
   Fortschritts-/Abzeichenlogik (Abzeichen „Entdecker 2“)

Hinweis (Redesign): Ein Vertrauens-Tipp des Spielers gibt es bewusst nicht
mehr – das Spiel ist reine Beobachtung: Die Antworten laufen auseinander,
die Auflösung ordnet sie über den Cutoff ein.

Die 5 Fragen:
1. Franz Beckenbauer (gest. 07.01.2024) – alte Cutoffs kennen das Ereignis nicht
2. Tina Turner (gest. 24.05.2023) – der neuere Cutoff entscheidet
   (GPT-4 falsch, GPT-4o richtig)
3. O. J. Simpson (gest. 10.04.2024) – unscharfer Cutoff: zwei Modelle
   verweigern die Antwort (zählt NICHT als Fehler)
4. Helmut Kohl (gest. 23.06.2017) – Kontrollfrage: alle Modelle wissen es
5. Dieter Hallervorden (lebend, Stand Okt. 2026) – richtig heißt nicht
   zuverlässig

Spielmechanik: Vier Antwortkarten zeigen Modellname, Anbieter, Trainings-Cutoff
und eine simulierte Antwort – alle gleichzeitig sichtbar, per Dropdown filterbar.
Die Auflösung markiert jede Antwort, begründet sie über den jeweiligen Cutoff,
warnt vor Halluzinationen trotz späterem Cutoff, erklärt die Live-Websuche als
Ausgleich und verlinkt eine Recherche-Quelle (Wikipedia).

Statuswerte in games/game2.js:
- "correct"  = faktisch richtig
- "cautious" = Modell verweigert bewusst (zählt nicht als Fehler)
- "wrong"    = faktisch falsch

DEMO-HINWEIS: Alle Modellantworten sind lokal simulierte Beispieldaten, keine
echten Live-Antworten. Die Datenstruktur (models / questions / answers) ist so
gebaut, dass die simulierten Antworten später 1:1 durch echte API-Ergebnisse
ersetzt werden können, ohne den Render-Code anzufassen.

Wartung: Cutoff-Angaben sind dokumentiert („ca.“ = vom Hersteller nur ungefähr
angegeben). Vor einer Veröffentlichung bitte gegen die aktuellen Modellkarten
von OpenAI, Anthropic und Google prüfen und ggf. in games/game2.js anpassen.

Game 2 wird über game2.js gesteuert und über completeCurrentGame(2) mit der
bestehenden Fortschritts-/Abzeichenlogik verbunden.
