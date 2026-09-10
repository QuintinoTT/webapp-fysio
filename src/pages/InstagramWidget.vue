<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const instagramLink = computed(() => t('common.siteData.instagram'))
</script>

<template>


 <a  :href="instagramLink"
  target="_blank"
  rel="noopener noreferrer"
  class="instagram-widget"
  aria-label="Volg ons op Instagram"
  >
  <i class="bi bi-instagram"></i>
  </a>
</template>

<style scoped>
.instagram-widget {
  position: fixed;
  bottom: 24px;
  left: 168px;
  width: 60px;
  height: 60px;
  background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  z-index: 1000;
  transition: transform 0.2s ease;
}

.instagram-widget:hover {
  transform: scale(1.08);
  color: white;
}

@media (max-width: 576px) {
  .instagram-widget {
    width: 52px;
    height: 52px;
    font-size: 1.6rem;
    bottom: 16px;
    left: 80px;
  }
}
</style>