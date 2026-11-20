/* Die Dateien topics.js, progress.js und badges.js werden
   vorher direkt von index.html geladen. */

function getTopicImage(topic) {
    return `./images/thema${topic.id}.jpg`;
}

/* =========================================================
   ELEMENTE
========================================================= */

const garden =
    document.getElementById(
        "garden-container"
    );

const canvas =
    document.getElementById(
        "canvas"
    );

const modalOverlay =
    document.getElementById(
        "modal-overlay"
    );

const modalContent =
    document.getElementById(
        "modal-content"
    );

const normalModal =
    document.getElementById(
        "normalModal"
    );

const horizontalTrack =
    document.getElementById(
        "horizontalTrack"
    );

const horizontalScroll =
    document.getElementById(
        "horizontalScroll"
    );

const closeBtn =
    document.getElementById(
        "closeBtn"
    );


let currentTopic = null;


/* =========================================================
   KAMERA
========================================================= */

/*
   Die Kamera besteht aus:

   scale = Zoom

   offsetX = horizontale Position

   offsetY = vertikale Position

   Der Canvas wird über transform()
   bewegt.

   Vorteil:
   Wir können den Zoom exakt auf
   den Mauszeiger ausrichten.
*/

let camera = {

    scale: 1,

    x: 0,

    y: 0

};


let targetScale =
    1;

let targetX =
    0;

let targetY =
    0;


let animationFrame =
    null;


/* =========================================================
   GARTEN ERSTELLEN
========================================================= */

function initGarden() {

    topics.forEach(topic => {

        const node =
            document.createElement(
                "div"
            );


        node.className =
            "topic-node";
        node.dataset.topicId = topic.id;

        if (isTopicCompleted(topic.id)) {
            node.classList.add("completed");
        }


        node.style.left =
            topic.x + "px";


        node.style.top =
            topic.y + "px";


        const image =
            document.createElement(
                "img"
            );


        image.className =
            "topic-image";


        image.src =
            getTopicImage(topic);


        image.alt =
            topic.name;


        image.draggable =
            false;


        image.onerror =
            function() {

                this.removeAttribute(
                    "src"
                );

                this.style.background =
                    "#ccc";

            };


        const label =
            document.createElement(
                "div"
            );


        label.className =
            "topic-label";


        label.textContent =
            topic.name;


        node.appendChild(
            image
        );


        node.appendChild(
            label
        );


        node.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                openModal(topic);

            }
        );


        canvas.appendChild(
            node
        );

    });


    const connections = [

        [1,2],[2,3],[3,4],[4,5],

        [1,6],[2,7],[3,8],[4,9],[5,10],

        [6,7],[7,8],[8,9],[9,10],

        [6,11],[7,12],[8,13],[9,14],[10,15],

        [11,12],[12,13],[13,14],[14,15],

        [11,16],[12,17],[13,18],[14,19],[15,20],

        [16,17],[17,18],[18,19],[19,20]

    ];


    connections.forEach(
        pair => {

            drawConnection(
                pair[0],
                pair[1]
            );

        }
    );

}


/* =========================================================
   VERBINDUNGSLINIEN
========================================================= */

function drawConnection(id1,id2) {

    const a =
        topics.find(
            topic =>
                topic.id === id1
        );


    const b =
        topics.find(
            topic =>
                topic.id === id2
        );


    if (!a || !b) {
        return;
    }


    const svg =
        document.getElementById(
            "connections-svg"
        );


    const line =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );


    line.setAttribute(
        "x1",
        a.x + 55
    );


    line.setAttribute(
        "y1",
        a.y + 36
    );


    line.setAttribute(
        "x2",
        b.x + 55
    );


    line.setAttribute(
        "y2",
        b.y + 36
    );


    line.setAttribute(
        "class",
        "connection-line"
    );


    svg.appendChild(
        line
    );

}


/* =========================================================
   KAMERA ANWENDEN
========================================================= */

function applyCamera() {

    canvas.style.transform =
        `translate3d(
            ${camera.x}px,
            ${camera.y}px,
            0
        ) scale(
            ${camera.scale}
        )`;

}


/* =========================================================
   SMOOTH KAMERA ANIMATION
========================================================= */

