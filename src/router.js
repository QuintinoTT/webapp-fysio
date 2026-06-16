import Contact from "@/pages/Contact.vue"
import Privacy from "@/pages/Privacy.vue"
import Home from "@/pages/Home.vue";
import OverMij from "@/components/OverMij.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    { path: '/', component: Home },
    { path: '/contact', component: Contact },
    { path: '/overmij', component: OverMij },
    { path: '/privacy', component: Privacy }
]

export default createRouter({
    history: createWebHistory(),
    routes,

    scrollBehavior(to, from) {
        if (to.path !== from.path) {
            return { top: 0, behavior: 'instant' }
        }

        if (to.hash) {
            return { el: to.hash, behavior: 'smooth', top: 80 }
        }

        return { top: 0, behavior: 'instant' }
    }
})
