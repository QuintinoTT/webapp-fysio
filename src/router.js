import { createRouter, createWebHashHistory } from 'vue-router'

import Home from './pages/Home.vue'
import Behandelingen from './pages/Behandelingen.vue'
import Contact from './pages/Contact.vue'
import OverOns from './pages/OverOns.vue'

const routes = [
    { path: '/', component: Home},
    { path: '/contact', component: Contact },
    { path: '/overOns', component: OverOns },
    { path: '/Behandelingen', component: Behandelingen }
]

export default createRouter({
    history: createWebHashHistory(),
    routes
})
