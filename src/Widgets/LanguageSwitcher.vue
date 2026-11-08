<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const languages = [
  { code: 'nl', label: 'NL' },
  { code: 'en', label: 'EN' },
]

const target = computed(() => (locale.value === 'nl' ? 'en' : 'nl'))

function setLocale(code) {
  if (code === locale.value) return
  locale.value = code
  try {
    localStorage.setItem('locale', code)
  } catch { /* storage unavailable */ }
}
</script>

<template>
  <!-- Shows both languages; the current one is marked, the other is the switch target. -->
  <div class="lang-switch" role="group" :aria-label="t('common.language.label')">
    <template v-for="(lang, i) in languages" :key="lang.code">
      <span v-if="i > 0" class="lang-sep" aria-hidden="true">|</span>
      <button
          type="button"
          class="lang-option"
          :class="{ active: locale === lang.code }"
          :lang="lang.code"
          :aria-pressed="locale === lang.code"
          :aria-label="lang.code === target ? t('common.language.switchTo') : t('common.language.current')"
          @click="setLocale(lang.code)"
      >
        {{ lang.label }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
}

.lang-option {
  background: transparent;
  border: 0;
  padding: 0.35rem 0.4rem;
  min-width: 2.25rem;
  min-height: 2.25rem;
  color: #64748b;
  cursor: pointer;
  letter-spacing: 0.04em;
  transition: color 0.15s, transform 0.1s ease-out;
  -webkit-tap-highlight-color: transparent;
}

.lang-option.active {
  color: var(--brand-dark);
  text-decoration: underline;
  text-decoration-color: var(--main);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
  cursor: default;
}

.lang-option:not(.active):active {
  transform: scale(0.94);
}

@media (hover: hover) {
  .lang-option:not(.active):hover {
    color: var(--main-ink);
  }
}

.lang-sep {
  color: #cbd5e1;
}

@media (prefers-reduced-motion: reduce) {
  .lang-option { transition: none; }
  .lang-option:not(.active):active { transform: none; }
}
</style>
