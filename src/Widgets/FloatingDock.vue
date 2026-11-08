<script setup>
import LanguageSwitcher from '@/Widgets/LanguageSwitcher.vue'
import GoogleReviewsWidget from '@/Widgets/GoogleReviewsWidget.vue'
</script>

<template>
  <div class="floating-dock">
    <LanguageSwitcher />
    <GoogleReviewsWidget />
  </div>
</template>

<style scoped>
.floating-dock {
  position: fixed;
  right: 24px;
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  transition: opacity 0.15s ease-out, visibility 0s linear 0s;
}

@media (max-width: 576px) {
  .floating-dock {
    right: 16px;
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-dock {
    transition: none;
  }
}
</style>

<style>
html.menu-open .floating-dock,
html.form-active .floating-dock,
html.submit-visible .floating-dock {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.15s ease-out, visibility 0s linear 0.15s;
}

@media (prefers-reduced-motion: reduce) {
  html.menu-open .floating-dock,
  html.form-active .floating-dock,
  html.submit-visible .floating-dock {
    transition: none;
  }
}
</style>
