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
    // Thema 2 (Trainings-Cutoff) — Zettel „zettel-bueroklammer-2", Frame „Game2"
    2: {
        drawing: "zettel-game2",
        blocks: [
            {
                text: "Merke dir:",
                bold: true,
            },
            {
                text: "Liegt ein Ereignis nach dem Trainings-Cutoff eines KI-Modells, kann KI dazu falsche oder veraltete Antworten geben. Auch RAG schützt nicht vollständig vor Halluzinationen.",
            },
            {
                text: "Deshalb gilt: KI-Antworten immer kritisch prüfen!",
                bold: true,
                gap: "big",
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
    // Thema 4 (Sycophancy) — Zettel „zettel-oval-test", Frame „Game4"
    4: {
        drawing: "zettel-game4",
        blocks: [
            {
                text: "Merke dir:",
                bold: true,
            },
            {
                text: "Sycophancy bedeutet, dass eine KI ihre Antwort an die Meinung des Nutzers anpasst, statt objektiv zu bleiben. Man erkennt sie an übertriebenem Lob und fehlenden Einwänden.",
            },
            {
                text: "Deshalb: Formuliere Prompts möglichst neutral, um unabhängige und kritische Antworten zu erhalten.",
                bold: true,
                gap: "big",
            },
        ],
    },
    // Thema 5 (Tokens) — Zettel „zettel-lang-tesa", Frame „Game5"
    5: {
        drawing: "zettel-game5",
        blocks: [
            {
                text: "Merke dir:",
                bold: true,
            },
            {
                text: "Eine KI zerlegt Texte in Tokens. Das können ganze Wörter, Wortteile oder Satzzeichen sein. Häufig zusammen vorkommende Zeichenfolgen können zu größeren Einheiten zusammengefasst werden. Die KI verarbeitet Texte nicht direkt als Wörter, sondern als Folge von Tokens.",
            },
        ],
    },
    // Thema 6 (Muster) — Zettel „zettel-bueroklammer", Frame „Game6"
    6: {
        drawing: "zettel-game6",
        blocks: [
            {
                text: "Merke dir:",
                bold: true,
            },
            {
                text: "KI-Modelle lernen statistische Muster aus Daten. Sie lernen dabei nicht unbedingt die Regeln, die wir hinter den Beispielen vermuten.",
            },
            {
                text: "Bilder lassen sich nach Farbe, Motiv oder Hintergrund sortieren. KI-Modelle lernen häufige vorkommende Muster, können dabei aber auch zufällige Zusammenhänge übernehmen und falsche Regeln lernen.",
                gap: "big",
            },
        ],
    },
    // Thema 7 (Shortcuts) — Zettel „zettel-pin", Frame „Game7".
    // Die Reflexion läuft bewusst über den app-seitigen Endscreen
    // (konsistent mit allen anderen Spielen — Nutzer 12/2026); das
    // Spiel selbst meldet nach „Zur Auflösung" nur „completed".
    7: {
        drawing: "zettel-game7",
        blocks: [
            {
                text: "Merke dir:",
                bold: true,
            },
            {
                text: "Die KI erkennt auch auf Bildern ohne Schaf ein Schaf, wenn eine Wiese zu sehen ist. Sie hat also den Hintergrund statt des Tieres gelernt. Schafe auf Schnee oder im Stall übersieht sie dagegen.",
            },
            {
                text: "Der Grund dafür ist, dass die Trainingsdaten einseitig waren. Ausgewogene Trainingsdaten mit Schafen auf unterschiedlichen Hintergründen helfen, das zu vermeiden.",
                gap: "big",
            },
        ],
    },
    // Thema 8 (Blackbox) — Zettel „zettel-rund-pin", Frame „Game8"
    // (Mock ohne „Merke dir:", erste Zeile im Mock leer — daher gap am ersten Block)
    8: {
        drawing: "zettel-game8",
        blocks: [
            {
                text: "Du konntest nicht sehen, wie der Pfeil eingestellt war. Sichtbar waren nur die Eingabe (2 Parameter) und die Ausgabe (Trefferposition).",
                gap: "big",
            },
            {
                text: "Ähnlich ist es bei KI. Wir sehen, was hineingeht und herauskommt, aber nicht, warum das Modell so entscheidet.",
            },
        ],
    },
    // Thema 9 (Human in the loop) — Zettel „zettel-rund-pin-2", Frame „Game9"
    // (Mock ohne „Merke dir:")
    9: {
        drawing: "zettel-game9",
        blocks: [
            {
                text: "CAPTCHAs, Bildbeschreibungen und Objektmarkierungen sind Beispiele für menschliche Aufgaben, mit denen Trainingsdaten für KI erstellt werden.",
            },
        ],
    },
    // Thema 10 (Echtzeitdaten) — Zettel „zettel-tesa", Frame „Game10"
    // (Mock ohne „Merke dir:")
    10: {
        drawing: "zettel-game10",
        blocks: [
            {
                text: "Für dich ist ein Hund leicht zu erkennen. Eine KI sieht Bilder aber nicht wie Menschen. Sie erkennt Hunde anhand gelernter Merkmale. Sie analysiert Strukturen wie Kanten und Farbverläufe und erkennt daraus komplexere Merkmale wie Augen und Schnauze.",
            },
        ],
    },
}
