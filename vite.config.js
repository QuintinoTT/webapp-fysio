import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const slugs = JSON.parse(
    readFileSync(new URL('./src/locales/nl/treatments.json', import.meta.url), 'utf8')
).behandelingen.map((b) => b.slug)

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
    ssgOptions: {
        dirStyle: 'flat',
        formatting: 'prettify',
        beastiesOptions: { preload: 'swap' },
        includedRoutes(paths) {
            return [
                ...paths.filter((p) => !p.includes(':') && !p.includes('*')),
                ...slugs.map((s) => `/behandelingen/${s}`),
                '/404'
            ]
        }
    }
})