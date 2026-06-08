import Contact from "@/pages/Contact.vue"
import Home from "@/pages/Home.vue";
import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
    { path: '/home', component: Home },
    { path: '/contact', component: Contact }
]

export default createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior(to) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: "smooth",
            }
        }
        return { top: 0 }
    }
})
