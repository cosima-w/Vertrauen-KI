import StartTitle from "./StartTitle.vue"
import TaskBox from "./TaskBox.vue"
import StartButton from "./StartButton.vue"

// Die drei Startscreen-Bausteine im Verband — genau so sitzen sie
// auf allen Game-Startscreens (Titel top 7,037 %, Kasten top
// 60,093 %, CTA top 87,222 % der 1920×1080-Bühne). Die gestrichelte
// Fläche steht für die animierte GameStartArt-Illustration.
const stageStyle = `
    position: relative;
    container-type: size;
    width: 960px;
    aspect-ratio: 1920 / 1080;
    background: #fdf1ea;
    overflow: hidden;
`
const artPlaceholderStyle = `
    position: absolute;
    top: 28%;
    left: 50%;
    transform: translateX(-50%);
    width: 62%;
    height: 26%;
    border: 2px dashed rgba(43, 43, 43, 0.25);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(43, 43, 43, 0.4);
    font-size: 14px;
    box-sizing: border-box;
`

export default {
    title: "UI/Startscreen-Bausteine",
}

export const Standard = {
    render: () => ({
        components: { StartTitle, TaskBox, StartButton },
        setup() {
            return { stageStyle, artPlaceholderStyle }
        },
        template: `
            <div :style="stageStyle">
                <StartTitle text="Das nächste Wort, bitte!" />
                <div :style="artPlaceholderStyle">Illustration (GameXStartArt)</div>
                <TaskBox
                    label="Aufgabe"
                    text="Wähle für jede Person das Modell, das die Frage korrekt beantwortet."
                />
                <StartButton>Los geht’s</StartButton>
            </div>`,
    }),
}
