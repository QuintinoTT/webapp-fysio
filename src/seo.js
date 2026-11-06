import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import { buildSchema } from './schema.js'

import { getPost } from './index.js'

export const SITE_ORIGIN = 'https://www.performancefysiotwente.com'
const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`
const OG_LOCALES = { nl: 'nl_NL', en: 'en_GB' }

export function useRouteSeo() {
    const route = useRoute()
    const { t, te, tm, rt, locale } = useI18n()

    const raw = (key) => {
        const m = tm(key)
        return typeof m === 'string' ? m : rt(m)
    }

    const seo = computed(() => {
        const slug = route.params.slug
        let title, description, robots = 'index, follow'

        const postSlug = route.params.postSlug

        if (postSlug) {
            const post = getPost(postSlug)
            if (post) {
                title = post.metaTitle
                description = post.metaDescription
            } else {
                title = raw('seo.notFound.title')
                description = raw('seo.notFound.description')
                robots = 'noindex, follow'
            }
        } else if (slug) {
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
        const indexable = !robots.startsWith('noindex')

        return {
            title,
            description,
            robots,
            url,
            indexable,
            schema: indexable
                ? buildSchema({ t, tm, rt, route, locale: locale.value, origin: SITE_ORIGIN, url })
                : null
        }
    })

    useHead(() => {
        const s = seo.value
        return {
            title: s.title,
            htmlAttrs: { lang: locale.value },
            meta: [
                { name: 'description', content: s.description },
                { name: 'robots', content: s.robots },
                { property: 'og:title', content: s.title },
                { property: 'og:description', content: s.description },
                { property: 'og:url', content: s.url },
                { property: 'og:locale', content: OG_LOCALES[locale.value] ?? 'nl_NL' },
                { property: 'og:image', content: OG_IMAGE }
            ],
            link: s.indexable ? [{ rel: 'canonical', href: s.url }] : [],
            script: s.schema
                ? [{ id: 'ld-json', type: 'application/ld+json', innerHTML: JSON.stringify(s.schema) }]
                : []
        }
    })
}