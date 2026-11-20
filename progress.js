// Testmodus: Fortschritt und Abzeichen gelten nur während dieses Seitenaufrufs.
// Beim Neuladen oder erneuten Öffnen startet alles wieder bei 0 / 20.

let progress = {
    completedTopics: [],
    badges: []
};

function initializeProgress() {
    // Frühere gespeicherte Teststände entfernen.
    try {
        localStorage.removeItem("digitaler-garten-progress-v2");
        localStorage.removeItem("digitaler-garten-progress-v3");
    } catch (error) {
        console.warn("Alte Testdaten konnten nicht entfernt werden:", error);
    }

    progress = {
        completedTopics: [],
        badges: []
    };

    updateProgressUI();
}

function isTopicCompleted(topicId) {
    return progress.completedTopics.includes(topicId);
}

function completeTopic(topicId) {
    if (!progress.completedTopics.includes(topicId)) {
        progress.completedTopics.push(topicId);
    }

    if (!progress.badges.includes(topicId)) {
        progress.badges.push(topicId);
    }

    updateProgressUI();
}

function getProgress() {
    return {
        completedTopics: [...progress.completedTopics],
        badges: [...progress.badges]
    };
}

function updateProgressUI() {
    const completed = progress.completedTopics.length;
    const percentage = Math.round((completed / 20) * 100);

    const count = document.getElementById("progress-count");
    const fill = document.getElementById("progress-fill");
    const badges = document.getElementById("badge-count");

    if (count) count.textContent = `${completed} / 20`;
    if (fill) fill.style.width = `${percentage}%`;
    if (badges) badges.textContent = progress.badges.length;
}
