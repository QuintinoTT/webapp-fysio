import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import { buildSchema } from './schema.js'

import { getPost } from './index.js'

export const SITE_ORIGIN = 'https://www.performancefysiotwente.com'
const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`
const SITE_NAME = 'Performance Fysiotherapie Twente'
const OG_IMAGE_ALT = {
    nl: 'Performance Fysiotherapie Twente, fysiotherapiepraktijk in Enschede',
    en: 'Performance Fysiotherapie Twente, physiotherapy practice in Enschede'
}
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
        let title, description, image = OG_IMAGE, postImageAlt = null, robots = 'index, follow', ogType = 'website', published = null

        const postSlug = route.params.postSlug

        if (postSlug) {
            const post = getPost(postSlug)
            if (post) {
                title = post.metaTitle
                description = post.metaDescription
                ogType = 'article'
                published = post.datePublished ?? null
                if (post.image) {
                    image = new URL(post.image, SITE_ORIGIN).href
                    postImageAlt = post.imageAlt
                }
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
            image,
            postImageAlt,
            robots,
            ogType,
            published,
            url,
            indexable,
            schema: indexable
                ? buildSchema({ t, tm, rt, route, locale: locale.value, origin: SITE_ORIGIN, url })
                : null
        }
    })

    useHead(() => {
        const s = seo.value
        const imageAlt = s.postImageAlt ?? OG_IMAGE_ALT[locale.value] ?? OG_IMAGE_ALT.nl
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
                { property: 'og:type', content: s.ogType },
                { property: 'og:site_name', content: SITE_NAME },
                { property: 'og:image', content: s.image },
                // dimensions of public/og-image.jpg; post images vary, so omit them there
                ...(s.image === OG_IMAGE ? [{ property: 'og:image:width', content: '2560' }, { property: 'og:image:height', content: '1703' }] : []),
                { property: 'og:image:alt', content: imageAlt },
                { name: 'twitter:card', content: 'summary_large_image' },
                { name: 'twitter:title', content: s.title },
                { name: 'twitter:description', content: s.description },
                { name: 'twitter:image', content: s.image },
                { name: 'twitter:image:alt', content: imageAlt },
                ...(s.published ? [{ property: 'article:published_time', content: s.published }] : [])
            ],
            link: s.indexable ? [{ rel: 'canonical', href: s.url }] : [],
            script: s.schema
                ? [{ id: 'ld-json', type: 'application/ld+json', innerHTML: JSON.stringify(s.schema) }]
                : []
        }
    })
}