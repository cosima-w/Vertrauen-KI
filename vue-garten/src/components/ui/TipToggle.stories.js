import TipToggle from "./TipToggle.vue"
import TipBox from "./TipBox.vue"

// Bühnen-Wrapper: Die cqh-Einheiten der Bausteine brauchen einen
// Container mit container-type: size — wie die 1920×1080-Bühnen
// der Game-Startscreens. Die Pill sitzt wie im Spiel (Game 10,
// Mock figcraft://node/5882) unten rechts.
const stageStyle = `
    position: relative;
    container-type: size;
    width: 960px;
    aspect-ratio: 1920 / 1080;
    background: #fdf1ea;
    overflow: hidden;
`

const rowStyle = `
    position: absolute;
    top: 86.852cqh; /* 938/10,8 — wie im Spiel */
    right: 6.667cqh;
`

const tipText =
    "Ich erkenne Dinge immer an ganz bestimmten Stellen: am Kopf — " +
    "Augen, Nase, Ohren —, am Fell des Körpers und an den Pfoten. " +
    "Schau genau dort nach!"

export default {
    title: "UI/TipToggle",
    component: TipToggle,
    tags: ["autodocs"],
    argTypes: {
        open: { control: "boolean" },
        label: { control: "text" },
        click: { action: "click" },
    },
}

export const Geschlossen = {
    args: { open: false },
    render: (args) => ({
        components: { TipToggle },
        setup() {
            return { args, stageStyle, rowStyle }
        },
        template: `
            <div :style="stageStyle">
                <div :style="rowStyle">
                    <TipToggle v-bind="args" @click="args.click" />
                </div>
            </div>`,
    }),
}

// Offen mit Tipp-Bubble, wie im Spiel: Die Bubble (ui/TipBox) klappt
// über der Pill nach oben auf.
export const Offen = {
    args: { open: true },
    render: (args) => ({
        components: { TipToggle, TipBox },
        setup() {
            return { args, stageStyle, rowStyle, tipText }
        },
        template: `
            <div :style="stageStyle">
                <div :style="rowStyle">
                    <TipBox
                        :text="tipText"
                        style="position: absolute; bottom: calc(100% + 0.9cqh); right: 0; width: 51.85cqh;"
                    />
                    <TipToggle v-bind="args" @click="args.click" />
                </div>
            </div>`,
    }),
}
