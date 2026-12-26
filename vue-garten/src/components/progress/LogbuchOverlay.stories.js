import LogbuchOverlay from "./LogbuchOverlay.vue"

export default {
    title: "Hilfskomponenten/LogbuchOverlay",
    component: LogbuchOverlay,
}

export const Geschlossen = {
    args: {},
}

export const Geoeffnet = {
    args: {},
    parameters: {
        // Overlay immer sichtbar rendern (fixed positioning im Viewport)
        layout: "fullscreen",
    },
    render: (args) => ({
        components: { LogbuchOverlay },
        setup() {
            return { args }
        },
        template: "<LogbuchOverlay v-bind='args' @close='() => {}' @open-topic='() => {}' />",
    }),
}
