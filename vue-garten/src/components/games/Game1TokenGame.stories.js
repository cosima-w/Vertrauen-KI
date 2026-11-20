import Game1TokenGame from "./Game1TokenGame.vue"

export default {
    title: "Spiele/Game1TokenGame",
    component: Game1TokenGame,
    tags: ["autodocs"],
    argTypes: {
        completed: { action: "completed" },
    },
}

export const Intro = {}

export const KompletterDurchlauf = {
    render: (args) => ({
        components: { Game1TokenGame },
        setup() {
            return { args }
        },
        template: "<div style='max-width: 900px; margin: 0 auto'><Game1TokenGame v-bind='args' /></div>",
    }),
}
