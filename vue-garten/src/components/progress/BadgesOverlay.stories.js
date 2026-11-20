import { createPinia, setActivePinia } from "pinia"
import { useProgressStore } from "@/stores/progress"
import BadgesOverlay from "./BadgesOverlay.vue"

setActivePinia(createPinia())

export default {
    title: "Hilfskomponenten/BadgesOverlay",
    component: BadgesOverlay,
    tags: ["autodocs"],
}

export const OhneAbzeichen = {
    render: () => {
        const progress = useProgressStore()
        progress.reset()
        return {
            components: { BadgesOverlay },
            template: "<BadgesOverlay @close='() => {}' />",
        }
    },
}

export const MitAbzeichen = {
    render: () => {
        const progress = useProgressStore()
        progress.reset()
        progress.completeTopic(1)
        progress.completeTopic(2)
        progress.completeTopic(4)
        return {
            components: { BadgesOverlay },
            template: "<BadgesOverlay @close='() => {}' />",
        }
    },
}
