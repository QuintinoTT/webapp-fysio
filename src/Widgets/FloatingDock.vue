<script setup>
import SocialsWidget from '@/Widgets/SocialsWidget.vue'
import LanguageSwitcher from '@/Widgets/LanguageSwitcher.vue'
import GoogleReviewsWidget from '@/Widgets/GoogleReviewsWidget.vue'
</script>

<template>
  <SocialsWidget />
  <div class="floating-dock floating-dock--center">
    <GoogleReviewsWidget />
  </div>
  <div class="floating-dock floating-dock--right">
    <LanguageSwitcher />
  </div>
</template>

<style scoped>
.floating-dock {
  position: fixed;
  z-index: 1000;
  display: flex;
  transition: opacity 0.15s ease-out, visibility 0s linear 0s;
}

.floating-dock--center {
  left: 50%;
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
}

.floating-dock--right {
  right: 24px;
  bottom: calc(29.5px + env(safe-area-inset-bottom, 0px));
}

@media (max-width: 576px) {
  .floating-dock--center {
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }
  .floating-dock--right {
    right: 16px;
    bottom: calc(18px + env(safe-area-inset-bottom, 0px));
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
