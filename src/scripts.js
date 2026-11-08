import { onMounted, onBeforeUnmount, unref } from 'vue'

const SELECTOR = '.anim-fly-left, .anim-fly-right'

/**
 * Fly-in animation for `.anim-fly-left` / `.anim-fly-right` elements.
 *
 * Call it once per page, optionally scoped to a root element (ref or element).
 * Elements that are already in view on mount stay visible without animating, so the
 * pre-rendered content is never hidden. Only elements below the fold are hidden and
 * revealed when they scroll into view.
 */
export function useFlyInAnimation(root = null) {
    let observer = null

    onMounted(() => {
        const scope = unref(root) ?? document
        const elements = scope.querySelectorAll(SELECTOR)

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduce || !('IntersectionObserver' in window)) return

        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return
                    const el = entry.target
                    // Re-enable the transition before revealing.
                    requestAnimationFrame(() => el.classList.remove('anim-pending'))
                    observer.unobserve(el)
                })
            },
            { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
        )

        const fold = window.innerHeight
        elements.forEach((el) => {
            if (el.getBoundingClientRect().top < fold) return
            el.classList.add('anim-pending')
            observer.observe(el)
        })
    })

    onBeforeUnmount(() => {
        observer?.disconnect()
        observer = null
    })
}
