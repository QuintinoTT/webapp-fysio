<script setup>
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

function toggleLocale() {
  const next = locale.value === 'nl' ? 'en' : 'nl'
  locale.value = next
  localStorage.setItem('locale', next)
}
</script>

<template>
  <div class="lang-switcher">
    <button
        class="btn glass-btn"
        type="button"
        @click="toggleLocale"
    >
      <span class="flag-icon">
        <span :class="['fi', locale === 'nl' ? 'fi-nl' : 'fi-gb']"></span>
          {{ locale === 'nl' ? 'NL' : 'EN' }}
      </span>
    </button>
  </div>
</template>

<style scoped>
.lang-switcher {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 1050;
}

.glass-btn {
  position: relative;
  color: #1a1a1a;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
  padding: 0.55rem 1.1rem;
  font-weight: 500;
  min-width: 4.5rem;
  box-shadow:
      0 4px 16px rgba(0, 0, 0, 0.12),
      inset 0 1px 1px rgba(255, 255, 255, 0.6),
      inset 0 -1px 1px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.25s ease, transform 0.25s ease;
  cursor: pointer;
  isolation: isolate;
}

.glass-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.55) 0%,
      rgba(255, 255, 255, 0.25) 100%
  );
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  z-index: -2;
}

.glass-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(
      circle at 30% 30%,
      rgba(255, 255, 255, 0.5),
      transparent 60%
  );
  opacity: 0.6;
  transition: opacity 0.3s ease;
  z-index: -1;
}

.glass-btn:hover {
  box-shadow:
      0 6px 20px rgba(0, 0, 0, 0.15),
      inset 0 1px 1px rgba(255, 255, 255, 0.7),
      inset 0 -1px 1px rgba(0, 0, 0, 0.05);
  transform: translateY(-1px);
}

.glass-btn:hover::before {
  background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.65) 0%,
      rgba(255, 255, 255, 0.3) 100%
  );
}

.glass-btn:hover::after {
  opacity: 0.9;
}

.glass-btn:active {
  transform: translateY(0) scale(0.97);
}

.flag-icon {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.fi {
  border-radius: 2px;
  overflow: hidden;
}

@keyframes pop {
  0% {
    opacity: 0;
    transform: scale(0.7) translateY(2px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.fi {
  display: inline-block;
  width: 1.333333em;
  height: 1em;
  line-height: 1em;
  background-size: contain;
  background-position: 50%;
  background-repeat: no-repeat;
  border-radius: 2px;
  overflow: hidden;
}

.fi {
  display: inline-block;
  width: 1.333333em;
  height: 1em;
  line-height: 1em;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  border-radius: 2px;
  overflow: hidden;
}

.fi-nl {
  background-image: url('@/assets/nl.svg');
}

.fi-gb {
  background-image: url('@/assets/gb.svg');
}
</style>