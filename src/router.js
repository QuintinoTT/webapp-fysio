import Contact from "@/pages/Contact.vue"
import Tarieven from "@/pages/Tarieven.vue";
import Home from "@/pages/Home.vue";
import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
    { path: '/home', component: Home },
    { path: '/contact', component: Contact },
    { path: '/tarieven', component: Tarieven }
]

export default createRouter({
    history: createWebHashHistory(),
    routes
})
