import { createI18n } from 'vue-i18n'

const modules = import.meta.glob('./locales/*/*.json', { eager: true })

function loadMessages() {
    const messages = {}

    for (const path in modules) {
        const match = path.match(/\.\/locales\/([^/]+)\/([^/]+)\.json$/)
        if (!match) continue

        const [, locale, namespace] = match
        messages[locale] = messages[locale] || {}
        messages[locale][namespace] = modules[path].default
    }

    return messages
}

const locale = localStorage.getItem('locale') || 'nl'

const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'nl',
    messages: loadMessages()
})

export default i18n