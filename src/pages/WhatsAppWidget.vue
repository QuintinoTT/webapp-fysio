<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const whatsappLink = computed(() => {
  const raw = t('common.siteData.whatsapp')
  const clean = raw.replace(/[^0-9]/g, '')
  const international = clean.startsWith('31') ? clean : '31' + clean.replace(/^0/, '')
  return `https://wa.me/${international}`
})
</script>

<template>
  <a :href="whatsappLink"
  target="_blank"
  rel="noopener noreferrer"
  class="whatsapp-widget"
  aria-label="Chat op WhatsApp"
  >
  <i class="bi bi-whatsapp"></i>
  <span class="pulse-ring"></span>
  </a>
</template>

<style scoped>
.whatsapp-widget {
  position: fixed;
  bottom: 24px;
  left: 24px;
  width: 60px;
  height: 60px;
  background-color: #25d366;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  z-index: 1000;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.whatsapp-widget:hover {
  transform: scale(1.08);
  background-color: #1ebe5b;
  color: white;
}


@media (max-width: 576px) {
  .whatsapp-widget {
    width: 52px;
    height: 52px;
    font-size: 1.6rem;
    bottom: 16px;
    left: 16px;
  }
}
</style>