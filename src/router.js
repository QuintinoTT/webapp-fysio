import Home from "@/pages/HomeComponents/Home.vue";
import OverMij from "@/pages/OverMijComponents/OverMij.vue";
import BehandelingDetail from "@/pages/BehandelingComponents/BehandelingDetail.vue";
import NotFound from "@/pages/GeneralComponents/NotFound.vue";
import site from "@/data/site.json";

const LOCALE = `/:locale(${site.locales.join('|')})`

export const routes = [
    { path: LOCALE, name: 'home', component: Home, meta: { footer: true } },
    { path: `${LOCALE}/behandelingen`, name: 'behandelingen', component: () => import('@/pages/BehandelingComponents/BehandelingenOverzicht.vue'), meta: { footer: true } },
    { path: `${LOCALE}/behandelingen/:slug`, name: 'behandeling', component: BehandelingDetail },
    { path: `${LOCALE}/klachten`, name: 'klachten', component: () => import('@/pages/KlachtenComponents/KlachtenOverzicht.vue'), meta: { footer: true } },
    { path: `${LOCALE}/klachten/:slug`, name: 'klacht', component: () => import('@/pages/KlachtenComponents/KlachtDetail.vue') },
    { path: `${LOCALE}/netwerken`, name: 'netwerken', component: () => import('@/pages/NetwerkenComponents/Netwerken.vue'), meta: { footer: true } },
    { path: `${LOCALE}/netwerken/:slug`, name: 'netwerk', component: () => import('@/pages/NetwerkenComponents/NetwerkDetail.vue') },
    { path: `${LOCALE}/informatie`, name: 'informatie', component: () => import('@/pages/InformatieComponents/Informatie.vue'), meta: { footer: true } },
    { path: `${LOCALE}/overmij`, name: 'overmij', component: OverMij, meta: { footer: true } },
    { path: `${LOCALE}/blog`, name: 'blog', component: () => import('@/pages/BlogComponents/BlogIndex.vue'), meta: { footer: true } },
    { path: `${LOCALE}/blog/:slug`, name: 'blogpost', component: () => import('@/pages/BlogComponents/BlogPost.vue') },
    { path: `${LOCALE}/vergoedingen`, name: 'vergoedingen', component: () => import('@/pages/VergoedingComponents/Vergoeding.vue'), meta: { footer: true } },
    { path: `${LOCALE}/contact`, name: 'contact', component: () => import('@/pages/ContactComponents/Contact.vue'), meta: { footer: true } },
    { path: `${LOCALE}/privacy`, name: 'privacy', component: () => import('@/pages/PrivacyComponents/Privacy.vue') },
    { path: `${LOCALE}/:pathMatch(.*)*`, name: 'notfound', component: NotFound },
    {
        path: '/:pathMatch(.*)*',
        redirect: ({ path, query, hash }) => ({ path: `/${site.locales[0]}${path === '/' ? '' : path}`, query, hash })
    }
]

export function scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.name === from.name && to.params.slug === from.params.slug && to.params.locale !== from.params.locale) return false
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