function animateCamera() {

    const scaleDifference =
        targetScale -
        camera.scale;


    const xDifference =
        targetX -
        camera.x;


    const yDifference =
        targetY -
        camera.y;


    camera.scale +=
        scaleDifference * 0.13;


    camera.x +=
        xDifference * 0.13;


    camera.y +=
        yDifference * 0.13;


    applyCamera();


    if (

        Math.abs(scaleDifference) > 0.001 ||

        Math.abs(xDifference) > 0.1 ||

        Math.abs(yDifference) > 0.1

    ) {

        animationFrame =
            requestAnimationFrame(
                animateCamera
            );

    } else {

        camera.scale =
            targetScale;

        camera.x =
            targetX;

        camera.y =
            targetY;

        applyCamera();

        animationFrame =
            null;

    }

}


/* =========================================================
   KAMERA STARTEN
========================================================= */

function startCameraAnimation() {

    if (!animationFrame) {

        animationFrame =
            requestAnimationFrame(
                animateCamera
            );

    }

}


/* =========================================================
   ALLE 20 BILDER EINPASSEN
========================================================= */

function fitAllImages() {

    /*
       Wir nehmen die tatsächlichen
       Positionen aller Nodes.

       Wichtig:
       Es wird nicht nur der Canvas
       eingepasst, sondern die tatsächliche
       Bounding Box der 20 Bilder.
    */


    const padding =
        60;


    const minX =
        Math.min(
            ...topics.map(
                topic => topic.x
            )
        );


    const minY =
        Math.min(
            ...topics.map(
                topic => topic.y
            )
        );


    const maxX =
        Math.max(
            ...topics.map(
                topic =>
                    topic.x + 110
            )
        );


    const maxY =
        Math.max(
            ...topics.map(
                topic =>
                    topic.y + 115
            )
        );


    const contentWidth =
        maxX -
        minX;


    const contentHeight =
        maxY -
        minY;


    const viewportWidth =
        window.innerWidth;


    const viewportHeight =
        window.innerHeight;


    /*
       Der verfügbare Bereich wird bewusst
       etwas kleiner gerechnet.

       Dadurch bleiben auch die äußersten
       Bilder vollständig sichtbar.
    */

    const availableWidth =
        viewportWidth -
        padding * 2;


    const availableHeight =
        viewportHeight -
        padding * 2;


    let scale =
        Math.min(

            availableWidth /
            contentWidth,

            availableHeight /
            contentHeight

        );


    /*
       Noch etwas Sicherheitsabstand.
    */

    scale *=
        0.92;


    /*
       Niemals größer als 1 starten.
    */

    scale =
        Math.min(
            scale,
            1
        );


    /*
       Mittelpunkt des gesamten Inhalts.
    */

    const centerX =
        minX +
        contentWidth / 2;


    const centerY =
        minY +
        contentHeight / 2;


    /*
       Mittelpunkt des Bildschirms.
    */

    const screenCenterX =
        viewportWidth / 2;


    const screenCenterY =
        viewportHeight / 2;


    /*
       Position berechnen.
    */

    targetScale =
        scale;


    targetX =
        screenCenterX -
        centerX * scale;


    targetY =
        screenCenterY -
        centerY * scale;


    /*
       Beim Laden NICHT animieren.

       Dadurch ist sofort alles sichtbar.
    */

    camera.scale =
        targetScale;


    camera.x =
        targetX;


    camera.y =
        targetY;


    applyCamera();

}


/* =========================================================
   MOUSE ZOOM
========================================================= */

garden.addEventListener(
    "wheel",
    event => {

        event.preventDefault();


        /*
           Mausposition relativ zum
           Browserfenster.
        */

        const mouseX =
            event.clientX;


        const mouseY =
            event.clientY;


        const oldScale =
            targetScale;


        /*
           Sehr weicher Zoom.

           deltaY wird begrenzt,
           damit Trackpads und
           Mausräder angenehm reagieren.
        */

        let delta =
            event.deltaY;


        delta =
            Math.max(
                -100,
                Math.min(
                    100,
                    delta
                )
            );


        const zoomFactor =
            Math.exp(
                -delta * 0.001
            );


        let newScale =
            oldScale *
            zoomFactor;


        /*
           Sehr weit herauszoomen können.
        */

        newScale =
            Math.max(
                0.03,
                Math.min(
                    5,
                    newScale
                )
            );


        /*
           Punkt im Canvas,
           der gerade unter dem Mauszeiger liegt.

           Das ist der entscheidende Teil:
           Der Punkt bleibt beim Zoom
           unter der Maus.
        */

        const worldX =
            (
                mouseX -
                targetX
            ) /
            oldScale;


        const worldY =
            (
                mouseY -
                targetY
            ) /
            oldScale;


        /*
           Neue Kameraposition so berechnen,
           dass worldX/worldY weiterhin
           unter mouseX/mouseY liegen.
        */

        targetX =
            mouseX -
            worldX * newScale;


        targetY =
            mouseY -
            worldY * newScale;


        targetScale =
            newScale;


        startCameraAnimation();

    },
    {
        passive:false
    }
);


