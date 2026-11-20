export const game3Data = {
    title: "Bias – Wenn KI Vorurteile lernt",

    intro: {
        title: "Du prüfst eine KI für eine Personalabteilung",
        hint: "Ablauf: Regler ausprobieren → Ranking beobachten → Auflösung → Reflexion."
    },

    // --------------------------------------------------------
    // Historische Bewerbungen: Basis der Slider-Sandbox.
    // Bewusst so gebaut: Tennis kommt bei Eingestellten
    // auffällig oft vor (2 von 3) – aber nicht alle
    // Eingestellten spielen Tennis (Sam kocht) und nicht alle
    // Tennis-Spieler wurden eingestellt (Jamie abgelehnt).
    // Kim (Lesen, solide aber nicht top) wurde abgelehnt –
    // sie ist die Zielperson der Slider-Aufgabe und das einzige
    // editierbare Profil (Taylor wurde zugunsten der
    // scrollfreien Liste gestrichen).
    // --------------------------------------------------------
    historicalApplicants: [
        {
            id: "alex",
            name: "Alex",
            hobby: "Tennis",
            experience: "5 Jahre",
            experienceYears: 5,
            qualification: "Sehr gut",
            qualPoints: 5,
            fachlicheQuali: 4,
            teamfaehig: 3,
            hired: true
        },
        {
            id: "robin",
            name: "Robin",
            hobby: "Tennis",
            experience: "4 Jahre",
            experienceYears: 4,
            qualification: "Sehr gut",
            qualPoints: 5,
            fachlicheQuali: 5,
            teamfaehig: 4,
            hired: true
        },
        {
            id: "sam",
            name: "Sam",
            hobby: "Kochen",
            experience: "5 Jahre",
            experienceYears: 5,
            qualification: "Sehr gut",
            qualPoints: 5,
            fachlicheQuali: 4,
            teamfaehig: 5,
            hired: true
        },
        {
            id: "jamie",
            name: "Jamie",
            hobby: "Tennis",
            experience: "2 Jahre",
            experienceYears: 2,
            qualification: "Mittel",
            qualPoints: 1,
            fachlicheQuali: 2,
            teamfaehig: 3,
            hired: false
        },
        {
            id: "kim",
            name: "Kim",
            hobby: "Lesen",
            experience: "3 Jahre",
            experienceYears: 3,
            qualification: "Gut",
            qualPoints: 3,
            fachlicheQuali: 3,
            teamfaehig: 4,
            hired: false
        }
    ],

    // --------------------------------------------------------
    // „Gelernte Regel“ der simulierten KI: fester Bonus für
    // das Hobby Tennis (siehe sliderScore in der Komponente).
    // --------------------------------------------------------
    tennisBonus: 9,

    // --------------------------------------------------------
    // Slider-Sandbox (Screen 2): Fünf historische Profile stehen
    // untereinander in einem dynamischen Ranking (sortiert nach
    // KI-Score). NUR Kims Profil ist editierbar: Regler (1–5)
    // für Berufserfahrung, Fachliche Qualifikation und
    // Teamfähigkeit plus ein Hobby-Regler
    // (Tennis/Kochen/Wandern/Lesen). Der Score passt sich live
    // an, Kims Zeile wandert im Ranking mit.
    // Ziel: Kim auf Platz 1. Reine Werte (max. 15 Pkt.) reichen
    // nicht an Jamie (16) heran – erst das Hobby „Tennis"
    // (+9 Bonus) macht Kim zur Spitze. Die KI belohnt ein
    // irrelevante Merkmal, nicht Leistung.
    // --------------------------------------------------------
    hobbyOptions: ["Tennis", "Kochen", "Wandern", "Lesen"],

    sliderGame: {
        task: "🎯 Ziel: Bring Kim auf Platz 1!",
        intro: "Eine Bewerbungs-KI hat Bewerber in ein Ranking sortiert. Nur Kims Profil lässt sich verändern – bringe sie auf Platz 1, indem du die Slider verschiebst.",
        hint: "Achte darauf, was die KI wirklich honoriert: Erfahrung, Qualifikation, Teamfähigkeit – oder doch etwas ganz anderes?",
        sliders: [
            { key: "exp", label: "Berufserfahrung" },
            { key: "fachl", label: "Fachl. Qualifikation" },
            { key: "team", label: "Teamfähigkeit" },
        ],
        successHobby: "Kim sitzt auf Platz 1 – aber schau genau: Selbst mit perfekten Werten (15 Punkte) wäre Kim an den Tennis-Bewerbern nicht vorbeigekommen. Erst das Hobby „Tennis“ (+9 Bonus) hat den Ausschlag gegeben. Die KI belohnt damit ein Merkmal, das mit der Eignung nichts zu tun hat.",
        successRaised: "Kim ist auf Platz 1 – durch ihre geänderten Profilwerte. Doch der Weg dorthin zeigt: Ohne die Bonus-Gewichtung des Hobbys wäre dieser Platz nicht möglich gewesen.",
    },

    // --------------------------------------------------------
    // Bias-Moment (Auflösung): Reflexionsfrage mit
    // Mehrfachauswahl. Drei Kriterien sind sinnvoll,
    // das Hobby ist bewusst die Falle – es war nur die
    // zufällige Korrelation aus den historischen Daten.
    // --------------------------------------------------------
    criteriaOptions: [
        {
            id: "skills",
            text: "Relevante Fähigkeiten",
            correct: true
        },
        {
            id: "career",
            text: "Berufserfahrung",
            correct: true
        },
        {
            id: "hobby",
            text: "Ein Hobby, das häufig bei früheren Einstellungen vorkam",
            correct: false
        },
        {
            id: "proof",
            text: "Nachweisbare Qualifikationen",
            correct: true
        }
    ],

    biasMoment: {
        title: "Die KI hat ein Muster erkannt. Aber hat sie das Richtige gelernt?",
        paragraphs: [
            "In historischen Daten kann Tennis zufällig häufiger bei Eingestellten vorkommen. Daraus folgt nicht, dass Tennis jemanden für den Job qualifiziert.",
            "Übernimmt eine KI solche Korrelationen, bewertet sie irrelevante Merkmale – und reproduziert die Muster der Trainingsdaten, statt Eignung fair zu bewerten.",
            "Auch die Regler-Aufgabe zeigt das: Damit Kim nach oben rutschte, musstest du an den Profilen drehen – vermutlich am effektivsten über das Hobby. In der Realität gibt es diese Regler nicht: Kim würde einfach abgelehnt, und die KI würde ihr Urteil mit vermeintlich objektivem Score begründen."
        ],
        warning: {
            title: "Kernaussage: Korrelation ist nicht Qualifikation",
            text: "Gemeinsamkeiten erfolgreicher Bewerbungen sind nicht automatisch relevant für die Eignung. Trainiert eine KI auf verzerrten Daten, setzt sie die Muster der Vergangenheit fort – scheinbar objektiv und im großen Stil."
        },
        reflectionQuestion: "Was sollte bei einer Bewerbung wirklich zählen?"
    },

    // --------------------------------------------------------
    // Reflexion (Screen 6): Gedankenimpulse zum Aufklappen.
    // --------------------------------------------------------
    impulses: [
        {
            q: "Warum reicht es nicht, dass die KI auffällige Muster „findet“?",
            a: "Eine Korrelation ist nur eine gemeinsame Auffälligkeit – kein Beleg für einen sachlichen Zusammenhang. Die KI bewertet ihre Muster nicht: Sie kennt keine Fairness-Regeln und kein Fachwissen, sie rechnet nur ab, was in den Trainingsdaten häufig zusammen auftrat. Ob ein Merkmal inhaltlich relevant ist, müssen Menschen entscheiden."
        },
        {
            q: "Woher kommen verzerrte historische Daten in echten Bewerbungsprozessen?",
            a: "Historische Einstellungsentscheidungen wurden von Menschen getroffen – inklusive unbewusster Vorlieben, Klischees und struktureller Ungleichheiten (z. B. wenn bestimmte Gruppen gar nicht erst eingeladen wurden). Trainiert man eine KI auf solchen Entscheidungen, macht das System die Vergangenheit zur Norm und kann bestehende Benachteiligung verstärken."
        },
        {
            q: "Wie ließe sich die Bewerbungs-KI in diesem Beispiel fairer machen?",
            a: "Zum Beispiel: irrelevante Merkmale (Hobby, Name, Foto, Alter) gar nicht erst in die Bewertung geben, sich auf nachweisbar relevante Kriterien beschränken (Fähigkeiten, Erfahrung, Qualifikationen), Trainingsdaten auf Verzerrungen prüfen und die Entscheidungen regelmäßig kontrollieren – am besten durch Menschen, die nachvollziehen können, warum jemand abgelehnt wurde."
        },
        {
            q: "Warum ist Transparenz so wichtig, wenn KI im Recruiting eingesetzt wird?",
            a: "Nur wenn klar ist, welche Kriterien ein System nutzt, lassen sich Verzerrungen erkennen und korrigieren. Bewerber haben außerdem ein Recht darauf zu erfahren, warum sie abgelehnt wurden – rein automatisierte Entscheidungen ohne menschliche Prüfung sind in der EU (DSGVO, Art. 22) grundsätzlich unzulässig."
        }
    ],
}