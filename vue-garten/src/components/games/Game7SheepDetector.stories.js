import Game7SheepDetector from "./Game7SheepDetector.vue"

export default {
    title: "Spiele/Game7SheepDetector",
    component: Game7SheepDetector,
    tags: ["autodocs"],
    argTypes: {
        completed: { action: "completed" },
    },
}

export const Intro = {}

export const KompletterDurchlauf = {
    render: (args) => ({
        components: { Game7SheepDetector },
        setup() {
            return { args }
        },
        template: "<div style='max-width: 900px; margin: 0 auto'><Game7SheepDetector v-bind='args' /></div>",
    }),
}
