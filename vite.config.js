import { fileURLToPath, URL } from 'node:url'
import { readFileSync, writeFileSync } from 'node:fs'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import purgeCSSModule from '@fullhuman/postcss-purgecss'

const purgeCSSPlugin = purgeCSSModule.purgeCSSPlugin ?? purgeCSSModule

const file = (path) => new URL(path, import.meta.url)
const read = (path) => readFileSync(file(path), 'utf8')
const json = (path) => JSON.parse(read(path))

const site = json('./src/data/site.json')
let pages

function collectPages(routes) {
    const path = (name, slug) => routes.find((r) => r.name === name).path.replace(':slug', slug)
    const posts = json('./src/data/blog.json')
    const treatments = json('./src/data/behandelingen.json')
    const klachten = json('./src/data/klachten.json')

    const found = {
        static: routes.filter((r) => !/[:*]/.test(r.path)).map((r) => {
            const { meta } = json(`./src/locales/nl/${r.name}.json`)
            if (!meta?.title || !meta.description || !meta.nav) {
                throw new Error(`src/locales/nl/${r.name}.json needs meta.title, meta.description and meta.nav`)
            }
            return { path: r.path, title: meta.nav, description: meta.description }
        }),
        treatments: treatments.map(({ slug }) => {
            const { card } = json(`./src/locales/nl/behandelingen/${slug}.json`)
            return { path: path('behandeling', slug), ...card }
        }),
        klachten: klachten.map(({ slug }) => {
            const { card } = json(`./src/locales/nl/klachten/${slug}.json`)
            return { path: path('klacht', slug), ...card }
        }),
        networks: site.networks.map(({ id }) => {
            const { meta } = json('./src/locales/nl/netwerken.json').networks[id] ?? {}
            if (!meta?.title || !meta.description) {
                throw new Error(`src/locales/nl/netwerken.json needs networks.${id}.meta.title and meta.description`)
            }
            return { path: path('netwerk', id), title: meta.nav, description: meta.description }
        }),
        posts: posts.map(({ slug }) => {
            const post = json(`./src/locales/nl/blog/${slug}.json`)
            return { path: path('blogpost', slug), title: post.title, description: post.meta.description }
        })
    }

    const paths = Object.values(found).flat().map((p) => p.path)
    const texts = [
        'nl/netwerken',
        'en/netwerken',
        ...posts.map(({ slug }) => `nl/blog/${slug}`),
        ...treatments.flatMap(({ slug }) => ['nl', 'en'].map((lang) => `${lang}/behandelingen/${slug}`)),
        ...klachten.flatMap(({ slug }) => ['nl', 'en'].map((lang) => `${lang}/klachten/${slug}`))
    ]
    for (const text of texts) {
        for (const [, target] of read(`./src/locales/${text}.json`).matchAll(/\]\((\/[^)#]*)/g)) {
            if (!paths.includes(target)) {
                throw new Error(`src/locales/${text}.json links to ${target}, which is not a page`)
            }
        }
    }
    return found
}

function writeSeoFiles() {
    const url = (p) => `${site.origin}${p.path}`
    const link = (p) => `- [${p.title}](${url(p)}): ${p.description}`
    const days = json('./src/locales/nl/common.json').openingstijden.days
    const { street, postalCode, city } = site.address

    writeFileSync(file('./dist/sitemap.xml'), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...Object.values(pages).flat().map((p) => `    <url><loc>${url(p)}</loc></url>`),
        '</urlset>',
        ''
    ].join('\n'))

    writeFileSync(file('./dist/llms.txt'), [
        read('./src/data/llms.md').trim(),
        '',
        '## Contact',
        '',
        `- Adres: ${street}, ${postalCode} ${city}`,
        `- Telefoon: ${site.phone}`,
        `- E-mail: ${site.email}`,
        `- Openingstijden: ${site.openingHours.map((h) => `${days[h.day]} ${h.opens} - ${h.closes}`).join(', ')}`,
        `- KvK: ${site.kvk}`,
        '',
        '## Behandelingen',
        '',
        ...pages.treatments.map(link),
        '',
        '## Klachten',
        '',
        ...pages.klachten.map(link),
        '',
        '## Netwerken',
        '',
        ...pages.networks.map(link),
        '',
        '## Blog',
        '',
        ...pages.posts.map(link),
        '',
        '## Praktijkinformatie',
        '',
        ...pages.static.map(link),
        ''
    ].join('\n'))
}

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
        includedRoutes(paths, routes) {
            pages = collectPages(routes)
            return [...Object.values(pages).flat().map((p) => p.path), '/404']
        },
        onFinished: writeSeoFiles
    }
}))
