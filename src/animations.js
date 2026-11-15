import { onMounted, onBeforeUnmount, unref } from 'vue'

const SELECTOR = '.anim-fly-left, .anim-fly-right'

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
