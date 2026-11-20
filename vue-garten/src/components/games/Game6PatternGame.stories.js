import Game6PatternGame from "./Game6PatternGame.vue"

export default {
    title: "Spiele/Game6PatternGame",
    component: Game6PatternGame,
    tags: ["autodocs"],
    argTypes: {
        completed: { action: "completed" },
    },
}

export const Intro = {}

export const KompletterDurchlauf = {
    render: (args) => ({
        components: { Game6PatternGame },
        setup() {
            return { args }
        },
        template: "<div style='max-width: 900px; margin: 0 auto'><Game6PatternGame v-bind='args' /></div>",
    }),
}
