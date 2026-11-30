// Palette-Übersicht der Game-Design-Tokens ( definiert in main.css :root).
// Werkstatt-Ansicht: Hier siehst du jede Farbe mit Namen und Hexwert —
// zum Vergleichen und Aussuchen, wenn du Screens baust. Änderungen an
// den Werten erfolgen zentral in main.css.
const tokens = [
    {
        name: "--pp-accent",
        hex: "#e56837",
        note: "Orange aus den Mocks: Überschriften, CTAs, Startscreens",
    },
    {
        name: "--pp-accent-warm",
        hex: "#e0673c",
        note: "wärmeres Orange: BaseButton, Game-Bodies (Zusammenführung offen)",
    },
    {
        name: "--pp-pill",
        hex: "#ffd8c8",
        note: "Frage-Pill-Rosa (Game2.png)",
    },
    {
        name: "--pp-pill-selected",
        hex: "#ffe4d5",
        note: "gewähltes Item (Game2.png)",
    },
    {
        name: "--pp-cream",
        hex: "#fff5ef",
        note: "heller Creme-Grund für Controls",
    },
    {
        name: "--pp-ink",
        hex: "#2b2b2b",
        note: "primäre Textfarbe",
    },
    {
        name: "--pp-green",
        hex: "#4f7f45",
        note: "Game-Grün (game-button, Erfolg)",
    },
]

export default {
    title: "UI/Palette",
    tags: ["autodocs"],
}

export const Farben = {
    render: () => ({
        setup() {
            return { tokens }
        },
        template: `
            <div style="display: flex; flex-wrap: wrap; gap: 16px; font-family: sans-serif;">
                <div
                    v-for="t in tokens"
                    :key="t.name"
                    style="width: 190px; border: 1px solid #ddd; border-radius: 10px; overflow: hidden; background: #fff;"
                >
                    <div :style="{ background: t.hex, height: '90px' }" />
                    <div style="padding: 10px 12px; text-align: left;">
                        <div style="font-weight: 700; font-size: 13px;">{{ t.name }}</div>
                        <div style="font-size: 12px; color: #666; text-transform: uppercase;">{{ t.hex }}</div>
                        <div style="font-size: 11.5px; color: #888; margin-top: 4px; line-height: 1.4;">{{ t.note }}</div>
                    </div>
                </div>
            </div>`,
    }),
}
