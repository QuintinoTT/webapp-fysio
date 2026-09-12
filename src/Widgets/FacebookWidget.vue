<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const facebookLink = computed(() => t('common.siteData.facebook'))
</script>

<template>
  <a
  :href="facebookLink"
  target="_blank"
  rel="noopener noreferrer"
  class="social-icon facebook"
  aria-label="Volg ons op Facebook"
  >
  <i class="bi bi-facebook"></i>
  </a>
</template>

<style scoped>
.social-icon {
  position: fixed;
  bottom: 158px;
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

.facebook {
  background-color: #1877f2;
}

.facebook:hover {
  background-color: #0a5ecb;
}

@media (max-width: 576px) {
  .social-icon {
    bottom: 132px;
    left: 16px;
    width: 48px;
    height: 48px;
    font-size: 1.4rem;
  }
}
</style>