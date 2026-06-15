import Contact from "@/pages/Contact.vue"
import Home from "@/pages/Home.vue";
import OverMij from "@/components/OverMij.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    { path: '/', component: Home },
    { path: '/contact', component: Contact },
    { path: '/overmij', component: OverMij}
]

export default createRouter({
    history: createWebHistory(),
    routes,

    scrollBehavior(to, from) {
        if (to.path === from.path) {
            return {
                el: to.hash,
                behavior: "smooth",
            }
        }
        return { top: 0, behavior: "instant" }
    }
})
