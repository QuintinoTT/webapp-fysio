<script setup>
import { useI18n } from 'vue-i18n'
import heroImg from '@/assets/img/background-TST_2.webp'

const { t } = useI18n()
</script>

<template>
  <header class="hero-section" id="hero">
    <img
        class="hero-bg"
        :src="heroImg"
        alt=""
        width="1920"
        height="1280"
        fetchpriority="high"
        decoding="async"
    />
    <div class="hero-overlay"></div>

    <div class="container hero-content">
      <div class="row">
        <div class="col-lg-7 col-xl-6">
          <h1><span class="hero-eyebrow text-main">{{ t('home.hero.eyebrow') }}</span>{{ t('home.hero.titleLine1') }}<br><span class="text-main">{{ t('home.hero.titleHighlight') }}</span> {{ t('home.hero.titleLine2') }}</h1>
          <p>{{ t('home.hero.intro') }}</p>
          <div class="d-flex gap-3 flex-wrap mt-4">
            <RouterLink to="/contact" class="btn btn-brand">{{ t('home.hero.ctaPrimary') }}</RouterLink>
            <RouterLink to="#behandelingen" class="btn btn-outline-brand" style="border-color: white; color: white;">{{ t('home.hero.ctaSecondary') }}</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style>
.hero-section {
  min-height: 85vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  isolation: isolate;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(135deg, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.8) 40%);
}

.hero-section::before {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  width: 50%;
  height: 100%;
  background-color: var(--main);
  clip-path: polygon(100% 0, 100% 100%, 20% 100%);
  opacity: 0.85;
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
}

.hero-section .hero-eyebrow {
  display: block;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  line-height: 1.4;
  margin-bottom: 0.75rem;
}

.hero-section h1 {
  color: white;
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.5rem;
}
.hero-section p {
  color: #e2e8f0;
  font-size: 1.1rem;
  max-width: 500px;
  margin-bottom: 2rem;
  font-weight: 300;
}

@media (max-width: 992px) {
  .hero-section::before { display: none }
}
</style>