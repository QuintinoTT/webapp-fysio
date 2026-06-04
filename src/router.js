import { createRouter, createWebHashHistory } from 'vue-router'

import Design2 from "./pages/design-2.vue"
import Design3 from "./pages/design-3.vue"
import Design5 from "./pages/design-5.vue"

const routes = [
    { path: '/2', component: Design2 },
    { path: '/3', component: Design3 },
    { path: '/5', component: Design5 }
]

export default createRouter({
    history: createWebHashHistory(),
    routes
})