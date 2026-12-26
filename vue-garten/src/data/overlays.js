// ─────────────────────────────────────────────────────────────────────────────
// Texte der kleinen Overlays — HIER ALLE TEXTE ÄNDERN
// ─────────────────────────────────────────────────────────────────────────────
// Diese Datei sammelt alle Texte der kleinen Overlay-Fenster der App:
//
//   reward     — Belohnungs-Screen nach abgeschlossenem Spiel
//                (Walkcycle-Maskottchen auf der Ziellinie, dann das
//                neue Abzeichen mit Konfetti)
//   logbuch    — Logbuch (Knopf unten links auf der Startseite):
//                Abzeichen-Übersicht + versteckter Walkcycle-Zugang
//   details    — das kleine Themen-Fenster (Bild, Beschreibung, verwandte
//                Themen), das sich beim Klick auf ein Beet öffnet
//   modal      — die kleinen Knöpfe am Fensterrand (Schließen, Vergrößern,
//                „Zum Spiel“)
//
// Die Texte sind einfache Zeichenketten in Anführungszeichen — Text ändern,
// speichern, fertig. Wo ein Text einen Platzhalter braucht (z. B. den Namen
// des Themas), steht der Platzhalter in geschweiften Klammern:
//
//     "Du hast {name} abgeschlossen."
//
// Erlaubte Platzhalter stehen als Kommentar hinter jedem Text. Die Klammern
// bitte NICHT löschen, sonst fehlt der Name im Fenster.
// ─────────────────────────────────────────────────────────────────────────────

export const overlayTexts = {
    // Belohnungs-Screen nach einem abgeschlossenen Spiel — zwei Schritte:
    // das Maskottchen läuft auf der Ziellinie (Mock „Belohnung Screen“,
    // FigCraft Node 21677), dann erscheint das Abzeichen mit Konfetti
    // (Node 22268)
    reward: {
        // Titel über der Ziellinie — {done} = Anzahl geschaffter Spiele,
        // {total} = 10
        walkTitle: "{done} von {total} Themen geschafft",
        // Zeile unter der Ziellinie — {name} = Name des abgeschlossenen Themas
        walkText: "Super! Du hast das Thema {name} abgeschlossen.",
        // Titel des Abzeichen-Screens
        badgeTitle: "Neues Abzeichen",
        // Zeile unter der Abzeichen-Karte — {badge} = Name des Abzeichens
        badgeText: "Du erhältst das Abzeichen {badge}.",
        // Text auf dem Weiter-Knopf (beide Screens)
        button: "Weiter",
    },

    // Endscreen in der „Großen Ansicht“ — ersetzt die Sektion
    // „04 / Verwandte Themen“ (Vorlage: „End-Screen2“ aus FigCraft,
    // Node 860, mit der orangen Welle). Die Pills zeigen automatisch
    // jeweils andere Themen aus Game 1–10, die noch NICHT bearbeitet
    // wurden — hier ist kein Text nötig.
    endscreen: {
        // Orange Haupt-Headline (\n = Zeilenumbruch)
        title: "Hier gibt’s noch mehr\nzu entdecken",
        // Einleitung über den Pills (\n = Zeilenumbruch)
        subtitle: "Sieh dir jetzt das nächste Thema an.\nHier gibt es mehr Infos zu:",
    },

    // Logbuch (Knopf unten links auf der Startseite): Abzeichen-Übersicht
    // (geschaffte Themen farbig, offene grau) + versteckter Walkcycle-Zugang
    logbuch: {
        title: "Logbuch",
        // {earned} = Anzahl verdienter Abzeichen, {total} = 10
        counter: "{earned} von {total} Abzeichen gesammelt",
        // Zeile auf einer verdienten Abzeichen-Karte
        earnedLabel: "✓ Erhalten",
        // Zeile auf einer offenen (grauen) Karte
        lockedLabel: "Noch offen",
        // Knopf für den versteckten Walkcycle-Tempo-Test (Thema 12)
        walkLabel: "Walkcycle",
        // Hinweistext (Barrierefreiheit) am Schließen-Kreuz
        closeLabel: "Logbuch schließen",
    },

    // Das kleine Themen-Fenster (Titel, Beschreibung, verwandte Themen,
    // „Weiter geht’s“-Knopf — vor der „Großen Ansicht“)
    details: {
        // Einleitung über den Verwandten-Themen-Pills
        relatedHeading: "Das sind die verwandten Themen:",
        // Text auf dem Knopf, der die „Große Ansicht“ öffnet
        continueLabel: "Weiter geht’s",
    },

    // Die kleinen Knöpfe am Rand des Themen-Fensters (Texte nur für
    // Barrierefreiheit/Maus-Hinweis — sichtbar ist jeweils das Icon)
    modal: {
        closeLabel: "Schließen",
        expandLabel: "Große Ansicht öffnen",
        collapseLabel: "Overlay verkleinern",
        jumpLabel: "Zum Spiel",
        jumpTitle: "Direkt zum Mini-Game springen",
    },
}

// Ersetzt {platzhalter} in einem Text durch echte Werte, z. B.
// fillOverlayText(overlayTexts.reward.walkText, { name: "Kernbereich 1" })
// → "Du hast Kernbereich 1 abgeschlossen."
export function fillOverlayText(template, values = {}) {
    return String(template).replace(/\{(\w+)\}/g, (match, key) =>
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
    )
}
