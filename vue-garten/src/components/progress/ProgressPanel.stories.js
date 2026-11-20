import ProgressPanel from "./ProgressPanel.vue"

export default {
    title: "Fortschritt/ProgressPanel",
    component: ProgressPanel,
    tags: ["autodocs"],
    args: {
        total: 20,
    },
    argTypes: {
        openBadges: { action: "open-badges" },
    },
}

export const LeeresGarten = {
    args: {
        completed: 0,
        badgeCount: 0,
    },
}

export const ErsteSchritte = {
    args: {
        completed: 3,
        badgeCount: 2,
    },
}

export const FastFertig = {
    args: {
        completed: 18,
        badgeCount: 11,
    },
}

export const Komplett = {
    args: {
        completed: 20,
        badgeCount: 20,
    },
}
