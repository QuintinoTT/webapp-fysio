<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const instagramLink = computed(() => t('common.siteData.instagram'))
</script>

<template>
  <a
  :href="instagramLink"
  target="_blank"
  rel="noopener noreferrer"
  class="social-icon instagram"
  aria-label="Volg ons op Instagram"
  >
  <i class="bi bi-instagram"></i>
  </a>
</template>

<style scoped>
.social-icon {
  position: fixed;
  bottom: 91px;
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
  transition: transform 0.2s ease;
}

.social-icon:hover {
  transform: scale(1.08);
  color: white;
}

.instagram {
  background: radial-gradient(
      circle at 30% 107%,
      #fdf497 0%,
      #fdf497 5%,
      #fd5949 45%,
      #d6249f 60%,
      #285AEB 90%
  );
}

@media (max-width: 576px) {
  .social-icon {
    bottom: 74px;
    left: 16px;
    width: 48px;
    height: 48px;
    font-size: 1.4rem;
  }
}
</style>