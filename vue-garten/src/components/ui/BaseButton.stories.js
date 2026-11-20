import BaseButton from "./BaseButton.vue"

export default {
    title: "UI/BaseButton",
    component: BaseButton,
    tags: ["autodocs"],
    argTypes: {
        variant: { control: "radio", options: ["primary", "pill"] },
        size: { control: "radio", options: ["sm", "md", "lg", "xl"] },
        disabled: { control: "boolean" },
        click: { action: "click" },
    },
}

export const Primary = {
    args: { variant: "primary", size: "md" },
    render: (args) => ({
        components: { BaseButton },
        setup() {
            return { args }
        },
        template: `<BaseButton v-bind="args" @click="args.click">Starten</BaseButton>`,
    }),
}

export const Pills = {
    render: (args) => ({
        components: { BaseButton },
        setup() {
            return { args }
        },
        template: `
            <div style="
                display: flex;
                gap: 16px;
                padding: 40px;
                background: #f2efe4;
                font-family: 'Cabinet Grotesk', Inter, sans-serif;
            ">
                <BaseButton v-bind="args" size="lg" @click="args.click">Tokens →</BaseButton>
                <BaseButton v-bind="args" size="lg" @click="args.click">Daten</BaseButton>
                <BaseButton v-bind="args" size="lg" @click="args.click">Training</BaseButton>
            </div>
        `,
    }),
}
Pills.args = { variant: "pill" }

export const Overview = {
    render: (args) => ({
        components: { BaseButton },
        setup() {
            return { args }
        },
        template: `
            <div style="
                display: grid;
                gap: 20px;
                padding: 40px;
                background: #f2efe4;
                font-family: 'Cabinet Grotesk', Inter, sans-serif;
                place-items: start;
            ">
                <div><BaseButton size="sm">sm</BaseButton> <BaseButton size="md">md</BaseButton></div>
                <div><BaseButton variant="pill" size="lg">Pill lg</BaseButton></div>
                <div><BaseButton size="xl">Starten groß</BaseButton></div>
                <div><BaseButton variant="pill" size="lg" disabled>Pill disabled</BaseButton></div>
            </div>
        `,
    }),
}
