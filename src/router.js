import Contact from "@/pages/Contact.vue"
import Tarieven from "@/pages/Tarieven.vue";
import Home from "@/components/Home.vue";

const routes = [
    { path: '/', component: Home },
    { path: '/contact', component: Contact },
    { path: '/tarieven', component: Tarieven }
]

export default {
    routes
}