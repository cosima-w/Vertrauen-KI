import StartTitle from "./StartTitle.vue"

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
    title: "UI/StartTitle",
    component: StartTitle,
    tags: ["autodocs"],
    argTypes: {
        text: { control: "text" },
    },
}

export const Standard = {
    args: {
        text: "Das nächste Wort, bitte!",
    },
    render: (args) => ({
        components: { StartTitle },
        setup() {
            return { args, stageStyle }
        },
        template: `
            <div :style="stageStyle">
                <StartTitle :text="args.text" />
            </div>`,
    }),
}
