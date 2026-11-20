import Game3BiasGame from "./Game3BiasGame.vue"

export default {
    title: "Spiele/Game3BiasGame",
    component: Game3BiasGame,
    tags: ["autodocs"],
    argTypes: {
        completed: { action: "completed" },
    },
}

export const Intro = {}

export const KompletterDurchlauf = {
    render: (args) => ({
        components: { Game3BiasGame },
        setup() {
            return { args }
        },
        template: "<div style='max-width: 900px; margin: 0 auto'><Game3BiasGame v-bind='args' /></div>",
    }),
}
