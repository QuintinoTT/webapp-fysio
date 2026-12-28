<script setup>
import SocialsWidget from '@/Widgets/SocialsWidget.vue'
import LanguageSwitcher from '@/Widgets/LanguageSwitcher.vue'
import GoogleReviewsWidget from '@/Widgets/GoogleReviewsWidget.vue'
import ZorgkaartWidget from '@/Widgets/ZorgkaartWidget.vue'
</script>

<template>
  <div class="floating-dock floating-dock--left">
    <SocialsWidget />
  </div>
  <div class="floating-dock floating-dock--center">
    <GoogleReviewsWidget />
    <ZorgkaartWidget />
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
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  transition: opacity 0.15s ease-out, visibility 0s linear 0s;
}

.floating-dock--left {
  left: 24px;
}

.floating-dock--center {
  left: 50%;
  gap: 12px;
  width: max-content;
  transform: translateX(-50%);
}

.floating-dock--right {
  right: 24px;
}

@media (min-width: 992px) {
  .floating-dock--center {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .floating-dock {
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }
  .floating-dock--left {
    left: 16px;
  }
  .floating-dock--right {
    right: 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .floating-dock {
    transition: none;
  }
}
</style>

<style>
@media (max-width: 991.98px) {
  html.menu-open .floating-dock,
  html.form-active .floating-dock,
  html.submit-visible .floating-dock {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.15s ease-out, visibility 0s linear 0.15s;
  }
}

@media (max-width: 991.98px) and (prefers-reduced-motion: reduce) {
  html.menu-open .floating-dock,
  html.form-active .floating-dock,
  html.submit-visible .floating-dock {
    transition: none;
  }
}
</style>