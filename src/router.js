import Contact from "@/pages/Contact.vue"
import Privacy from "@/pages/Privacy.vue"
import Home from "@/pages/Home.vue";
import Informatie from "@/pages/Informatie.vue";
import OverMij from "@/pages/OverMij.vue";
import BehandelingDetail from "@/pages/BehandelingDetail.vue";
import NotFound from "@/pages/NotFound.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    { path: '/', component: Home, meta: { seo: 'home' } },
    { path: '/contact', component: Contact, meta: { seo: 'contact' } },
    { path: '/overmij', component: OverMij, meta: { seo: 'overmij' } },
    { path: '/informatie', component: Informatie, meta: { seo: 'informatie' } },
    { path: '/privacy', component: Privacy, meta: { seo: 'privacy' } },
    { path: '/behandelingen/:slug', component: BehandelingDetail },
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

const router = createRouter({
    history: createWebHistory(),
    routes,

    scrollBehavior(to, from) {
        if (to.path !== from.path) {
            window.scrollTo({ top: 0, behavior: 'instant' })

            if (to.hash) {
                return new Promise(resolve => {
                    setTimeout(() => {
                        const el = document.querySelector(to.hash)
                        if (el) smoothScrollTo(el, 80, 800)
                        resolve(false)
                    }, 100)
                })
            }

            return { top: 0, behavior: 'instant' }
        }

        if (to.hash) {
            const el = document.querySelector(to.hash)
            if (el) smoothScrollTo(el, 80, 800)
            return false
        }

        return { top: 0, behavior: 'instant' }
    }
})

export default router