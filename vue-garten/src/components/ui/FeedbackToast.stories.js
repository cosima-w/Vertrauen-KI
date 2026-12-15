import FeedbackToast from "./FeedbackToast.vue"

// Bühnen-Wrapper: Die cqh-Einheiten der Bausteine brauchen einen
// Container mit container-type: size — wie die 1920×1080-Bühnen
// der Game-Startscreens. Das Toast liegt wie im Spiel (Game 10,
// Mock figcraft://node/5898) zentriert über dem „Absenden“-CTA.
const stageStyle = `
    position: relative;
    container-type: size;
    width: 960px;
    aspect-ratio: 1920 / 1080;
    background: #fdf1ea;
    overflow: hidden;
`

const toastSlotStyle = `
    position: absolute;
    top: 80.046cqh; /* 864.5/10,8 — wie im Spiel */
    left: 50%;
    transform: translateX(-50%);
    max-width: 96%;
`

export default {
    title: "UI/FeedbackToast",
    component: FeedbackToast,
    tags: ["autodocs"],
    argTypes: {
        kind: { control: "radio", options: ["ok", "miss"] },
        text: { control: "text" },
    },
}

export const Erfolg = {
    args: {
        kind: "ok",
        text: "Alle 3 Bereiche gefunden!",
    },
    render: (args) => ({
        components: { FeedbackToast },
        setup() {
            return { args, stageStyle, toastSlotStyle }
        },
        template: `
            <div :style="stageStyle">
                <div :style="toastSlotStyle">
                    <FeedbackToast v-bind="args" />
                </div>
            </div>`,
    }),
}

export const Fehlversuch = {
    args: {
        kind: "miss",
        text: "1 von 3 Bereiche korrekt. Verschiebe die übrigen Lampen und prüfe erneut!",
    },
    render: (args) => ({
        components: { FeedbackToast },
        setup() {
            return { args, stageStyle, toastSlotStyle }
        },
        template: `
            <div :style="stageStyle">
                <div :style="toastSlotStyle">
                    <FeedbackToast v-bind="args" />
                </div>
            </div>`,
    }),
}
