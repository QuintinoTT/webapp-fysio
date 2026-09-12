<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const whatsappLink = computed(() => {
  const raw = t('common.siteData.phone')
  const clean = raw.replace(/[^0-9]/g, '')
  const international = clean.startsWith('31') ? clean : '31' + clean.replace(/^0/, '')
  return `https://wa.me/${international}`
})
</script>

<template>
  <a
  :href="whatsappLink"
  target="_blank"
  rel="noopener noreferrer"
  class="social-icon whatsapp"
  aria-label="Chat op WhatsApp"
  >
  <i class="bi bi-whatsapp"></i>
  </a>
</template>

<style scoped>
.social-icon {
  position: fixed;
  bottom: 24px;
  left: 24px;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.6rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  z-index: 1000;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.social-icon:hover {
  transform: scale(1.08);
  color: white;
}

.whatsapp {
  background-color: #25d366;
}

.whatsapp:hover {
  background-color: #1ebe5b;
}

@media (max-width: 576px) {
  .social-icon {
    bottom: 16px;
    left: 16px;
    width: 48px;
    height: 48px;
    font-size: 1.4rem;
  }
}
</style>