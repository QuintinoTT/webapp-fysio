import { createI18n } from 'vue-i18n'
import treatmentList from '@/data/behandelingen.json'
import postList from '@/data/blog.json'
import klachtList from '@/data/klachten.json'
import site from '@/data/site.json'

const pages = import.meta.glob('./locales/*/*.json', { eager: true, import: 'default' })
const entries = import.meta.glob('./locales/*/*/*.json', { eager: true, import: 'default' })
const images = import.meta.glob('./assets/img/*/*.{webp,jpg,jpeg,png,avif}', { eager: true, import: 'default' })

const EXTENSIONS = ['webp', 'jpg', 'jpeg', 'png', 'avif']

export function createAppI18n() {
    const messages = {}

    for (const path in pages) {
        const [, locale, namespace] = path.match(/\.\/locales\/([^/]+)\/([^/]+)\.json$/)

        messages[locale] = messages[locale] || {}
        messages[locale][namespace] = pages[path]
    }

    return createI18n({
        legacy: false,
        locale: 'nl',
        fallbackLocale: 'nl',
        messages
    })
}

function checkRegistry(folder, list) {
    const prefix = `./locales/nl/${folder}/`
    const files = Object.keys(entries).filter((p) => p.startsWith(prefix)).map((p) => p.slice(prefix.length, -'.json'.length))
    const slugs = list.map((item) => item.slug)

    const missing = slugs.find((slug) => !files.includes(slug))
    if (missing) throw new Error(`src/data/${folder}.json lists "${missing}", but src/locales/nl/${folder}/${missing}.json does not exist`)

    const unlisted = files.find((file) => !slugs.includes(file))
    if (unlisted) throw new Error(`src/locales/nl/${folder}/${unlisted}.json is not listed in src/data/${folder}.json`)

    const double = slugs.find((slug, i) => slugs.indexOf(slug) !== i)
    if (double) throw new Error(`src/data/${folder}.json lists "${double}" twice`)
}

if (import.meta.env.DEV || import.meta.env.SSR) {
    checkRegistry('behandelingen', treatmentList)
    checkRegistry('blog', postList)
    checkRegistry('klachten', klachtList)

    klachtList.forEach((klacht) => {
        const treatment = klacht.treatments.find((slug) => !treatmentList.some((t) => t.slug === slug))
        if (treatment) throw new Error(`src/data/klachten.json: "${klacht.slug}" lists treatment "${treatment}", which is not in src/data/behandelingen.json`)
        const post = klacht.posts.find((slug) => !postList.some((p) => p.slug === slug))
        if (post) throw new Error(`src/data/klachten.json: "${klacht.slug}" lists post "${post}", which is not in src/data/blog.json`)
    })

    postList.forEach((post, i) => {
        if (post.treatmentSlug && !treatmentList.some((t) => t.slug === post.treatmentSlug)) {
            throw new Error(`src/data/blog.json: "${post.slug}" has treatmentSlug "${post.treatmentSlug}", which is not in src/data/behandelingen.json`)
        }
        if (i && post.datePublished > postList[i - 1].datePublished) {
            throw new Error(`src/data/blog.json: "${post.slug}" is newer than the post above it; move it up so the newest post comes first`)
        }
    })
}

const text = (locale, folder, slug) => entries[`./locales/${locale}/${folder}/${slug}.json`]

function withFallback(nl, translated) {
    if (translated === undefined) return nl
    if (!nl || typeof nl !== 'object' || Array.isArray(nl)) return translated
    return Object.fromEntries(Object.keys(nl).map((key) => [key, withFallback(nl[key], translated[key])]))
}

function image(folder, name) {
    if (!name) return null
    if (/\.[a-z0-9]+$/i.test(name)) return images[`./assets/img/${folder}/${name}`] ?? null
    for (const ext of EXTENSIONS) {
        const src = images[`./assets/img/${folder}/${name}.${ext}`]
        if (src) return src
    }
    return null
}

export const getTreatments = (locale) => treatmentList.map(({ slug, icon }) => ({
    slug,
    icon,
    imageSrc: image('behandelingen', slug),
    ...withFallback(text('nl', 'behandelingen', slug), text(locale, 'behandelingen', slug))
}))

export const getTreatment = (slug, locale) => getTreatments(locale).find((t) => t.slug === slug) ?? null

export const getKlachten = (locale) => klachtList.map(({ slug, icon, treatments, posts }) => ({
    slug,
    icon,
    treatments,
    posts,
    imageSrc: image('klachten', slug),
    ...withFallback(text('nl', 'klachten', slug), text(locale, 'klachten', slug))
}))

export const getKlacht = (slug, locale) => getKlachten(locale).find((k) => k.slug === slug) ?? null

export const posts = postList.map((item) => {
    const post = text('nl', 'blog', item.slug)
    return {
        ...item,
        ...post,
        image: image('blog', post.image ?? item.slug),
        imageAlt: post.imageAlt ?? post.title,
        sections: post.sections.map((s) => ({
            ...s,
            image: image('blog', s.image),
            imageAlt: s.imageAlt ?? s.heading
        }))
    }
})

export const getPost = (slug) => posts.find((p) => p.slug === slug) ?? null

export function formatOpeningHours(t) {
    const groups = []
    for (const { day, opens, closes } of site.openingHours) {
        const last = groups.at(-1)
        if (last && last.opens === opens && last.closes === closes) last.to = day
        else groups.push({ from: day, to: day, opens, closes })
    }
    const day = (d) => t(`common.openingstijden.inline.${d}`)
    return groups.map(({ from, to, opens, closes }) => from === to
        ? t('common.openingstijden.single', { day: day(from), opens, closes })
        : t('common.openingstijden.range', { from: day(from), to: day(to), opens, closes })
    ).join(', ')
}