/* =========================================================
   DRAG / PAN
========================================================= */

let dragging =
    false;


let dragStartX =
    0;


let dragStartY =
    0;


let cameraStartX =
    0;


let cameraStartY =
    0;


garden.addEventListener(
    "pointerdown",
    event => {

        /*
           Nicht starten, wenn ein Bild
           angeklickt wird.
        */

        if (
            event.target.closest(
                ".topic-node"
            )
        ) {

            return;

        }


        dragging =
            true;


        garden.classList.add(
            "dragging"
        );


        dragStartX =
            event.clientX;


        dragStartY =
            event.clientY;


        cameraStartX =
            targetX;


        cameraStartY =
            targetY;


        garden.setPointerCapture(
            event.pointerId
        );

    }
);


garden.addEventListener(
    "pointermove",
    event => {

        if (!dragging) {
            return;
        }


        targetX =
            cameraStartX +
            (
                event.clientX -
                dragStartX
            );


        targetY =
            cameraStartY +
            (
                event.clientY -
                dragStartY
            );


        camera.x =
            targetX;


        camera.y =
            targetY;


        applyCamera();

    }
);


garden.addEventListener(
    "pointerup",
    event => {

        dragging =
            false;


        garden.classList.remove(
            "dragging"
        );


        try {

            garden.releasePointerCapture(
                event.pointerId
            );

        } catch(e) {}

    }
);


garden.addEventListener(
    "pointercancel",
    () => {

        dragging =
            false;


        garden.classList.remove(
            "dragging"
        );

    }
);


/* =========================================================
   VERWANDTE THEMEN
========================================================= */

function getRelated(topic) {

    return topics

        .filter(
            t =>
                t.id !== topic.id
        )

        .sort(
            (a,b) => {

                const da =
                    Math.hypot(
                        a.x-topic.x,
                        a.y-topic.y
                    );


                const db =
                    Math.hypot(
                        b.x-topic.x,
                        b.y-topic.y
                    );


                return da-db;

            }
        )

        .slice(0,3);

}


/* =========================================================
   MODAL ÖFFNEN
========================================================= */

function openModal(topic) {

    document.getElementById("progress-panel")?.classList.add("hidden-while-modal");

    currentTopic =
        topic;

    const completedNow = isTopicCompleted(topic.id);


    /*
       Immer erstmal klein öffnen.
    */

    modalContent.classList.remove(
        "expanded"
    );


    const related =
        getRelated(topic);


    let relatedHTML =
        "";


    related.forEach(
        relatedTopic => {

            relatedHTML += `

                <button
                    class="related-btn"
                    data-related-id="${relatedTopic.id}"
                    type="button"
                >
                    ${relatedTopic.name}
                </button>

            `;

        }
    );


    normalModal.innerHTML = `

        <button
            class="expand-btn"
            id="expandButton"
            type="button"
            title="Große Ansicht öffnen"
            aria-label="Große Ansicht öffnen"
        >
            ↗
        </button>


        <div class="detail-header">

            <img
                class="detail-main-image"
                src="${getTopicImage(topic)}"
                alt="${topic.name}"
                onerror="
                    this.removeAttribute('src');
                    this.style.background='#ccc';
                "
            >


            <h2>
                ${topic.name}
            </h2>


            <p class="detail-description">
                ${topic.description}
            </p>

            ${
                completedNow
                    ? '<div class="completed-label">✓ Thema abgeschlossen</div>'
                    : ''
            }

        </div>


        <h3>
            Informationen
        </h3>


        <p>
            Klicke oben links auf den Pfeil,
            um die ausführliche Ansicht zu öffnen.
        </p>


        <div class="related-wrapper">

            ${relatedHTML}

        </div>

    `;


    buildHorizontalView(
        topic
    );


    modalOverlay.style.display =
        "flex";


    /*
       EINZIGER Handler für den Pfeil.

       Kein zweiter Handler am
       modal-content mehr.
    */

    const expandButton =
        document.getElementById(
            "expandButton"
        );


    expandButton.addEventListener(
        "click",
        event => {

            event.preventDefault();

            event.stopPropagation();


            if (
                modalContent.classList.contains(
                    "expanded"
                )
            ) {

                shrinkModal();

            } else {

                expandModal();

            }

        }
    );


    /*
       Verwandte Themen.
    */

    normalModal
        .querySelectorAll(
            ".related-btn"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    event => {

                        event.stopPropagation();


                        const id =
                            Number(
                                button.dataset.relatedId
                            );


                        const next =
                            topics.find(
                                t =>
                                    t.id === id
                            );


                        if (next) {

                            openModal(
                                next
                            );

                        }

                    }
                );

            }
        );

}


