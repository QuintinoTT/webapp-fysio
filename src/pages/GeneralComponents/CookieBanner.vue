<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { consent, saveConsent } from '@/consent.js'

const { t } = useI18n()

const details = ref(false)
const analytics = ref(false)
const marketing = ref(false)
const media = ref(false)

watch(() => consent.open, (open) => {
  if (!open) return
  analytics.value = consent.analytics
  marketing.value = consent.marketing
  media.value = consent.media
  details.value = consent.decided
})

function acceptAll() {
  saveConsent({ analytics: true, marketing: true, media: true })
}

function rejectAll() {
  saveConsent({ analytics: false, marketing: false, media: false })
}

function saveChoice() {
  saveConsent({ analytics: analytics.value, marketing: marketing.value, media: media.value })
}
</script>

<template>
  <div v-if="consent.open" class="cookie-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
    <h2 id="cookie-title" class="cookie-title">{{ t('common.cookies.title') }}</h2>
    <p class="cookie-text">
      {{ t('common.cookies.text') }}
      <RouterLink :to="{ name: 'privacy' }">{{ t('common.cookies.privacy') }}</RouterLink>
    </p>

    <div v-if="details" class="cookie-options">
      <label class="cookie-option">
        <input type="checkbox" checked disabled />
        <span>
          <strong>{{ t('common.cookies.necessary.title') }}</strong>
          <small>{{ t('common.cookies.necessary.text') }}</small>
        </span>
      </label>
      <label class="cookie-option">
        <input v-model="analytics" type="checkbox" />
        <span>
          <strong>{{ t('common.cookies.analytics.title') }}</strong>
          <small>{{ t('common.cookies.analytics.text') }}</small>
        </span>
      </label>
      <label class="cookie-option">
        <input v-model="marketing" type="checkbox" />
        <span>
          <strong>{{ t('common.cookies.marketing.title') }}</strong>
          <small>{{ t('common.cookies.marketing.text') }}</small>
        </span>
      </label>
      <label class="cookie-option">
        <input v-model="media" type="checkbox" />
        <span>
          <strong>{{ t('common.cookies.media.title') }}</strong>
          <small>{{ t('common.cookies.media.text') }}</small>
        </span>
      </label>
    </div>

    <div class="cookie-actions">
      <button type="button" class="btn btn-brand" @click="acceptAll">{{ t('common.cookies.acceptAll') }}</button>
      <button type="button" class="btn cookie-btn-secondary" @click="rejectAll">{{ t('common.cookies.reject') }}</button>
      <button v-if="details" type="button" class="btn cookie-btn-secondary" @click="saveChoice">{{ t('common.cookies.save') }}</button>
      <button v-else type="button" class="btn cookie-btn-link" @click="details = true">{{ t('common.cookies.settings') }}</button>
    </div>
  </div>
</template>

<style scoped>
.cookie-banner {
  position: fixed;
  left: 1rem;
  bottom: 1rem;
  z-index: 1100;
  width: min(440px, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  padding: 1.25rem;
  background: white;
  color: var(--brand-dark);
  border-top: 3px solid var(--main);
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}
.cookie-title {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}
.cookie-text {
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
.cookie-text a {
  color: var(--main-ink);
}
.cookie-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.cookie-option {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  font-size: 0.9rem;
  cursor: pointer;
}
.cookie-option input {
  margin-top: 0.25rem;
  accent-color: var(--main-ink);
}
.cookie-option small {
  display: block;
  color: #555;
}
.cookie-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.cookie-actions .btn {
  flex: 1 1 auto;
}
.cookie-btn-secondary {
  border: 1px solid var(--brand-dark);
  background: white;
  color: var(--brand-dark);
}
.cookie-btn-link {
  background: none;
  border: 0;
  color: var(--brand-dark);
  text-decoration: underline;
}
.cookie-actions .btn:focus-visible {
  outline: 3px solid var(--main-ink);
  outline-offset: 2px;
}
@media (max-width: 576px) {
  .cookie-banner {
    left: 0.5rem;
    bottom: 0.5rem;
    width: calc(100vw - 1rem);
    padding: 1rem;
  }
}
</style>
