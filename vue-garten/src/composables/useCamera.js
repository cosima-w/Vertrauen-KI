import { reactive, ref, onBeforeUnmount } from "vue"

export function useCamera(containerRef, getBounds) {
    const camera = reactive({
        scale: 1,
        x: 0,
        y: 0,
    })
    const isDragging = ref(false)

    let target = {
        scale: 1,
        x: 0,
        y: 0,
    }
    let animationFrame = null
    let drag = null

    function animate() {
        camera.scale += (target.scale - camera.scale) * 0.13
        camera.x += (target.x - camera.x) * 0.13
        camera.y += (target.y - camera.y) * 0.13

        if (
            Math.abs(target.scale - camera.scale) > 0.001 ||
            Math.abs(target.x - camera.x) > 0.1 ||
            Math.abs(target.y - camera.y) > 0.1
        ) {
            animationFrame = requestAnimationFrame(animate)
        } else {
            camera.scale = target.scale
            camera.x = target.x
            camera.y = target.y
            animationFrame = null
        }
    }

    function startAnimation() {
        if (!animationFrame) {
            animationFrame = requestAnimationFrame(animate)
        }
    }

    function fit() {
        const element = containerRef.value
        if (!element) return
        const bounds = getBounds()
        if (!bounds) return

        const padding = 60
        const contentWidth = bounds.maxX - bounds.minX
        const contentHeight = bounds.maxY - bounds.minY
        const rect = element.getBoundingClientRect()
        const availableWidth = rect.width - padding * 2
        const availableHeight = rect.height - padding * 2

        let scale = Math.min(availableWidth / contentWidth, availableHeight / contentHeight)
        scale *= 0.92
        scale = Math.min(scale, 1)

        const centerX = bounds.minX + contentWidth / 2
        const centerY = bounds.minY + contentHeight / 2

        target.scale = scale
        target.x = rect.width / 2 - centerX * scale
        target.y = rect.height / 2 - centerY * scale

        camera.scale = target.scale
        camera.x = target.x
        camera.y = target.y
    }

    function onWheel(event) {
        const element = containerRef.value
        if (!element) return
        const rect = element.getBoundingClientRect()
        const mouseX = event.clientX - rect.left
        const mouseY = event.clientY - rect.top

        const oldScale = target.scale
        const delta = Math.max(-100, Math.min(100, event.deltaY))
        const zoomFactor = Math.exp(-delta * 0.001)
        const newScale = Math.max(0.03, Math.min(5, oldScale * zoomFactor))

        const worldX = (mouseX - target.x) / oldScale
        const worldY = (mouseY - target.y) / oldScale

        target.x = mouseX - worldX * newScale
        target.y = mouseY - worldY * newScale
        target.scale = newScale

        startAnimation()
    }

    function onPointerDown(event) {
        const element = containerRef.value
        if (!element) return
        if (event.target.closest(".topic-node")) return

        isDragging.value = true
        drag = {
            startX: event.clientX,
            startY: event.clientY,
            cameraX: target.x,
            cameraY: target.y,
        }
        element.setPointerCapture(event.pointerId)
    }

    function onPointerMove(event) {
        if (!drag) return
        target.x = drag.cameraX + (event.clientX - drag.startX)
        target.y = drag.cameraY + (event.clientY - drag.startY)
        camera.x = target.x
        camera.y = target.y
    }

    function onPointerUp(event) {
        const element = containerRef.value
        if (!element) return
        isDragging.value = false
        drag = null
        if (element.hasPointerCapture(event.pointerId)) {
            element.releasePointerCapture(event.pointerId)
        }
    }

    function onPointerCancel() {
        isDragging.value = false
        drag = null
    }

    onBeforeUnmount(() => {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame)
            animationFrame = null
        }
    })

    return {
        camera,
        isDragging,
        fit,
        onWheel,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel,
    }
}
