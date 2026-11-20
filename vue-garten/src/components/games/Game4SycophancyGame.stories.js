import Game4SycophancyGame from "./Game4SycophancyGame.vue"

export default {
    title: "Spiele/Game4SycophancyGame",
    component: Game4SycophancyGame,
    tags: ["autodocs"],
    argTypes: {
        completed: { action: "completed" },
    },
}

export const Intro = {}

export const KompletterDurchlauf = {
    render: (args) => ({
        components: { Game4SycophancyGame },
        setup() {
            return { args }
        },
        template: "<div style='max-width: 900px; margin: 0 auto'><Game4SycophancyGame v-bind='args' /></div>",
    }),
}
