import rawPosts from '@/locales/nl/posts.json'

// Blog photos: drop a file in src/assets/img/blog/ named after the post slug,
// e.g. src/assets/img/blog/frozen-shoulder-fysiotherapie-enschede.webp
// Section photos: set "image": "<filename>" on a section in posts.json.
const images = import.meta.glob('/src/assets/img/blog/*.{webp,jpg,jpeg,png,avif}', {
    eager: true,
    import: 'default'
})

const EXTENSIONS = ['webp', 'jpg', 'jpeg', 'png', 'avif']

export const getBlogImage = (name) => {
    if (!name) return null
    if (/\.[a-z0-9]+$/i.test(name)) return images[`/src/assets/img/blog/${name}`] ?? null
    for (const ext of EXTENSIONS) {
        const src = images[`/src/assets/img/blog/${name}.${ext}`]
        if (src) return src
    }
    return null
}

const posts = rawPosts.map((p) => ({
    ...p,
    image: getBlogImage(p.image ?? p.slug),
    imageAlt: p.imageAlt ?? p.title,
    sections: p.sections.map((s) => ({
        ...s,
        image: getBlogImage(s.image),
        imageAlt: s.imageAlt ?? s.heading
    }))
}))

export { posts }
export const getPost = (slug) => posts.find((p) => p.slug === slug) ?? null
