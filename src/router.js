import Home from "@/pages/Home.vue";
import OverMij from "@/pages/OverMij.vue";
import BehandelingDetail from "@/pages/BehandelingDetail.vue";
import NotFound from "@/pages/NotFound.vue";

export const routes = [
    { path: '/', component: Home, meta: { seo: 'home' } },
    { path: '/contact', component: () => import('@/pages/Contact.vue'), meta: { seo: 'contact' } },
    { path: '/overmij', component: OverMij, meta: { seo: 'overmij' } },
    { path: '/informatie', component: () => import( '@/pages/Informatie.vue'), meta: { seo: 'informatie' } },
    { path: '/privacy', component: () => import('@/pages/Privacy.vue'), meta: { seo: 'privacy' } },
    { path: '/behandelingen/:slug', component: BehandelingDetail },
    { path: '/blog', component: () => import('@/pages/BlogIndex.vue'), meta: { seo: 'blog' } },
    { path: '/blog/:postSlug', component: () => import('@/pages/BlogPost.vue') },
    { path: '/:pathMatch(.*)*', component: NotFound }
]



function smoothScrollTo(element, offset = 80, duration = 800) {
    const targetY = element.getBoundingClientRect().top + window.scrollY - offset
    const startY = window.scrollY
    const distance = targetY - startY
    let startTime = null

    function step(timestamp) {
        if (!startTime) startTime = timestamp
        const elapsed = timestamp - startTime
        const progress = Math.min(elapsed / duration, 1)

        const ease = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2

        window.scrollTo(0, startY + distance * ease)

        if (progress < 1) requestAnimationFrame(step)
    }

    requestAnimationFrame(step)
}

export function scrollBehavior(to, from) {
    if (to.path !== from.path) {
        window.scrollTo({ top: 0, behavior: 'smooth' })

        if (to.hash) {
            return new Promise(resolve => {
                setTimeout(() => {
                    const el = document.querySelector(to.hash)
                    if (el) smoothScrollTo(el, 80, 800)
                    resolve(false)
                }, 100)
            })
        }

        return { top: 0, behavior: 'smooth' }
    }

    if (to.hash) {
        const el = document.querySelector(to.hash)
        if (el) smoothScrollTo(el, 80, 800)
        return false
    }

    return { top: 0, behavior: 'smooth' }
}