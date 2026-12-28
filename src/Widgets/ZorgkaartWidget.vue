<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { consent, saveConsent } from '@/consent.js'
import site from '@/data/site.json'
import logo from '@/assets/img/zorgkaart.svg'

const { t } = useI18n()
const { id, url } = site.zorgkaart
const dialog = ref(null)
const slot = ref(null)
const score = ref('')
const count = ref('')
let requested = false
let desktop = null

function loadWidget() {
  if (requested || !consent.media || !slot.value || !desktop?.matches) return
  requested = true
  const script = document.createElement('script')
  script.src = `https://www.zorgkaartnederland.nl/zkn/widget/score/t/3/v/2/organisatie/${id}`
  script.async = true
  script.onload = () => {
    score.value = slot.value?.querySelector('.zkn-widget__rating-score')?.textContent.trim() ?? ''
    count.value = slot.value?.querySelector('.zkn-widget__content')?.textContent.match(/(\d+) keer/)?.[1] ?? ''
  }
  slot.value.appendChild(script)
}

onMounted(() => {
  desktop = window.matchMedia('(min-width: 992px)')
  desktop.addEventListener('change', loadWidget)
  if ('requestIdleCallback' in window) window.requestIdleCallback(loadWidget, { timeout: 3000 })
  else setTimeout(loadWidget, 1500)
})
watch(() => consent.media, loadWidget)
onBeforeUnmount(() => desktop?.removeEventListener('change', loadWidget))

function allowMedia() {
  saveConsent({ analytics: consent.analytics, marketing: consent.marketing, media: true })
}

function onBackdrop(event) {
  if (event.target === dialog.value) dialog.value.close()
}
</script>

<template>
  <button
      type="button"
      class="zorgkaart-widget"
      aria-haspopup="dialog"
      :aria-label="t('common.zorgkaart.ariaLabel')"
      @click="dialog?.showModal()"
  >
    <img :src="logo" width="108" height="34" alt="" class="zorgkaart-logo">
    <span v-if="consent.media && score">{{ score }}<template v-if="count"><span class="zorgkaart-divider">|</span>{{ t('common.zorgkaart.count', { count }) }}</template></span>
    <span v-else>{{ t('common.zorgkaart.label') }}</span>
  </button>
  <dialog ref="dialog" class="zorgkaart-dialog" aria-label="ZorgkaartNederland" @click="onBackdrop">
    <div class="zorgkaart-dialog-body">
      <button type="button" class="zorgkaart-dialog-close" :aria-label="t('common.reviews.close')" @click="dialog?.close()">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>
      <div v-if="!consent.media" class="text-center">
        <p>{{ t('common.zorgkaart.blocked') }}</p>
        <button type="button" class="btn btn-brand mb-3" @click="allowMedia">{{ t('common.cookies.mediaAllow') }}</button>
        <p class="mb-0"><a :href="url" target="_blank" rel="noopener">{{ t('common.zorgkaart.link') }}</a></p>
      </div>
      <div v-show="consent.media" ref="slot" class="zorgkaart-slot">
        <div :id="`zkn-score-widget-${id}`"></div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.zorgkaart-widget {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 0.8rem;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  height: 55px;
  padding: 0 1.1rem 0 0.9rem;
  border-radius: 999px;
  background: white;
  color: var(--brand-dark);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transition: transform 0.1s ease-out, box-shadow 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

.zorgkaart-logo {
  width: auto;
  height: 34px;
  flex-shrink: 0;
}

.zorgkaart-divider {
  margin: 0 0.4rem;
  font-weight: 400;
}

.zorgkaart-widget:active {
  transform: scale(0.96);
}

@media (hover: hover) {
  .zorgkaart-widget:hover {
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
    transform: translateY(-2px);
  }
}

.zorgkaart-widget:focus-visible,
.zorgkaart-dialog-close:focus-visible {
  outline: 3px solid var(--main-ink);
  outline-offset: 3px;
}

.zorgkaart-dialog {
  width: min(400px, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: 0;
  border: 0;
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.zorgkaart-dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
}

.zorgkaart-dialog-body {
  position: relative;
  padding: 3.75rem 1.25rem 1.5rem;
}

.zorgkaart-slot {
  display: flex;
  justify-content: center;
}

.zorgkaart-dialog-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  width: 2.25rem;
  height: 2.25rem;
  border: 0;
  border-radius: 50%;
  background: #f1f3f5;
  color: var(--brand-dark);
}

@media (max-width: 991.98px) {
  .zorgkaart-widget {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .zorgkaart-widget { transition: none; }
  .zorgkaart-widget:active,
  .zorgkaart-widget:hover { transform: none; }
}
</style>
