import { createI18n } from 'vue-i18n'

import nl from '@/locales/nl.json'
import en from '@/locales/en.json'

const locale = localStorage.getItem('language') || 'nl'

const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'nl',
    messages: {
        nl,
        en
    }
})

export default i18n