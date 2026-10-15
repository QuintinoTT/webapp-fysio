import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// Treatment slugs come from the same file the site uses, so a new treatment is prerendered automatically
const slugs = JSON.parse(
    readFileSync(new URL('./src/locales/nl/treatments.json', import.meta.url), 'utf8')
).behandelingen.map((b) => b.slug)

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        vueDevTools(),
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        },
    },
    // Prerendering (vite-ssg)
    ssgOptions: {
        dirStyle: 'flat',
        includedRoutes(paths) {
            return [
                ...paths.filter((p) => !p.includes(':') && !p.includes('*')),
                ...slugs.map((s) => `/behandelingen/${s}`),
                '/404'
            ]
        }
    }
})