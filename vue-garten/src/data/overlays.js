// ─────────────────────────────────────────────────────────────────────────────
// Texte der kleinen Overlays — HIER ALLE TEXTE ÄNDERN
// ─────────────────────────────────────────────────────────────────────────────
// Diese Datei sammelt alle Texte der kleinen Overlay-Fenster der App:
//
//   completion — Endscreen nach abgeschlossenem Spiel/Quiz (Vollbild
//                „Hier gibt’s noch mehr zu entdecken" mit Pills)
//   badges     — Abzeichen-Übersicht (Trophäe oben rechts im Kopfbalken)
//   details    — das kleine Themen-Fenster (Bild, Beschreibung, verwandte
//                Themen), das sich beim Klick auf ein Beet öffnet
//   modal      — die kleinen Knöpfe am Fensterrand (Schließen, Vergrößern,
//                „Zum Spiel“)
//
// Die Texte sind einfache Zeichenketten in Anführungszeichen — Text ändern,
// speichern, fertig. \n erzeugt einen Zeilenumbruch. Wo ein Text einen
// Platzhalter braucht (z. B. den Namen des Themas), steht der Platzhalter in
// geschweiften Klammern:
//
//     "Du hast {name} abgeschlossen."
//
// Erlaubte Platzhalter stehen als Kommentar hinter jedem Text. Die Klammern
// bitte NICHT löschen, sonst fehlt der Name im Fenster.
// ─────────────────────────────────────────────────────────────────────────────

export const overlayTexts = {
    // Endscreen (Vollbild) nach einem abgeschlossenen Spiel oder Quiz —
    // Vorlage: „End-Screen" aus FigCraft (Node 655)
    completion: {
        // Orange Haupt-Headline (\n = Zeilenumbruch)
        title: "Hier gibt’s noch mehr\nzu entdecken",
        // Einleitung über den Pills (\n = Zeilenumbruch)
        subtitle: "Sieh dir jetzt das nächste Thema an.\nHier gibt es mehr Infos zu:",
        // Die Pills selbst brauchen hier keinen Text: sie zeigen automatisch
        // jeweils andere Themen, die noch NICHT bearbeitet wurden.
        // Hinweistext (Barrierefreiheit) für den ganzen Bildschirm
        closeLabel: "Endscreen schließen",
    },

    // Abzeichen-Übersicht (Trophäe oben rechts)
    badges: {
        icon: "🏆",
        title: "Meine Abzeichen",
        // {earned} = Anzahl verdienter Abzeichen, {total} = Anzahl aller Abzeichen
        counter: "{earned} von {total} Abzeichen gesammelt",
        // Zeile auf jeder verdienten Abzeichen-Karte
        earnedLabel: "✓ Erhalten",
        // Text, wenn noch gar kein Abzeichen verdient wurde (zwei Zeilen)
        emptyLine1: "Noch kein Abzeichen gesammelt.",
        emptyLine2: "Schließe ein Thema mit dem Quiz oder Mini-Spiel ab.",
        // Hinweistext (Barrierefreiheit) am Schließen-Kreuz
        closeLabel: "Abzeichen schließen",
    },

    // Das kleine Themen-Fenster (Bild, Beschreibung, verwandte Themen —
    // vor der „Großen Ansicht“)
    details: {
        // Kleiner Erfolgs-Stempel unter der Themenbeschreibung
        completedLabel: "✓ Thema abgeschlossen",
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
// fillOverlayText(overlayTexts.badges.counter, { earned: 3, total: 20 })
// → "3 von 20 Abzeichen gesammelt"
export function fillOverlayText(template, values = {}) {
    return String(template).replace(/\{(\w+)\}/g, (match, key) =>
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
    )
}
