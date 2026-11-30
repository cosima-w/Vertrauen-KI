import TaskBox from "./TaskBox.vue"

// Bühnen-Wrapper: Die cqh-Einheiten der Bausteine brauchen einen
// Container mit container-type: size — wie die 1920×1080-Bühnen
// der Game-Startscreens.
const stageStyle = `
    position: relative;
    container-type: size;
    width: 960px;
    aspect-ratio: 1920 / 1080;
    background: #fdf1ea;
    overflow: hidden;
`

export default {
    title: "UI/TaskBox",
    component: TaskBox,
    tags: ["autodocs"],
    argTypes: {
        label: { control: "text" },
        text: { control: "text" },
    },
}

export const Standard = {
    args: {
        label: "Aufgabe",
        text: "Wähle für jede Person das Modell, das die Frage korrekt beantwortet.\nAchte darauf, dass alle Modelle im Team die Frage richtig lösen.",
    },
    render: (args) => ({
        components: { TaskBox },
        setup() {
            return { args, stageStyle }
        },
        template: `
            <div :style="stageStyle">
                <TaskBox :label="args.label" :text="args.text" />
            </div>`,
    }),
}
