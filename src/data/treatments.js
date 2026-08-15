// Central list of physio treatment pages.
// `slug` must match:
//   - the route param (/behandelingen/:slug)
//   - the i18n namespace file name (src/locales/{locale}/{slug}.json)
//   - the image file name (public/images/behandelingen/{slug}-action-image.jpg)
// `icon` is a Bootstrap Icons class (bi-*). Swap for whatever icon set you use.

export const treatments = [
    { slug: 'manuele-therapie', icon: 'bi-hand-index-thumb' },
    { slug: 'hart-vaat-longfysiotherapie', icon: 'bi-heart-pulse' },
    { slug: 'dry-needling', icon: 'bi-magnet' },
    { slug: 'fysiotherapie-na-operatie', icon: 'bi-bandaid' },
    { slug: 'medical-taping', icon: 'bi-layers' },
    { slug: 'fysiotraining', icon: 'bi-lightning-charge' }
]
