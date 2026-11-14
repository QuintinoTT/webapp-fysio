<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const TRUSTINDEX_SRC = 'https://cdn.trustindex.io/loader.js?4fa2002851c076542066e551a23'

const data = ref(null)
const dialog = ref(null)
const slot = ref(null)
let loaded = false

async function open() {
  dialog.value?.showModal()
  if (loaded) return
  loaded = true
  await nextTick()
  const script = document.createElement('script')
  script.src = TRUSTINDEX_SRC
  script.defer = true
  script.async = true
  slot.value?.appendChild(script)
}

function close() {
  dialog.value?.close()
}

function onBackdrop(event) {
  if (event.target === dialog.value) close()
}

const score = computed(() =>
    data.value
        ? new Intl.NumberFormat(locale.value === 'en' ? 'en-GB' : 'nl-NL', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }).format(data.value.rating)
        : ''
)

const fill = computed(() => (data.value ? `${Math.min(100, Math.max(0, (data.value.rating / 5) * 100))}%` : '100%'))

const ariaLabel = computed(() =>
    data.value
        ? t('common.reviews.ariaLabelRating', { rating: score.value, count: data.value.count })
        : t('common.reviews.ariaLabel')
)

onMounted(async () => {
  try {
    const response = await fetch('/api/rating', { signal: AbortSignal.timeout(6000) })
    if (!response.ok) return
    const json = await response.json()
    if (Number.isFinite(json.rating) && Number.isFinite(json.count) && json.count > 0) data.value = json
  } catch {}
})
</script>

<template>
  <button
      type="button"
      class="reviews-widget"
      aria-haspopup="dialog"
      :aria-label="ariaLabel"
      @click="open"
  >
    <svg class="reviews-g" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
    <span class="reviews-text">
      <span class="reviews-top">
        <strong v-if="data" class="reviews-score">{{ score }}</strong>
        <span class="reviews-stars" aria-hidden="true">
          <span class="reviews-stars-bg">
            <i v-for="n in 5" :key="n" class="bi bi-star-fill"></i>
          </span>
          <span class="reviews-stars-fg" :style="{ width: fill }">
            <i v-for="n in 5" :key="n" class="bi bi-star-fill"></i>
          </span>
        </span>
      </span>
      <span class="reviews-label">
        {{ data ? t('common.reviews.count', data.count) : t('common.reviews.label') }}
      </span>
    </span>
  </button>
  <dialog ref="dialog" class="reviews-dialog" :aria-label="t('common.reviews.label')" @click="onBackdrop">
    <div class="reviews-dialog-body">
      <button type="button" class="reviews-dialog-close" :aria-label="t('common.reviews.close')" @click="close">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>
      <div ref="slot" class="reviews-dialog-content"></div>
    </div>
  </dialog>
</template>

<style scoped>
.reviews-widget {
  border: 0;
  font: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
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

.reviews-text {
  display: flex;
  flex-direction: column;
  min-width: 8.25rem;
  line-height: 1.15;
}

.reviews-top {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.reviews-score {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 0.8rem;
}

.reviews-stars {
  position: relative;
  display: inline-block;
  font-size: 0.7rem;
  line-height: 1;
  white-space: nowrap;
}

.reviews-stars-bg,
.reviews-stars-fg {
  display: flex;
  gap: 1px;
}

.reviews-stars-bg {
  color: #d5d9de;
}

.reviews-stars-fg {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  color: #b06000;
}

.reviews-label {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 0.8rem;
  white-space: nowrap;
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
}

@media (max-width: 400px) {
  .reviews-widget {
    padding: 0 0.8rem 0 0.7rem;
    gap: 0.45rem;
  }
  .reviews-text {
    min-width: 7.25rem;
  }
  .reviews-label,
  .reviews-score {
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
