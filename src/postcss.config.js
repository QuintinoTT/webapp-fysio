import { purgeCSSPlugin } from '@fullhuman/postcss-purgecss'

export default {
    plugins: [
        ...(process.env.NODE_ENV === 'production'
            ? [purgeCSSPlugin({
                content: ['./index.html', './src/**/*.{vue,js,json}'],
                safelist: {
                    standard: ['is-visible', 'active'],
                    greedy: [/data-v-/]
                }
            })]
            : [])
    ]
}