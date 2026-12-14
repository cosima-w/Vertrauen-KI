// ─────────────────────────────────────────────────────────────────────────────
// Texte des Spiel-Endscreens — HIER ALLE TEXTE ÄNDERN
// ─────────────────────────────────────────────────────────────────────────────
// Nach einem abgeschlossenen Spiel erscheint (vor dem Belohnungs-Popup) der
// einheitliche Endscreen aus FigCraft (Frames „Game1"–„Game10", je 1920×1080):
// Kopfzeile „Reflexion", Auflösungstext auf dem handgezeichneten Zettel und
// die zwei Knöpfe „Nochmal spielen" / „Abschließen".
//
//   headline       — die orange Kopfzeile über dem Zettel
//   replayLabel    — Knopf: zurück zum Spielstart
//   completeLabel  — Knopf: weiter zum Belohnungs-Popup
//
// Der Auflösungstext steht pro Spiel unter endscreenContents (Schlüssel =
// Themen-ID). Ein Block ist ein Absatz auf dem Zettel:
//
//   { text: "…" }                 — normaler Absatz
//   { text: "…", bold: true }     — fett (Lora Bold)
//   { text: "…", gap: "big" }     — Absatz mit Leerzeile DAVOR
//
// Die Reihenfolge der Blöcke entspricht genau dem Zeilenumbruch im Mock.
// Die Zettel-Zeichnung pro Spiel ist in GameEndScreen.vue hinterlegt
// (drawing-Schlüssel, SVG aus dem jeweiligen FigCraft-Frame).

export const endscreenTexts = {
    headline: "Reflexion",
    replayLabel: "Nochmal spielen",
    completeLabel: "Abschließen",
}

export const endscreenContents = {
    // Thema 1 (Halluzinationen) — Zettel „zettel-sticker", Frame „Game1"
    1: {
        drawing: "zettel-game1",
        blocks: [
            {
                text: "Merke dir:",
                bold: true,
            },
            {
                text: "Hier war das wahrscheinlichste Wort nicht immer das richtige.",
            },
            {
                text: "Eine hohe Wahrscheinlichkeit ist keine Garantie für Richtigkeit.",
            },
            {
                text: "Sprachmodelle wählen das plausibelste nächste Token. So können überzeugend klingende, aber falsche Antworten entstehen.",
            },
        ],
    },
    // Thema 3 (Bias) — Zettel „zettel-4-pins", Frame „Game3"
    3: {
        drawing: "zettel-game3",
        blocks: [
            {
                text: "Kim ist auf Platz 1, aber schau genau hin: Selbst mit perfekten Werten hätte Kim die Tennis-Bewerber nicht überholt. Erst das Hobby gab den Ausschlag.",
            },
            {
                text: "Die KI hat ein Muster erkannt, aber das Falsche gelernt.",
                bold: true,
                gap: "big",
            },
            {
                text: "In den historischen Daten kam Tennis zufällig häufiger bei erfolgreichen Bewerbern vor. Die KI übernimmt das und bewertet statt der tatsächlichen Eignung Tennis als ein relevantes Merkmal .",
            },
        ],
    },
}
