import StartButton from "./StartButton.vue"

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
    title: "UI/StartButton",
    component: StartButton,
    tags: ["autodocs"],
    argTypes: {
        label: { control: "text" },
    },
}

export const Standard = {
    args: {
        label: "Los geht’s",
    },
    render: (args) => ({
        components: { StartButton },
        setup() {
            return { args, stageStyle }
        },
        template: `
            <div :style="stageStyle">
                <StartButton>{{ args.label }}</StartButton>
            </div>`,
    }),
}
