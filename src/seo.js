import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { buildSchema } from './schema.js'

export const SITE_ORIGIN = 'https://www.performancefysiotwente.com'
const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`
const OG_LOCALES = { nl: 'nl_NL', en: 'en_GB' }

function upsertMeta(attr, key, content) {
    let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
    if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attr, key)
        document.head.appendChild(tag)
    }
    tag.setAttribute('content', content)
}

function upsertJsonLd(data) {
    let tag = document.head.querySelector('script#ld-json')
    if (!data) {
        tag?.remove()
        return
    }
    if (!tag) {
        tag = document.createElement('script')
        tag.id = 'ld-json'
        tag.type = 'application/ld+json'
        document.head.appendChild(tag)
    }
    tag.textContent = JSON.stringify(data)
}

function upsertCanonical(href) {
    let tag = document.head.querySelector('link[rel="canonical"]')
    if (!href) {
        tag?.remove()
        return
    }
    if (!tag) {
        tag = document.createElement('link')
        tag.setAttribute('rel', 'canonical')
        document.head.appendChild(tag)
    }
    tag.setAttribute('href', href)
}

/**
 * Call once in App.vue. Keeps <title>, description, canonical, robots,
 * Open Graph tags and <html lang> in sync with the current route and locale.
 *
 * Treatment pages read `${slug}.meta.*`; all other routes read `seo.<route.meta.seo>.*`.
 */
export function useRouteSeo() {
    const route = useRoute()
    const { t, te, tm, rt, locale } = useI18n()

    // vue-i18n treats "|" as a plural separator, so t() would cut a title like
    // "Page | Brand" after the first part. Read the raw message instead.
    const raw = (key) => {
        const m = tm(key)
        return typeof m === 'string' ? m : rt(m)
    }

    watchEffect(() => {
        const slug = route.params.slug
        let title, description, robots = 'index, follow'

        if (slug) {
            if (te(`${slug}.meta.title`)) {
                title = raw(`${slug}.meta.title`)
                description = raw(`${slug}.meta.description`)
            } else {
                title = raw('seo.notFound.title')
                description = raw('seo.notFound.description')
                robots = 'noindex, follow'
            }
        } else {
            const key = route.meta.seo
            if (key && te(`seo.${key}.title`)) {
                title = raw(`seo.${key}.title`)
                description = raw(`seo.${key}.description`)
            } else {
                title = raw('seo.notFound.title')
                description = raw('seo.notFound.description')
                robots = 'noindex, follow'
            }
        }

        const path = route.path === '/' ? '/' : route.path.replace(/\/+$/, '')
        const url = `${SITE_ORIGIN}${path}`

        document.title = title
        document.documentElement.lang = locale.value

        upsertMeta('name', 'description', description)
        upsertMeta('name', 'robots', robots)
        const indexable = !robots.startsWith('noindex')
        upsertCanonical(indexable ? url : null)
        upsertJsonLd(
            indexable
                ? buildSchema({ t, tm, rt, route, locale: locale.value, origin: SITE_ORIGIN, url })
                : null
        )

        upsertMeta('property', 'og:title', title)
        upsertMeta('property', 'og:description', description)
        upsertMeta('property', 'og:url', url)
        upsertMeta('property', 'og:locale', OG_LOCALES[locale.value] ?? 'nl_NL')
        upsertMeta('property', 'og:image', OG_IMAGE)
    })
}