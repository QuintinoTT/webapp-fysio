import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import purgeCSSModule from '@fullhuman/postcss-purgecss'

const purgeCSSPlugin = purgeCSSModule.purgeCSSPlugin ?? purgeCSSModule

const slugs = JSON.parse(
    readFileSync(new URL('./src/locales/nl/treatments.json', import.meta.url), 'utf8')
).behandelingen.map((b) => b.slug)

const postSlugs = JSON.parse(
    readFileSync(new URL('./src/locales/nl/posts.json', import.meta.url), 'utf8')
).map((p) => p.slug)

export default defineConfig(({ command }) => ({
    plugins: [
        vue(),
        vueDevTools(),
    ],
    define: {
        __VUE_I18N_LEGACY_API__: false,
        __VUE_I18N_FULL_INSTALL__: false,
        __INTLIFY_PROD_DEVTOOLS__: false,
    },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        },
    },
    css: {
        postcss: {
            plugins: command === 'build'
                ? [purgeCSSPlugin({
                    content: ['./index.html', './src/**/*.{vue,js,json}'],
                    safelist: {
                        standard: ['is-visible', 'active', 'show', 'open'],
                        greedy: [/data-v-/]
                    }
                })]
                : []
        }
    },
    ssgOptions: {
        dirStyle: 'flat',
        formatting: 'prettify',
        beastiesOptions: { preload: 'swap' },
        includedRoutes(paths) {
            return [
                ...paths.filter((p) => !p.includes(':') && !p.includes('*')),
                ...slugs.map((s) => `/behandelingen/${s}`),
                ...postSlugs.map((s) => `/blog/${s}`),
                '/404'
            ]
        }
    }
}))