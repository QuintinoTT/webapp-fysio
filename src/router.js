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
    { path: '/vergoeding-fysiotherapie-2027', component: () => import('@/pages/Vergoeding.vue'), meta: { seo: 'vergoeding' } },
    { path: '/:pathMatch(.*)*', component: NotFound }
]

export function scrollBehavior(to, from, saved) {
    if (saved) return saved
    const reduce = typeof window !== 'undefined'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (to.hash) {
        // the closing mobile menu stays in the header's layout during its exit transition, so measure after it ends
        const menu = typeof document !== 'undefined' && document.querySelector('.nav-menu')
        const closing = menu ? menu.getAnimations().map(a => a.finished.catch(() => {})) : []
        return Promise.all(closing).then(() => {
            const header = typeof document !== 'undefined' && document.querySelector('.site-header')
            const top = header ? header.offsetHeight + 16 : 80
            return { el: to.hash, top, behavior: reduce ? 'auto' : 'smooth' }
        })
    }
    return { top: 0 }
}
