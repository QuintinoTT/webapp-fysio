import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router.js'
import { createAppI18n } from './i18n.js'

import 'bootstrap-icons/font/bootstrap-icons.css'
import '@/assets/bootstrap.scss'
import '@/assets/stylesheet.css'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/latin-700.css'
import '@fontsource/montserrat/latin-900.css'
import '@fontsource/roboto/latin-400.css'

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app, isClient }) => {
    const i18n = createAppI18n()

    // Restore the visitor's language before hydration, so English visitors
    // don't see the Dutch page first and then a flash after mount.
    if (isClient) {
        try {
            const saved = localStorage.getItem('locale')
            if (saved === 'nl' || saved === 'en') i18n.global.locale.value = saved
        } catch { /* storage unavailable */ }
    }

    app.use(i18n)
})