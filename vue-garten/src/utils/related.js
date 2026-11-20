export function getRelatedTopics(topic, allTopics, count = 3) {
    return allTopics
        .filter((candidate) => candidate.id !== topic.id)
        .sort(
            (a, b) =>
                Math.hypot(a.x - topic.x, a.y - topic.y) -
                Math.hypot(b.x - topic.x, b.y - topic.y),
        )
        .slice(0, count)
}
