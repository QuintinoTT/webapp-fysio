<script setup>
import { useI18n } from 'vue-i18n'
import heroImg from '@/assets/img/background-TST_2.webp'
import heroImgSmall from '@/assets/img/background-TST_2-800.webp'
import behandelkamerImg from '@/assets/img/praktijk_1.webp'
import behandelkamerImgSmall from '@/assets/img/praktijk_1-800.webp'
import wachtruimteImg from '@/assets/img/praktijk_2.webp'
import wachtruimteImgSmall from '@/assets/img/praktijk_2-800.webp'

const { t } = useI18n()
</script>

<template>
  <header class="hero-section" id="hero">
    <picture>
      <source media="(max-width: 768px)" :srcset="heroImgSmall" />
      <img
          class="hero-bg"
          :src="heroImg"
          alt=""
          width="1920"
          height="1280"
          fetchpriority="high"
          decoding="async"
      />
    </picture>
    <picture>
      <source media="(max-width: 768px)" :srcset="behandelkamerImgSmall" />
      <img class="hero-bg hero-bg-slide" :src="behandelkamerImg" alt="" width="1800" height="1200" fetchpriority="low" decoding="async" />
    </picture>
    <picture>
      <source media="(max-width: 768px)" :srcset="wachtruimteImgSmall" />
      <img class="hero-bg hero-bg-slide" :src="wachtruimteImg" alt="" width="1800" height="1350" fetchpriority="low" decoding="async" />
    </picture>

    <div class="hero-overlay"></div>

    <div class="container hero-content">
      <div class="row">
        <div class="col-lg-7 col-xl-6">

          <h1 class="hero-eyebrow text-main">
            {{ t('home.hero.eyebrow') }}
          </h1>

          <div class="hero-title">
            {{ t('home.hero.titleLine1') }}<br>
            <span class="text-main">
              {{ t('home.hero.titleHighlight') }}
            </span><br>
            {{ t('home.hero.titleLine2') }}
          </div>

          <p>{{ t('home.hero.intro') }}</p>

          <div class="d-flex gap-3 flex-wrap mt-4">
            <RouterLink :to="{ name: 'contact' }" class="btn btn-brand">
              {{ t('home.hero.ctaPrimary') }}
            </RouterLink>

            <RouterLink
                :to="{ name: 'behandelingen' }"
                class="btn btn-outline-brand btn-outline-light-brand"
            >
              {{ t('home.hero.ctaSecondary') }}
            </RouterLink>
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

.hero-section picture:nth-of-type(1) .hero-bg {
  animation: hero-fade 21s -1.5s infinite;
}
.hero-section picture:nth-of-type(2) .hero-bg {
  opacity: 0;
  animation: hero-fade 21s 5.5s infinite both;
}
.hero-section picture:nth-of-type(3) .hero-bg {
  opacity: 0;
  animation: hero-fade 21s 12.5s infinite both;
}

@keyframes hero-fade {
  0% { opacity: 0; }
  7.14% { opacity: 1; }
  33.33% { opacity: 1; }
  40.48% { opacity: 0; }
  100% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-section picture .hero-bg {
    animation: none;
  }
  .hero-section .hero-bg-slide {
    display: none;
  }
}

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
      135deg,
      rgba(15, 23, 42, 0.9) 0%,
      rgba(15, 23, 42, 0.8) 40%
  );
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
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(0.95rem, 1.6vw, 1.15rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: 1.3;
  margin-bottom: 1.25rem;
  color: var(--main-ink);
}

.hero-section .hero-title {
  color: white;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(3rem, 6vw, 4.5rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}

.hero-section p {
  color: #e2e8f0;
  font-size: 1.1rem;
  max-width: 500px;
  margin-bottom: 2rem;
  font-weight: 400;
}

.hero-section .btn-outline-light-brand {
  border-color: white;
  color: white;
}
.hero-section .btn-outline-light-brand:active {
  background-color: white;
  color: var(--brand-dark);
}
@media (hover: hover) {
  .hero-section .btn-outline-light-brand:hover {
    background-color: white;
    border-color: white;
    color: var(--brand-dark);
  }
}

@media (max-width: 992px) {
  .hero-section::before {
    display: none;
  }
}

@media (max-width: 576px) {
  .hero-section {
    min-height: 75vh;
  }
}
</style>