<script setup>
import LanguageSwitcher from '@/Widgets/LanguageSwitcher.vue'
import GoogleReviewsWidget from '@/Widgets/GoogleReviewsWidget.vue'
</script>

<template>
  <div class="floating-dock">
    <GoogleReviewsWidget />
    <LanguageSwitcher />
  </div>
</template>

<style scoped>
.floating-dock {
  position: fixed;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  left: 50%;
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  transition: opacity 0.15s ease-out, visibility 0s linear 0s;
}

@media (max-width: 576px) {
  .floating-dock {
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }
}

/* centred, the dock would run into the chat button on the left */
@media (max-width: 440px) {
  .floating-dock {
    left: auto;
    right: 16px;
    transform: none;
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
