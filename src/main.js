import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router.js'
import { createAppI18n } from './i18n.js'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@/assets/stylesheet.css'

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app }) => {
    app.use(createAppI18n())
})