import posts from '@/locales/nl/posts.json'

export { posts }
export const getPost = (slug) => posts.find((p) => p.slug === slug) ?? null