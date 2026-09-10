<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const facebookLink = computed(() => "www.facebook.com")
</script>

<template>
  <a :href="facebookLink" target="_blank" rel="noopener noreferrer" class="facebook-widget" aria-label="Volg ons op Facebook">
    <i class="bi bi-facebook"></i>
  </a>
</template>

<style scoped>
.facebook-widget {
  position: fixed;
  bottom: 24px;
  left: 96px;
  width: 60px;
  height: 60px;
  background-color: #1877f2;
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

.facebook-widget:hover {
  transform: scale(1.08);
  background-color: #0a5ecb;
}

@media (max-width: 576px) {
  .facebook-widget {
    width: 52px;
    height: 52px;
    font-size: 1.6rem;
    bottom: 16px;
    left: 144px;
  }
}
</style>