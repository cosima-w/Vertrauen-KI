/** @type { import('@storybook/vue3-vite').Preview } */

// Design-Tokens + Fonts global in die Werkstatt laden, damit alle
// Stories so aussehen wie in der App (--pp-* Farben, --pp-*-Fonts).
// main.css zielt auch auf body/#app (App-Layout-Grid) — für die
// Storybook-Preview neutralisieren, damit Storys frei liegen.
import "../src/assets/main.css"

const neutralize = document.createElement("style")
neutralize.textContent = `
    body { display: block !important; place-items: initial !important; }
    #app {
        display: block !important;
        max-width: none;
        margin: 0;
        padding: 0;
        grid-template-columns: none !important;
    }
`
document.head.appendChild(neutralize)

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
}

export default preview
