import Home from "@/pages/HomeComponents/Home.vue";
import OverMij from "@/pages/OverMijComponents/OverMij.vue";
import BehandelingDetail from "@/pages/BehandelingComponents/BehandelingDetail.vue";
import NotFound from "@/pages/GeneralComponents/NotFound.vue";

export const routes = [
    { path: '/', name: 'home', component: Home, meta: { footer: true } },
    { path: '/behandelingen', name: 'behandelingen', component: () => import('@/pages/BehandelingComponents/BehandelingenOverzicht.vue'), meta: { footer: true } },
    { path: '/behandelingen/:slug', name: 'behandeling', component: BehandelingDetail },
    { path: '/klachten', name: 'klachten', component: () => import('@/pages/KlachtenComponents/KlachtenOverzicht.vue'), meta: { footer: true } },
    { path: '/klachten/:slug', name: 'klacht', component: () => import('@/pages/KlachtenComponents/KlachtDetail.vue') },
    { path: '/netwerken', name: 'netwerken', component: () => import('@/pages/NetwerkenComponents/Netwerken.vue'), meta: { footer: true } },
    { path: '/netwerken/:slug', name: 'netwerk', component: () => import('@/pages/NetwerkenComponents/NetwerkDetail.vue') },
    { path: '/informatie', name: 'informatie', component: () => import('@/pages/InformatieComponents/Informatie.vue'), meta: { footer: true } },
    { path: '/overmij', name: 'overmij', component: OverMij, meta: { footer: true } },
    { path: '/blog', name: 'blog', component: () => import('@/pages/BlogComponents/BlogIndex.vue'), meta: { footer: true } },
    { path: '/blog/:slug', name: 'blogpost', component: () => import('@/pages/BlogComponents/BlogPost.vue') },
    { path: '/vergoedingen', name: 'vergoedingen', component: () => import('@/pages/VergoedingComponents/Vergoeding.vue'), meta: { footer: true } },
    { path: '/contact', name: 'contact', component: () => import('@/pages/ContactComponents/Contact.vue'), meta: { footer: true } },
    { path: '/privacy', name: 'privacy', component: () => import('@/pages/PrivacyComponents/Privacy.vue') },
    { path: '/:pathMatch(.*)*', name: 'notfound', component: NotFound }
]

export function scrollBehavior(to, from, saved) {
    if (saved) return saved
    const reduce = typeof window !== 'undefined'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (to.hash) {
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
