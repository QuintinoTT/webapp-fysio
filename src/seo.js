import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import site from '@/data/site.json'
import { formatOpeningHours, getKlacht, getPost, getTreatment } from '@/content.js'
import portrait from '@/assets/img/fysio_3.webp'

const OG_IMAGE = `${site.origin}/og-image.jpg`
const OG_LOCALES = { nl: 'nl_NL', en: 'en_GB' }

export function useRouteSeo() {
    const route = useRoute()
    const router = useRouter()
    const { t, te, tm, rt, locale } = useI18n()

    const raw = (key) => {
        const m = tm(key)
        return typeof m === 'string' ? m : rt(m)
    }
    const pageMeta = (key) => ({ title: raw(`${key}.title`), description: raw(`${key}.description`) })
    const href = (name, params) => `${site.origin}${router.resolve({ name, params }).path}`

    const seo = computed(() => {
        const post = route.name === 'blogpost' ? getPost(route.params.slug) : null
        const treatment = route.name === 'behandeling' ? getTreatment(route.params.slug, locale.value) : null
        const page = te(`${route.name}.meta.title`) ? pageMeta(`${route.name}.meta`) : null
        const klacht = route.name === 'klacht' ? getKlacht(route.params.slug, locale.value) : null
        const network = route.name === 'netwerk' ? site.networks.find((n) => n.id === route.params.slug) : null
        const networkPage = network ? pageMeta(`netwerken.networks.${network.id}.meta`) : null
        const meta = post?.meta ?? treatment?.meta ?? klacht?.meta ?? networkPage ?? page
        const indexable = Boolean(meta)

        const inLocale = (locale) => href(route.name, { ...route.params, locale })
        const url = inLocale(post ? site.locales[0] : locale.value)

        return {
            ...(meta ?? pageMeta('common.notFound.meta')),
            image: post?.image ? new URL(post.image, site.origin).href : OG_IMAGE,
            imageAlt: post?.image ? post.imageAlt : t('common.ogImageAlt'),
            robots: indexable ? 'index, follow' : 'noindex, follow',
            ogType: post ? 'article' : 'website',
            published: post?.datePublished ?? null,
            url,
            alternates: indexable && !post
                ? [...site.locales.map((l) => ({ hreflang: l, href: inLocale(l) })), { hreflang: 'x-default', href: inLocale(site.locales[0]) }]
                : [],
            indexable,
            schema: indexable ? buildSchema({ t, tm, rt, href, route, locale: locale.value, url, post, treatment, klacht, network }) : null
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
                ...(s.alternates.length ? site.locales.filter((l) => l !== locale.value).map((l) => ({ property: 'og:locale:alternate', content: OG_LOCALES[l] })) : []),
                { property: 'og:type', content: s.ogType },
                { property: 'og:site_name', content: site.name },
                { property: 'og:image', content: s.image },
                // dimensions of public/og-image.jpg; post images vary, so omit them there
                ...(s.image === OG_IMAGE ? [{ property: 'og:image:width', content: '2560' }, { property: 'og:image:height', content: '1703' }] : []),
                { property: 'og:image:alt', content: s.imageAlt },
                { name: 'twitter:card', content: 'summary_large_image' },
                { name: 'twitter:title', content: s.title },
                { name: 'twitter:description', content: s.description },
                { name: 'twitter:image', content: s.image },
                { name: 'twitter:image:alt', content: s.imageAlt },
                ...(s.published ? [{ property: 'article:published_time', content: s.published }] : [])
            ],
            link: [
                ...(s.indexable ? [{ rel: 'canonical', href: s.url }] : []),
                ...s.alternates.map((a) => ({ rel: 'alternate', ...a }))
            ],
            script: s.schema
                ? [{ id: 'ld-json', type: 'application/ld+json', innerHTML: JSON.stringify(s.schema) }]
                : []
        }
    })
}

