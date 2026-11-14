import { getPost } from './index.js'

const DAY_LOOKUP = {
    maandag: 'Monday', dinsdag: 'Tuesday', woensdag: 'Wednesday', donderdag: 'Thursday',
    vrijdag: 'Friday', zaterdag: 'Saturday', zondag: 'Sunday',
    monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday',
    friday: 'Friday', saturday: 'Saturday', sunday: 'Sunday'
}

function toE164(raw) {
    const digits = String(raw).replace(/[^0-9]/g, '')
    return digits.startsWith('31') ? `+${digits}` : `+31${digits.replace(/^0/, '')}`
}

export function buildSchema({ t, tm, rt, route, locale, origin, url }) {
    const str = (v) => (typeof v === 'string' ? v : rt(v))

    const practiceId = `${origin}/#practice`
    const websiteId = `${origin}/#website`
    const name = 'Performance Fysiotherapie Twente'

    const byHours = new Map()
    for (const item of tm('common.openingstijden.items')) {
        const day = DAY_LOOKUP[str(item.dag).trim().toLowerCase()]
        const match = str(item.tijd).match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/)
        if (!day || !match) continue
        const key = `${match[1]}-${match[2]}`
        if (!byHours.has(key)) byHours.set(key, { opens: match[1], closes: match[2], days: [] })
        byHours.get(key).days.push(day)
    }
    const openingHoursSpecification = [...byHours.values()].map(({ opens, closes, days }) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days,
        opens,
        closes
    }))

    const practice = {
        '@type': 'Physiotherapy',
        '@id': practiceId,
        name,
        alternateName: t('common.siteData.businessName'),
        url: `${origin}/`,
        description: t('seo.home.description'),
        logo: `${origin}/favicon.png`,
        image: `${origin}/og-image.jpg`,
        telephone: toE164(t('common.siteData.phone')),
        email: t('common.siteData.email'),
        address: {
            '@type': 'PostalAddress',
            streetAddress: t('common.siteData.address.street'),
            postalCode: t('common.siteData.address.postalCode'),
            addressLocality: t('common.siteData.address.city'),
            addressRegion: 'Overijssel',
            addressCountry: 'NL'
        },
        areaServed: { '@type': 'City', name: t('common.siteData.address.city') },
        openingHoursSpecification,
        identifier: {
            '@type': 'PropertyValue',
            propertyID: 'KvK',
            value: t('common.siteData.kvk')
        },
        founder: {
            '@type': 'Person',
            name: t('common.siteData.owner'),
            jobTitle: t('common.siteData.ownerTitle'),
            url: `${origin}/overmij`
        },
        sameAs: [t('common.siteData.instagram'), t('common.siteData.facebook')]
    }

    const graph = [practice]

    if (route.meta.seo === 'home') {
        graph.push({
            '@type': 'WebSite',
            '@id': websiteId,
            url: `${origin}/`,
            name,
            inLanguage: locale,
            publisher: { '@id': practiceId }
        })

        const faq = tm('faq.questions')
            .map((q) => ({ question: str(q.question), answer: str(q.answer) }))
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

    if (route.meta.seo === 'behandelingen') {
        graph.push({
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: t('behandelingenOverzicht.title'), item: url }
            ]
        })
    }

    if (route.params.slug) {
        graph.push({
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: t('behandelingenOverzicht.title'), item: `${origin}/behandelingen` },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: t(`${route.params.slug}.hero.title`),
                    item: url
                }
            ]
        })
    }

    if (route.params.postSlug) {
        const post = getPost(route.params.postSlug)
        if (post) {
            graph.push({
                '@type': 'BlogPosting',
                '@id': `${url}#article`,
                mainEntityOfPage: url,
                headline: post.title,
                description: post.metaDescription,
                inLanguage: 'nl',
                datePublished: post.datePublished,
                dateModified: post.dateModified ?? post.datePublished,
                image: post.image ? new URL(post.image, origin).href : `${origin}/og-image.jpg`,
                author: { '@id': practiceId },
                publisher: { '@id': practiceId }
            })
            graph.push({
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
                    { '@type': 'ListItem', position: 3, name: post.title, item: url }
                ]
            })
        }
    }

    return { '@context': 'https://schema.org', '@graph': graph }
}
