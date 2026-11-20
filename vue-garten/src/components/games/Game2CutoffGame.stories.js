import Game2CutoffGame from "./Game2CutoffGame.vue"

export default {
    title: "Spiele/Game2CutoffGame",
    component: Game2CutoffGame,
    tags: ["autodocs"],
    argTypes: {
        completed: { action: "completed" },
    },
}

export const Intro = {}

export const KompletterDurchlauf = {
    render: (args) => ({
        components: { Game2CutoffGame },
        setup() {
            return { args }
        },
        template: "<div style='max-width: 900px; margin: 0 auto'><Game2CutoffGame v-bind='args' /></div>",
    }),
}
