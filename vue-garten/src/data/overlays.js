// ─────────────────────────────────────────────────────────────────────────────
// Texte der kleinen Overlays — HIER ALLE TEXTE ÄNDERN
// ─────────────────────────────────────────────────────────────────────────────
// Diese Datei sammelt alle Texte der kleinen Overlay-Fenster der App:
//
//   completion — Belohnungs-Fenster nach abgeschlossenem Spiel/Quiz
//                („Geschafft!“ mit dem neuen Abzeichen)
//   badges     — Abzeichen-Übersicht (Trophäe oben rechts im Kopfbalken)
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
    // Belohnungs-Fenster nach einem abgeschlossenen Spiel oder Quiz
    completion: {
        // Deko über dem Titel (Sterne) und das Bild darunter (Emoji)
        stars: "✦ ✨ ✦",
        icon: "🏆",
        // Titel des Fensters
        title: "Geschafft!",
        // {name} = Name des abgeschlossenen Themas
        text: "Du hast {name} abgeschlossen.",
        // Kleine Überschrift über dem Abzeichen
        badgeLabel: "NEUES ABZEICHEN",
        // Text auf dem Schließen-Knopf
        button: "Weiter",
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

    // Das kleine Themen-Fenster (vor der „Großen Ansicht“)
    details: {
        // Kleiner Erfolgs-Stempel unter der Themenbeschreibung
        completedLabel: "✓ Thema abgeschlossen",
        // Überschrift über den Themen-Infos
        infoTitle: "Informationen",
        // Hinweis, wie man in die Große Ansicht kommt
        hint: "Klicke oben links auf den Pfeil, um die ausführliche Ansicht zu öffnen.",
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
// fillOverlayText(overlayTexts.completion.text, { name: "Kernbereich 1" })
// → "Du hast Kernbereich 1 abgeschlossen."
export function fillOverlayText(template, values = {}) {
    return String(template).replace(/\{(\w+)\}/g, (match, key) =>
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
    )
}
