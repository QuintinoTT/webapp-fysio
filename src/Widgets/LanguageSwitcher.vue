<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const target = computed(() => (locale.value === 'nl' ? 'en' : 'nl'))

function toggleLocale() {
  const next = target.value
  locale.value = next
  try {
    localStorage.setItem('locale', next)
  } catch {}
}
</script>

<template>
  <button
      type="button"
      class="lang-btn"
      :aria-label="t('common.language.switchTo')"
      :title="t('common.language.switchTo')"
      @click="toggleLocale"
  >
    <span :class="['fi', target === 'nl' ? 'fi-nl' : 'fi-gb']" aria-hidden="true"></span>
    <span class="lang-code" :lang="target">{{ target.toUpperCase() }}</span>
  </button>
</template>

<style scoped>
.lang-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 44px;
  padding: 0 1rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.92);
  color: var(--brand-dark);
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  isolation: isolate;
  transition: transform 0.1s ease-out, box-shadow 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .lang-btn {
    background: rgba(255, 255, 255, 0.6);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    backdrop-filter: blur(16px) saturate(180%);
  }
}

@media (prefers-reduced-transparency: reduce) {
  .lang-btn {
    background: white;
    border-color: var(--line);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

.lang-btn:active {
  transform: scale(0.96);
}

@media (hover: hover) {
  .lang-btn:hover {
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.24);
    transform: translateY(-1px);
  }
  .lang-btn:hover:active {
    transform: translateY(-1px) scale(0.96);
  }
}

.lang-btn:focus-visible {
  outline: 3px solid var(--main-ink);
  outline-offset: 3px;
}

.fi {
  display: inline-block;
  width: 1.333333em;
  height: 1em;
  background-size: contain;
  background-position: 50%;
  background-repeat: no-repeat;
  border-radius: 2px;
}

.fi-nl {
  background-image: url('@/assets/nl.svg');
}

.fi-gb {
  background-image: url('@/assets/gb.svg');
}

@media (max-width: 576px) {
  .lang-btn {
    height: 48px;
  }
}

@media (max-width: 400px) {
  .lang-btn {
    height: 55px;
    width: 48px;
    padding: 0;
    justify-content: center;
  }
  .lang-code {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lang-btn { transition: none; }
  .lang-btn:active,
  .lang-btn:hover,
  .lang-btn:hover:active { transform: none; }
}
</style>
