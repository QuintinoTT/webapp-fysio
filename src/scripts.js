import { onMounted } from 'vue'

export function useFlyInAnimation() {
    onMounted(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible')
                        observer.unobserve(entry.target)
                    }
                })
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -100px 0px'
            }
        )

        document.querySelectorAll('.anim-fly-left, .anim-stagger-item, .anim-fly-right').forEach((el) => {
            observer.observe(el)
        }, 500)
    })
}