/* =========================================================
   HORIZONTALE ANSICHT AUFBAUEN
========================================================= */

function buildHorizontalView(topic) {

    let html = `

        <section class="horizontal-section intro">

            <span class="horizontal-number">
                01 / THEMA
            </span>


            <img
                class="horizontal-intro-image"
                src="${getTopicImage(topic)}"
                alt="${topic.name}"
            >


            <h1>
                ${topic.name}
            </h1>


            <p>
                ${topic.description}
            </p>

        </section>


        <section class="horizontal-section info">

            <span class="horizontal-number">
                02 / INFORMATION
            </span>


            <h2>
                Entdecke das Thema
            </h2>


            <div class="info-grid">

    `;


    topic.details.forEach(
        detail => {

            html += `

                <article class="info-card">

                    <h3>
                        ${detail.title}
                    </h3>

                    <p>
                        ${detail.text}
                    </p>

                </article>

            `;

        }
    );


    html += `

            </div>

        </section>


        <section class="horizontal-section game">

            <span class="horizontal-number">
                03 / MINI GAME
            </span>

            ${topic.id === 1 ? `
                <div class="game-box mini-game-box" id="miniGameBox">
                    <div id="game1-container"></div>
                </div>
            ` : topic.id === 2 ? `
                <div class="game-box mini-game-box" id="miniGameBox2">
                    <div id="game2-container"></div>
                </div>
            ` : topic.id === 3 ? `
                <div class="game-box mini-game-box" id="miniGameBox3">
                    <div id="game3-container"></div>
                </div>
            ` : topic.id === 4 ? `
                <div class="game-box mini-game-box" id="miniGameBox4">
                    <div id="game4-container"></div>
                </div>
            ` : topic.id === 5 ? `
                <div class="game-box mini-game-box" id="miniGameBox5">
                    <div id="game5-container"></div>
                </div>
            ` : topic.id === 6 ? `
                <div class="game-box mini-game-box" id="miniGameBox6">
                    <div id="game6-container"></div>
                </div>
            ` : topic.id === 7 ? `
                <div class="game-box mini-game-box" id="miniGameBox7">
                    <div id="game7-container"></div>
                </div>
            ` : `
                <div class="game-box">
                    <h2>🧠 Mini-Game</h2>

                    <p class="game-question">
                        ${topic.quiz.question}
                    </p>

                    <div class="quiz-options">
            ` + topic.quiz.options.map((option,index) => `
                        <div
                            class="quiz-option"
                            data-answer="${index}"
                            data-correct="${topic.quiz.correct}"
                        >
                            ${option}
                        </div>
            `).join('') + `
                    </div>

                    <div class="quiz-result" id="quizResult"></div>
                </div>
            `}

        </section>


        <section class="horizontal-section related">

            <span class="horizontal-number">
                04 / VERWANDTE THEMEN
            </span>


            <h2>
                Verwandte Themen
            </h2>


            <p>
                Entdecke weitere Themen aus
                deinem digitalen Garten.
            </p>


            <div class="related-wrapper">

    `;


    getRelated(topic).forEach(
        relatedTopic => {

            html += `

                <button
                    class="related-btn"
                    data-horizontal-id="${relatedTopic.id}"
                    type="button"
                >
                    ${relatedTopic.name}
                </button>

            `;

        }
    );


    html += `

            </div>

        </section>

    `;


    horizontalTrack.innerHTML =
        html;


    /*
       Buttons in der horizontalen Ansicht.
    */

    horizontalTrack
        .querySelectorAll(
            "[data-horizontal-id]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    event => {

                        event.stopPropagation();


                        const id =
                            Number(
                                button.dataset.horizontalId
                            );


                        const next =
                            topics.find(
                                t =>
                                    t.id === id
                            );


                        if (next) {

                            openModal(
                                next
                            );


                            requestAnimationFrame(
                                () => {

                                    expandModal();

                                }
                            );

                        }

                    }
                );

            }
        );


    /*
       Quiz.
    */

    horizontalTrack
        .querySelectorAll(
            ".quiz-option"
        )
        .forEach(
            option => {

                option.addEventListener(
                    "click",
                    () => {

                        checkAnswer(
                            option
                        );

                    }
                );

            }
        );

    if (topic.id === 1) {
        requestAnimationFrame(() => {
            startGame1();
        });
    }

    if (topic.id === 2) {
        requestAnimationFrame(() => {
            startGame2();
        });
    }

    if (topic.id === 3) {
        requestAnimationFrame(() => {
            startGame3();
        });
    }

    if (topic.id === 4) {
        requestAnimationFrame(() => {
            startGame4();
        });
    }

    if (topic.id === 5) {
        requestAnimationFrame(() => {
            startGame5();
        });
    }

    if (topic.id === 6) {
        requestAnimationFrame(() => {
            startGame6();
        });
    }

    if (topic.id === 7) {
        requestAnimationFrame(() => {
            startGame7();
        });
    }

}



