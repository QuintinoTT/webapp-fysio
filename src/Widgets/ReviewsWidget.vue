<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { consent, saveConsent } from '@/consent.js'
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import zorgkaartLogo from '@/assets/img/zorgkaart.svg'

const { t } = useI18n()

const TRUSTINDEX_SRC = 'https://cdn.trustindex.io/loader.js?3c9dfec86645929b9756bf02ba7'
const TRUSTINDEX_PILL_SRC = 'https://cdn.trustindex.io/loader.js?5f66e5b86c77929f043639d0343'
const ZORGKAART_SRC = `https://www.zorgkaartnederland.nl/zkn/widget/score/t/3/v/2/organisatie/${site.zorgkaart.id}`

const dialog = ref(null)
const slot = ref(null)
const pill = ref(null)
const live = ref(false)
const zorgkaart = ref(null)
const score = ref('')
let loaded = false
let observer = null

function loadScript(src, target) {
  const script = document.createElement('script')
  script.src = src
  script.defer = true
  script.async = true
  target?.appendChild(script)
  return script
}

let pillLoaded = false

function loadPill() {
  if (!pill.value || !consent.media || pillLoaded) return
  pillLoaded = true
  observer = new MutationObserver(() => {
    if (!pill.value?.querySelector('.ti-widget')) return
    live.value = true
    observer?.disconnect()
    observer = null
  })
  observer.observe(pill.value, { childList: true, subtree: true })
  loadScript(TRUSTINDEX_PILL_SRC, pill.value)
}

let zorgkaartLoaded = false
let desktop = null

function loadZorgkaart() {
  if (!zorgkaart.value || !consent.media || !desktop?.matches || zorgkaartLoaded) return
  zorgkaartLoaded = true
  loadScript(ZORGKAART_SRC, zorgkaart.value).onload = () => {
    score.value = zorgkaart.value?.querySelector('.zkn-widget__rating-score')?.textContent.trim() ?? ''
  }
}

function loadPillContent() {
  loadPill()
  loadZorgkaart()
}

onMounted(() => {
  desktop = window.matchMedia('(min-width: 992px)')
  desktop.addEventListener('change', loadZorgkaart)
  if ('requestIdleCallback' in window) window.requestIdleCallback(loadPillContent, { timeout: 3000 })
  else setTimeout(loadPillContent, 1500)
})

watch(() => consent.media, async (allowed) => {
  if (!allowed) return
  loadPillContent()
  if (dialog.value?.open) await loadReviews()
})

async function loadReviews() {
  if (loaded || !consent.media) return
  loaded = true
  await nextTick()
  loadScript(TRUSTINDEX_SRC, slot.value)
}

function allowMedia() {
  saveConsent({ analytics: consent.analytics, marketing: consent.marketing, media: true })
}

onBeforeUnmount(() => {
  desktop?.removeEventListener('change', loadZorgkaart)
  observer?.disconnect()
})

async function open() {
  dialog.value?.showModal()
  await loadReviews()
}

function close() {
  dialog.value?.close()
}

