import Contact from "@/pages/Contact.vue"
import Tarieven from "@/pages/Tarieven.vue";
import Hero from "@/components/Hero.vue";

const routes = [
    { path: '/', component: Hero },
    { path: '/contact', component: Contact },
    { path: '/tarieven', component: Tarieven }
]

export default {
    routes
}