/* =========================================================
   OVERLAY VERGRÖSSERN
========================================================= */

function expandModal() {

    // Beim Öffnen immer sofort an den Anfang (01) springen.
    // Für diesen Programmsprung wird Smooth-Scrolling kurz deaktiviert,
    // damit der Nutzer nicht erst 02/03 sieht und dann zurückscrollt.
    horizontalScroll.style.scrollBehavior = "auto";
    horizontalScroll.scrollLeft = 0;

    modalContent.classList.add(
        "expanded"
    );


    const button =
        document.getElementById(
            "expandButton"
        );


    if (button) {

        button.textContent =
            "↙";

        button.title =
            "Overlay verkleinern";

        button.setAttribute(
            "aria-label",
            "Overlay verkleinern"
        );

    }


    horizontalScroll.scrollLeft =
        0;

    // Nach dem Layout noch einmal sicher auf Abschnitt 01 setzen.
    requestAnimationFrame(() => {
        horizontalScroll.style.scrollBehavior = "auto";
        horizontalScroll.scrollLeft = 0;
        requestAnimationFrame(() => {
            horizontalScroll.style.scrollBehavior = "";
        });
    });

}


/* =========================================================
   OVERLAY WIEDER VERKLEINERN
========================================================= */

function shrinkModal() {

    /*
       Genau hier lag vorher der Fehler.

       Der expanded-Klassenzustand wird
       tatsächlich entfernt.
    */

    modalContent.classList.remove(
        "expanded"
    );


    const button =
        document.getElementById(
            "expandButton"
        );


    if (button) {

        button.textContent =
            "↗";

        button.title =
            "Große Ansicht öffnen";

        button.setAttribute(
            "aria-label",
            "Große Ansicht öffnen"
        );

    }

}


/* =========================================================
   HORIZONTALES SCROLLEN
========================================================= */

horizontalScroll.addEventListener(
    "wheel",
    event => {

        /*
           Vertikales Mausrad wird in
           horizontales Scrollen übersetzt.
        */

        // Zeigt das Rad auf ein Mini-Game, wird NICHT in
        // horizontales Scrollen übersetzt: Das Spiel scrollt
        // stattdessen natuerlich vertikal (Innen-Scroll), ohne
        // dass die Leiste - und damit das Spiel - dabei seitlich
        // wegrutscht. Überall sonst bleibt die Uebersetzung als
        // Abschnitts-Navigation erhalten.
        if (event.target.closest("[id^='miniGameBox']")) {
            return;
        }

        const movement =
            Math.abs(event.deltaX) >
            Math.abs(event.deltaY)

                ? event.deltaX
                : event.deltaY;


        if (movement !== 0) {

            event.preventDefault();


            horizontalScroll.scrollLeft +=
                movement;

        }

    },
    {
        passive:false
    }
);