function onBackdrop(event) {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <button
      type="button"
      class="reviews-widget"
      aria-haspopup="dialog"
      :aria-label="t('common.reviews.ariaLabel')"
      @click="open"
  >
    <span ref="pill" class="reviews-live" :class="{ 'is-live': live }" aria-hidden="true"></span>
    <svg v-if="!live" class="reviews-g" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
    <span v-if="!live" class="reviews-label">{{ t('common.reviews.label') }}</span>
    <span class="reviews-zorgkaart">
      <img :src="zorgkaartLogo" width="108" height="34" alt="">
      <span v-if="consent.media && score" class="reviews-score">{{ score }}</span>
    </span>
  </button>
  <dialog ref="dialog" class="reviews-dialog" :aria-label="t('common.reviews.title')" @click="onBackdrop">
    <div class="reviews-dialog-body">
      <button type="button" class="reviews-dialog-close" :aria-label="t('common.reviews.close')" @click="close">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>
      <div v-if="!consent.media" class="reviews-consent">
        <p>{{ t('common.cookies.mediaBlocked') }}</p>
        <button type="button" class="btn btn-brand" @click="allowMedia">{{ t('common.cookies.mediaAllow') }}</button>
        <p class="reviews-zorgkaart-link"><a :href="site.zorgkaart.url" target="_blank" rel="noopener">{{ t('common.reviews.zorgkaartLink') }}</a></p>
      </div>
      <div v-show="consent.media" class="reviews-dialog-widgets">
        <div ref="zorgkaart" class="reviews-dialog-zorgkaart">
          <div :id="`zkn-score-widget-${site.zorgkaart.id}`" class="reviews-zorgkaart-slot"></div>
        </div>
        <div ref="slot" class="reviews-dialog-content"></div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.reviews-widget {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 0.8rem;
  line-height: 1.15;
  white-space: nowrap;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  height: 55px;
  padding: 0 1.1rem 0 0.9rem;
  border-radius: 999px;
  background: white;
  color: var(--brand-dark);
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transition: transform 0.1s ease-out, box-shadow 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

.reviews-g {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
}

.reviews-live {
  display: none;
  pointer-events: none;
}

.reviews-live.is-live {
  display: block;
}

.reviews-live :deep(.ti-widget) {
  margin: 0 !important;
}

.reviews-zorgkaart {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding-left: 0.9rem;
  border-left: 1px solid #cbd5e1;
}

.reviews-zorgkaart img {
  width: 108px;
  height: 34px;
}

.reviews-score {
  font-size: 1rem;
}

.reviews-zorgkaart-link {
  margin: 1rem 0 0;
}

@media (max-width: 991.98px) {
  .reviews-zorgkaart,
  .reviews-zorgkaart-link,
  .reviews-dialog-zorgkaart {
    display: none;
  }
}

@media (min-width: 992px) {
  .reviews-dialog {
    max-width: none;
  }
  .reviews-dialog-widgets {
    position: relative;
  }
  .reviews-dialog-content {
    min-height: 314px;
  }
  .reviews-dialog-content :deep(.ti-reviews-container) {
    margin-left: calc((100% - 16px) / 3) !important;
  }
  .reviews-dialog-content :deep(.ti-review-item) {
    flex: 0 0 50% !important;
    max-width: 50% !important;
  }
  .reviews-dialog-zorgkaart {
    position: absolute;
    top: 79px;
    bottom: 1px;
    left: 16px;
    width: calc((100% - 64px) / 3);
  }
  .reviews-zorgkaart-slot,
  .reviews-zorgkaart-slot :deep(.zkn-widget-holder) {
    height: 100%;
  }
  .reviews-zorgkaart-slot :deep(.zkn-widget) {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    max-width: none !important;
    height: 100%;
  }
  .reviews-zorgkaart-slot :deep(.zkn-widget__rating-score) {
    display: flex !important;
  }
}

@media (min-width: 992px) and (max-width: 1023.98px) {
  .reviews-dialog-content :deep(.ti-reviews-container) {
    margin-left: calc((100% + 16px) / 3) !important;
  }
  .reviews-dialog-zorgkaart {
    left: 0;
    width: calc((100% - 32px) / 3);
  }
}

.reviews-widget:active {
  transform: scale(0.96);
}

@media (hover: hover) {
  .reviews-widget:hover {
    color: var(--brand-dark);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
    transform: translateY(-2px);
  }
  .reviews-widget:hover:active {
    transform: translateY(-2px) scale(0.96);
  }
}

.reviews-widget:focus-visible {
  outline: 3px solid var(--main-ink);
  outline-offset: 3px;
}

.reviews-dialog {
  width: min(960px, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: 0;
  border: 0;
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.reviews-dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
}

.reviews-dialog-body {
  position: relative;
  padding: 3rem 1.25rem 1.25rem;
}

.reviews-dialog-content {
  min-height: 200px;
}

.reviews-consent {
  text-align: center;
  padding: 1rem;
}

.reviews-dialog-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  width: 2.25rem;
  height: 2.25rem;
  border: 0;
  border-radius: 50%;
  background: #f1f3f5;
  color: var(--brand-dark);
  cursor: pointer;
}

.reviews-dialog-close:focus-visible {
  outline: 3px solid var(--main-ink);
  outline-offset: 2px;
}

@media (max-width: 576px) {
  .reviews-dialog-body {
    padding: 3rem 0.75rem 0.75rem;
  }
  .reviews-widget {
    height: 48px;
    padding: 0 0.9rem 0 0.75rem;
    gap: 0.5rem;
  }
  .reviews-g {
    width: 22px;
    height: 22px;
  }
  .reviews-live :deep(.ti-fade-container) {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 1px;
  }
  .reviews-live :deep(.ti-mob-row) {
    display: flex !important;
    align-items: center;
    justify-content: center;
    margin: 0 !important;
  }
}

@media (max-width: 400px) {
  .reviews-widget {
    padding: 0 0.8rem 0 0.7rem;
    gap: 0.45rem;
  }
  .reviews-label {
    font-size: 0.72rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reviews-widget { transition: none; }
  .reviews-widget:active,
  .reviews-widget:hover,
  .reviews-widget:hover:active { transform: none; }
}
</style>
