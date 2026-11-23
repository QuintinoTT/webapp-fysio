<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatOpeningHours } from '@/content.js'
const { t, tm } = useI18n()
const hours = computed(() => formatOpeningHours(t))
</script>

<template>
  <article id="info" class="dark-info-section">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 mb-5 mb-lg-0">
          <h2 class="section-title mb-4">
            {{ t('home.info.titleLine1') }} <br><span class="text-main">{{ t('home.info.titleLine2') }}</span>
          </h2>
          <p class="mb-4" style="color: #cbd5e1; font-size: 1.1rem; line-height: 1.7;">
            {{ t('home.info.text') }}
          </p>

          <div v-for="(text, i) in tm('home.info.items')" :key="i" class="check-item anim-fly-right" :style="{ '--delay': `${i * 0.25}s` }">
            <i class="bi bi-check2-square" aria-hidden="true"></i>
            <span>
              {{ text }}
              <span v-if="i === 0" class="check-sub">{{ t('home.info.hours', { hours }) }}</span>
            </span>
          </div>
          <div class="d-flex gap-3 flex-wrap mt-4">
            <RouterLink :to="{ name: 'overmij' }" class="btn btn-brand">{{ t('home.info.link1') }}</RouterLink>
            <RouterLink :to="{ name: 'behandeling', params: { slug: 'manuele-therapie' } }" class="btn btn-outline-brand">{{ t('home.info.link2') }}</RouterLink>
          </div>
        </div>

        <div class="col-lg-5 offset-lg-1">
          <div class="image-frame">
            <img class="img-fluid section-image" src="@/assets/img/fysio_4-1026.webp" height="1026" width="1026" :alt="t('home.info.imageAlt')">
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
<style scoped>
.dark-info-section {
  background-color: var(--brand-dark);
  color: white;
  padding: 5rem 0;
}
.dark-info-section h2 {
  color: white;
}

.section-image {
  max-height: 120%;
  width: 80%;
  object-fit: cover;
}

.image-frame {
  position: relative;
}

.image-frame img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
}

.image-frame::before {
  content: '';
  position: absolute;
  top: -12px;
  right: -12px;
  width: 80px;
  height: 80px;
  border-top: 3px solid var(--main);
  border-right: 3px solid var(--main);
  z-index: 2;
}

.image-frame::after {
  content: '';
  position: absolute;
  bottom: -12px;
  left: -12px;
  width: 80px;
  height: 80px;
  border-bottom: 3px solid var(--main);
  border-left: 3px solid var(--main);
  z-index: 2;
}

.check-item {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.check-item i {
  color: var(--main-ink);
  font-size: 1.5rem;
  margin-right: 1rem;
}

.check-sub {
  display: block;
  color: #cbd5e1;
  font-size: 0.95rem;
}
</style>