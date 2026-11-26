# Game 8 · „Blackbox" (Der Schießstand) — alle Texte

> **Pflege-Hinweis:** Diese Datei enthält alle Texte von Game 8 zum Durchgehen und Ändern.
> Änderungen entweder direkt hier eintragen (ich übernehme sie in den Code) oder mir im Chat sagen.
> Markierungen wie gewohnt: `[LEER]` = Text leeren, `[LÖSCHEN]` = Element entfernen.
>
> Datenquelle: `vue-garten/src/data/games/game8.js` (Abschnitte 1–4) und
> `vue-garten/src/components/games/Game8BlackboxGame.vue` (Abschnitt 5).

---

## 1. Intro (Übersicht)

**Titel:**
Der Schießstand

**Text:**
Treffe die Mitte der Zielscheibe. Du kannst verschiedene Parameter verändern, du weißt aber nicht, was die Parameter sind.

---

## 2. Pfeil-Typen (3 Stück, Reihenfolge wie im Spiel)

Die drei Pfeile sehen im Flug identisch aus — die Farben erscheinen nur auf den Wahl-Buttons; die Beschriftung ist lediglich das aria-label für Screenreader.

| Pfeil-Typ | Button-Farbe |
|---|---|
| Holz | Braun (#a9743f) |
| Metall | Grau (#8a94a6) |
| Carbon | Blau (#0b27c6) |

---

## 3. Level-Regeln (3 Level)

Die Regel-Texte erscheinen zweimal: nach bestandenem Level in der Level-geschafft-Box und in der Auflösung unter „Die verborgenen Regeln im Rückblick:".

### 3.1 Level 1

**Regel:**
Level 1 — feste Regel: Jeder Pfeil wurde auf dem Flug um 18° nach links abgelenkt. Gegensteuern (18° nach rechts zielen) hat die Mitte getroffen.

### 3.2 Level 2

**Regel:**
Level 2 — feste Regel: Jeder Pfeil wurde um 18° nach rechts abgelenkt. Diesmal half nur, nach links zu zielen.

### 3.3 Level 3

**Regel:**
Level 3 — pfeilabhängige Regel: Die drei Pfeile sahen identisch aus — im Inneren waren es unterschiedliche Materialien: Holz flog nach links, Metall nach rechts und Carbon geradeaus.

---

## 4. Debrief (Auflösung)

**Titel:**
Aufklärung — die Blackbox

**Text (Lernbox):**
Zu keinem Zeitpunkt konntest du in die Ablenkung hineinsehen: Es gab nur die Eingabe (Pfeiltyp + Winkel) und die Ausgabe (Trefferposition). Genau so untersuchen Forscher KI-Modelle: Sie geben Testeingaben hinein und beobachten, was herauskommt — und schließen daraus, was im Inneren passiert. Bei großen Modellen ist die verborgene Regel so komplex, dass sie sich nie vollständig aufschlüsseln lässt. Was hineingeht und was herauskommt ist klar — das „Warum" bleibt im Inneren der Blackbox.

**Zwischenüberschrift (Regel-Box):**
Die verborgenen Regeln im Rückblick:

---

## 5. Feste UI-Texte (Komponente, nicht in game8.js)

### Intro (Screen)

- Game-Icon: 🏹 (reine Deko, kein Text)
- Start-Button (erster Besuch): `Level 1 starten`
- Start-Button bei Fortschritt aus früheren Runden: `Weiter spielen — Level {n}` ({n} = höchstes freigeschaltetes Level)

### Level-Spiel (Screen)

- Level-Chips: `Level {n}` · gesperrte Level mit Schloss: `🔒 Level {n}`
- Versuch-Zähler: `Versuche: {n} · Insgesamt: {m}`
- Zurück-Button: `← Intro`
- aria-label der Schießbahn-Grafik: `Schießbahn mit Zielscheibe`
- Pfeil-Wahl: Gruppe mit aria-label `Pfeil wählen` — Buttons ohne sichtbaren Text (nur Farb-Punkt), Label nur als aria-label: `{Pfeil-Typ}` (Holz / Metall / Carbon)
- Winkel-Regler: kein sichtbares Label (bewusst ohne Winkel-Anzeige), nur aria-label: `Abschusswinkel`
- Schießen-Button: `🏹 Schießen`

### Level-Spiel (Ergebnis nach dem Schuss)

- Volltreffer: `🎯 Volltreffer! Der Pfeil saß genau in der Mitte.` („Volltreffer!" fett)
- Ring: `⭕ Ring! Der Pfeil saß {n} px {links|rechts} neben der Mitte.` („Ring!" fett)
- Daneben: `💨 Daneben! {n} px {links|rechts} an der Scheibe vorbei.` („Daneben!" fett)

### Level-Spiel (Level geschafft)

- Kopfzeile: `✅ Level {n} geschafft — nach {k} Versuchen!` (bei {k} = 1: „… nach 1 Versuch!")
- Darunter der Regel-Text des Levels (siehe Abschnitt 3)
- Button (letztes Level): `Zur Aufklärung →`
- Button (sonst): `Weiter zu Level {n}` ({n} = nächstes Level)

### Aufklärung (Screen)

- Game-Icon: 📦 (reine Deko, kein Text)
- Zurück-Button: `← Level 3` (hartcodiert — stimmt nur, solange es 3 Level gibt)
- Lernbox-Kopf: `⚠️ Das Wichtigste` + Debrief-Text (siehe Abschnitt 4)
- Regel-Box: Zwischenüberschrift (siehe Abschnitt 4) + alle drei Regel-Texte (siehe Abschnitt 3)
- Buttons: `Nochmal spielen` · `Abschließen ✅`