function buildSchema({ t, tm, rt, href, route, locale, url, post, treatment, klacht, network }) {
    const str = (v) => (typeof v === 'string' ? v : rt(v))
    const crumbs = (...items) => ({
        '@type': 'BreadcrumbList',
        itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
    })

    const practiceId = `${site.origin}/#practice`
    const personId = `${site.origin}/#person`
    const home = ['Home', href('home')]

    const byHours = new Map()
    for (const { day, opens, closes } of site.openingHours) {
        const key = `${opens}-${closes}`
        if (!byHours.has(key)) byHours.set(key, { opens, closes, days: [] })
        byHours.get(key).days.push(day)
    }

    const practice = {
        '@type': 'Physiotherapy',
        '@id': practiceId,
        name: site.name,
        alternateName: site.shortName,
        url: `${site.origin}/`,
        description: t('home.meta.description'),
        logo: `${site.origin}/favicon.png`,
        image: OG_IMAGE,
        telephone: site.phoneIntl,
        email: site.email,
        address: {
            '@type': 'PostalAddress',
            streetAddress: site.address.street,
            postalCode: site.address.postalCode,
            addressLocality: site.address.city,
            addressRegion: site.address.region,
            addressCountry: site.address.country
        },
        areaServed: { '@type': 'City', name: site.address.city },
        openingHoursSpecification: [...byHours.values()].map(({ opens, closes, days }) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: days,
            opens,
            closes
        })),
        identifier: {
            '@type': 'PropertyValue',
            propertyID: 'KvK',
            value: site.kvk
        },
        founder: { '@id': personId },
        sameAs: [site.instagram, site.facebook]
    }

    const person = {
        '@type': 'Person',
        '@id': personId,
        name: site.owner,
        honorificSuffix: 'MSc',
        jobTitle: t('common.author.role'),
        url: href('overmij'),
        image: new URL(portrait, site.origin).href,
        worksFor: { '@id': practiceId },
        identifier: {
            '@type': 'PropertyValue',
            propertyID: 'BIG',
            value: site.big
        },
        alumniOf: [
            { '@type': 'CollegeOrUniversity', name: 'Saxion Hogeschool' },
            { '@type': 'CollegeOrUniversity', name: 'SOMT University' }
        ]
    }

    const authoredPage = (meta) => ({
        '@type': 'WebPage',
        '@id': url,
        url,
        name: meta.title,
        inLanguage: locale,
        author: { '@id': personId },
        publisher: { '@id': practiceId }
    })

    const graph = [practice, person]

    if (route.name === 'home') {
        graph.push({
            '@type': 'WebSite',
            '@id': `${site.origin}/#website`,
            url: `${site.origin}/`,
            name: site.name,
            inLanguage: site.locales,
            publisher: { '@id': practiceId }
        })

        const hours = formatOpeningHours(t)
        const faq = tm('home.faq.questions')
            .map((q, i) => ({ question: str(q.question), answer: t(`home.faq.questions.${i}.answer`, { hours }) }))
            .filter((q) => q.question && q.answer)

        if (faq.length) {
            graph.push({
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                inLanguage: locale,
                mainEntity: faq.map((q) => ({
                    '@type': 'Question',
                    name: q.question,
                    acceptedAnswer: { '@type': 'Answer', text: q.answer }
                }))
            })
        }
    }

    if (route.name === 'behandelingen') {
        graph.push(crumbs(home, [t('behandelingen.title'), url]))
    }

    if (treatment) {
        graph.push(authoredPage(treatment.meta))
        graph.push(crumbs(home, [t('behandelingen.title'), href('behandelingen')], [treatment.hero.title, url]))
    }

    if (route.name === 'klachten') {
        graph.push(crumbs(home, [t('klachten.title'), url]))
    }

    if (klacht) {
        graph.push(authoredPage(klacht.meta))
        graph.push(crumbs(home, [t('klachten.title'), href('klachten')], [klacht.hero.title, url]))
    }

    if (network) {
        graph.push(crumbs(home, [t('netwerken.title'), href('netwerken')], [network.name, url]))
    }

    if (post) {
        graph.push({
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            mainEntityOfPage: url,
            headline: post.title,
            description: post.meta.description,
            inLanguage: 'nl',
            datePublished: post.datePublished,
            dateModified: post.dateModified ?? post.datePublished,
            image: post.image ? new URL(post.image, site.origin).href : OG_IMAGE,
            author: { '@id': personId },
            publisher: { '@id': practiceId }
        })
        graph.push(crumbs(home, ['Blog', href('blog')], [post.title, url]))
    }

    return { '@context': 'https://schema.org', '@graph': graph }
}
