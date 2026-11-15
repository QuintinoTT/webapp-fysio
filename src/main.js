import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router.js'
import { createAppI18n } from './content.js'

import 'bootstrap-icons/font/bootstrap-icons.css'
import '@/assets/bootstrap.scss'
import '@/assets/stylesheet.css'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/latin-700.css'
import '@fontsource/montserrat/latin-900.css'
import '@fontsource/roboto/latin-400.css'

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app }) => {
    app.config.throwUnhandledErrorInProduction = import.meta.env.SSR
    app.use(createAppI18n())
})