/* =========================================================
   HORIZONTALES DRAGGING
========================================================= */

let horizontalDragging =
    false;


let horizontalStartX =
    0;


let horizontalStartScroll =
    0;


horizontalScroll.addEventListener(
    "mousedown",
    event => {

        // Greift der Nutzer direkt ins Mini-Game, darf der Drag
        // die Leiste nicht mitnehmen (sonst wandert das Spiel
        // beim Ziehen seitlich weg). Überall sonst: normaler
        // Leisten-Drag als Navigation.
        if (event.target.closest("[id^='miniGameBox']")) {
            return;
        }

        if (
            event.target.closest(
                "button"
            )
        ) {

            return;

        }


        horizontalDragging =
            true;


        horizontalStartX =
            event.pageX;


        horizontalStartScroll =
            horizontalScroll.scrollLeft;

    }
);


window.addEventListener(
    "mousemove",
    event => {

        if (!horizontalDragging) {
            return;
        }


        horizontalScroll.scrollLeft =
            horizontalStartScroll -
            (
                event.pageX -
                horizontalStartX
            );

    }
);


window.addEventListener(
    "mouseup",
    () => {

        horizontalDragging =
            false;

    }
);


/* =========================================================
   QUIZ
========================================================= */

function checkAnswer(option) {

    const selected =
        Number(
            option.dataset.answer
        );


    const correct =
        Number(
            option.dataset.correct
        );


    const options =
        option.parentElement
            .querySelectorAll(
                ".quiz-option"
            );


    options.forEach(
        item => {

            item.classList.remove(
                "correct",
                "wrong"
            );

        }
    );


    const result =
        document.getElementById(
            "quizResult"
        );


    if (
        selected === correct
    ) {

        option.classList.add(
            "correct"
        );


        result.textContent =
            "🎉 Richtig! Das Thema ist abgeschlossen.";

        result.style.color =
            "#3f8753";

        if (!isTopicCompleted(currentTopic.id)) {
            completeTopic(currentTopic.id);
            updateCompletedTopicVisual(currentTopic.id);
            showCompletion(currentTopic);
        }

    } else {

        option.classList.add(
            "wrong"
        );


        options[
            correct
        ].classList.add(
            "correct"
        );


        result.textContent =
            "Die richtige Antwort ist markiert.";

        result.style.color =
            "#a24f4f";

    }

}


function updateCompletedTopicVisual(topicId) {
    const node = canvas.querySelector(`[data-topic-id="${topicId}"]`);
    if (node) node.classList.add("completed");
    updateProgressUI();
}

function showCompletion(topic) {
    const overlay = document.getElementById("completion-overlay");
    const text = document.getElementById("completion-text");
    const badgeName = document.getElementById("completion-badge-name");
    const badgeImage = document.getElementById("completion-badge-image");

    if (!overlay) return;

    if (text) text.textContent = `Du hast ${topic.name} abgeschlossen.`;
    if (badgeName) badgeName.textContent = topic.badge.name;
    if (badgeImage) {
        badgeImage.src = topic.badge.image;
        badgeImage.alt = topic.badge.name;
    }

    overlay.classList.add("visible");
}

function closeCompletion() {
    document.getElementById("completion-overlay")?.classList.remove("visible");
}

/* =========================================================
   MODAL SCHLIESSEN
========================================================= */

function closeModal() {


    closeCompletion();

    modalOverlay.style.display =
        "none";


    modalContent.classList.remove(
        "expanded"
    );

}


closeBtn.addEventListener(
    "click",
    closeModal
);


modalOverlay.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            modalOverlay
        ) {

            closeModal();

        }

    }
);


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
        ) {

            closeModal();

        }

    }
);


/* =========================================================
   START
========================================================= */

initGarden();
initializeProgress();
initializeBadges(topics);

