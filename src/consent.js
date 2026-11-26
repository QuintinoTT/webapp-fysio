import { reactive } from 'vue'
import site from '@/data/site.json'

const KEY = 'consent'
const VERSION = 2

export const consent = reactive({
  decided: false,
  open: false,
  analytics: false,
  marketing: false,
  media: false
})

let gtmLoaded = false

function gtag() {
  window.dataLayer.push(arguments)
}

function applyConsent() {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  gtag('consent', 'update', {
    analytics_storage: consent.analytics ? 'granted' : 'denied',
    ad_storage: consent.marketing ? 'granted' : 'denied',
    ad_user_data: consent.marketing ? 'granted' : 'denied',
    ad_personalization: consent.marketing ? 'granted' : 'denied'
  })
  if ((consent.analytics || consent.marketing) && !gtmLoaded && site.gtmId) {
    gtmLoaded = true
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtm.js?id=${site.gtmId}`
    document.head.appendChild(script)
  }
}

export function initConsent() {
  window.dataLayer = window.dataLayer || []
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  })
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved?.v === VERSION) {
      consent.analytics = !!saved.analytics
      consent.marketing = !!saved.marketing
      consent.media = !!saved.media
      consent.decided = true
    }
  } catch {}
  if (!consent.decided) consent.open = true
  applyConsent()
}

export function saveConsent({ analytics, marketing, media }) {
  const revoked = (consent.analytics && !analytics) || (consent.marketing && !marketing)
  consent.analytics = analytics
  consent.marketing = marketing
  consent.media = media
  consent.decided = true
  consent.open = false
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics, marketing, media, date: new Date().toISOString() }))
  } catch {}
  if (revoked && gtmLoaded) {
    window.location.reload()
    return
  }
  applyConsent()
}

export function openConsent() {
  consent.open = true
}
