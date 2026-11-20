let topicsReference = [];

function initializeBadges(topics) {
    topicsReference = topics;
    renderBadges();
}

function openBadges() {
    renderBadges();
    document.getElementById("badges-overlay")?.classList.add("visible");
}

function closeBadges() {
    document.getElementById("badges-overlay")?.classList.remove("visible");
}

function renderBadges() {
    const grid = document.getElementById("badges-grid");
    if (!grid) return;

    const { badges } = getProgress();
    document.getElementById("badges-earned").textContent = badges.length;
    document.getElementById("badges-total").textContent = topicsReference.length;
    grid.innerHTML = "";

    const earnedTopics = topicsReference.filter(topic => badges.includes(topic.id));

    if (!earnedTopics.length) {
        grid.innerHTML = `<div class="badges-empty">Noch kein Abzeichen gesammelt.<br>Schließe ein Thema mit dem Quiz oder Mini-Spiel ab.</div>`;
        return;
    }

    earnedTopics.forEach(topic => {
        const card = document.createElement("div");
        card.className = "badge-card earned";
        card.innerHTML = `
            <img src="${topic.badge.image}" alt="${topic.badge.name}">
            <strong>${topic.badge.name}</strong>
            <small>✓ Erhalten</small>
        `;
        grid.appendChild(card);
    });
}
