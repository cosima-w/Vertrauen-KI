// Verwandte Themen (Pills im Themen-Overlay und „Verwandte Themen“-Sektion):
// Steht im Thema eine explizite Liste `relatedIds` (Reihenfolge = Anzeige-
// reihenfolge, gepflegt über Overlay-Themen-Texte.md), wird sie verwendet.
// Ohne Liste greift die Automatik: die {count} räumlich nächsten Themen.
export function getRelatedTopics(topic, allTopics, count = 3) {
    if (Array.isArray(topic.relatedIds) && topic.relatedIds.length) {
        const byId = new Map(allTopics.map((candidate) => [candidate.id, candidate]))
        return topic.relatedIds
            .filter((id) => id !== topic.id && byId.has(id))
            .map((id) => byId.get(id))
    }
    return allTopics
        .filter((candidate) => candidate.id !== topic.id)
        .sort(
            (a, b) =>
                Math.hypot(a.x - topic.x, a.y - topic.y) -
                Math.hypot(b.x - topic.x, b.y - topic.y),
        )
        .slice(0, count)
}