document.getElementById("badges-button")?.addEventListener("click", openBadges);
document.getElementById("badges-close")?.addEventListener("click", closeBadges);
document.getElementById("badges-overlay")?.addEventListener("click", event => {
    if (event.target === document.getElementById("badges-overlay")) closeBadges();
});

document.getElementById("completion-close")?.addEventListener("click", closeCompletion);
document.getElementById("completion-overlay")?.addEventListener("click", event => {
    if (event.target === document.getElementById("completion-overlay")) closeCompletion();
});




/*
   Warten, bis der Browser die
   Bildschirmgröße kennt.
*/

requestAnimationFrame(
    () => {

        fitAllImages();

    }
);


/* =========================================================
   RESIZE
========================================================= */

window.addEventListener(
    "resize",
    () => {

        /*
           Beim Resize sofort wieder
           alle 20 Bilder einpassen.
        */

        fitAllImages();

    }
);


/* =========================================================
   HINWEIS AUSBLENDEN
========================================================= */

setTimeout(
    () => {

        const hint =
            document.getElementById(
                "ui-hint"
            );


        if (hint) {

            hint.style.opacity =
                "0";

        }

    },
    5000
);

// ============================================================
// GAME 1 – Start / Abschluss
// ============================================================

function startGame1() {
    const container = document.getElementById("game1-container");
    if (!container || typeof game1 === "undefined") {
        console.error("Game 1 konnte nicht gestartet werden.");
        return;
    }

    container.style.display = "block";
    game1.start();
}

// ============================================================
// GAME 2 - Start
// ============================================================

function startGame2() {
    const container = document.getElementById("game2-container");
    if (!container || typeof game2 === "undefined") {
        console.error("Game 2 konnte nicht gestartet werden.");
        return;
    }

    container.style.display = "block";
    game2.start();
}

// ============================================================
// GAME 3 - Start
// ============================================================

function startGame3() {
    const container = document.getElementById("game3-container");
    if (!container || typeof game3 === "undefined") {
        console.error("Game 3 konnte nicht gestartet werden.");
        return;
    }

    container.style.display = "block";
    game3.start();
}

// ============================================================
// GAME 4 - Start
// ============================================================

function startGame4() {
    const container = document.getElementById("game4-container");
    if (!container || typeof game4 === "undefined") {
        console.error("Game 4 konnte nicht gestartet werden.");
        return;
    }

    container.style.display = "block";
    game4.start();
}

// ============================================================
// GAME 5 - Start
// ============================================================

function startGame5() {
    const container = document.getElementById("game5-container");
    if (!container || typeof game5 === "undefined") {
        console.error("Game 5 konnte nicht gestartet werden.");
        return;
    }

    container.style.display = "block";
    game5.start();
}

// ============================================================
// GAME 6 - Start
// ============================================================

function startGame6() {
    const container = document.getElementById("game6-container");
    if (!container || typeof game6 === "undefined") {
        console.error("Game 6 konnte nicht gestartet werden.");
        return;
    }

    container.style.display = "block";
    game6.start();
}

// ============================================================
// GAME 7 - Start
// ============================================================

function startGame7() {
    const container = document.getElementById("game7-container");
    if (!container || typeof game7 === "undefined") {
        console.error("Game 7 konnte nicht gestartet werden.");
        return;
    }

    container.style.display = "block";
    game7.start();
}

function completeCurrentGame(topicId = 1) {
    if (typeof completeTopic === "function") {
        // topicId: 1 = Game 1 (Token-Game), 2 = Game 2 (Knowledge Cutoff),
        // 3 = Game 3 (Bias), 4 = Game 4 (Sycophancy), 5 = Game 5 (Sequenz-Game),
        // 6 = Game 6 (Finde das Muster), 7 = Game 7 (Trainingsdaten/Schaf-Detektor).
        completeTopic(topicId);
    }

    if (typeof updateCompletedTopicVisual === "function") {
        updateCompletedTopicVisual(topicId);
    }

    if (typeof renderBadges === "function") {
        renderBadges();
    }

    // Danach die normale Kapitel-Abschlussmeldung mit Abzeichen anzeigen.
    if (typeof showCompletion === "function" && typeof currentTopic !== "undefined" && currentTopic) {
        showCompletion(currentTopic);
    }
}
