import TipBox from "./TipBox.vue"

export default {
    title: "UI/TipBox",
    component: TipBox,
    tags: ["autodocs"],
    argTypes: {
        text: { control: "text" },
    },
}

export const Standard = {
    args: {
        text: "Dolly Parton, geboren 1946, ist die unumstrittene 'Queen of Country'. Sie lebt noch.",
    },
    render: (args) => ({
        components: { TipBox },
        setup() {
            return { args }
        },
        template: `
            <div style="
                container-type: size;
                width: 100%;
                height: 300px;
                display: flex;
                align-items: flex-start;
                justify-content: center;
                padding: 20px;
                background: #fdf1ea;
                box-sizing: border-box;
            ">
                <TipBox v-bind="args" />
            </div>`,
    }),
}
