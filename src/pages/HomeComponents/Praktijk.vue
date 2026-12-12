<script setup>
import { useI18n } from 'vue-i18n'
import gymImg from '@/assets/img/background-TST_2.webp'
import gymImgSmall from '@/assets/img/background-TST_2-800.webp'
import behandelkamerImg from '@/assets/img/praktijk-behandelkamer.webp'
import wachtruimteImg from '@/assets/img/praktijk-wachtruimte.webp'

const { t } = useI18n()
</script>

<template>
  <section id="praktijk" class="praktijk-section">
    <div class="container">
      <div class="row mb-4">
        <div class="col-lg-8">
          <h2 class="section-title">{{ t('home.praktijk.title') }}</h2>
          <p class="fs-5 mb-0">{{ t('home.praktijk.text') }}</p>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-md-6">
          <picture>
            <source media="(max-width: 768px)" :srcset="gymImgSmall" />
            <img class="praktijk-img" :src="gymImg" width="1800" height="1200" loading="lazy" decoding="async" :alt="t('home.praktijk.gymAlt')">
          </picture>
        </div>
        <div class="col-6 col-md-3">
          <img class="praktijk-img" :src="behandelkamerImg" width="900" height="1200" loading="lazy" decoding="async" :alt="t('home.praktijk.behandelkamerAlt')">
        </div>
        <div class="col-6 col-md-3">
          <img class="praktijk-img" :src="wachtruimteImg" width="1200" height="900" loading="lazy" decoding="async" :alt="t('home.praktijk.wachtruimteAlt')">
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.praktijk-section {
  padding: 5rem 0;
}
.praktijk-img {
  display: block;
  width: 100%;
  height: 380px;
  object-fit: cover;
  border-top: 3px solid var(--main);
}
@media (max-width: 768px) {
  .praktijk-img {
    height: 220px;
  }
}
</style>
