import Game1Panorama from "./Game1Panorama.vue"

export default {
    title: "Spiele/Game1Panorama",
    component: Game1Panorama,
    tags: ["autodocs"],
    argTypes: {
        start: { action: "start" },
        link: { action: "link" },
    },
}

export const Standard = {
    render: (args) => ({
        components: { Game1Panorama },
        setup() {
            return { args }
        },
        template: `
            <div style="position: relative; height: 100vh; overflow: hidden">
                <Game1Panorama v-bind="args" />
            </div>
        `,
    }),
}
