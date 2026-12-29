<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { getTreatments } from '@/content.js'

const { t, locale } = useI18n()

const behandelingen = computed(() => getTreatments(locale.value))
</script>

<template>
  <section class="not-found py-5">
    <div class="container text-center py-lg-5">
      <p class="not-found-code" aria-hidden="true">404</p>
      <h1 class="heading-caps">{{ t('common.notFound.title') }}</h1>
      <p class="mx-auto mb-4 fs-5" style="max-width: 560px;">{{ t('common.notFound.text') }}</p>

      <div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
        <RouterLink :to="{ name: 'home' }" class="btn btn-brand">{{ t('common.notFound.home') }}</RouterLink>
        <RouterLink :to="{ name: 'contact' }" class="btn btn-outline-brand">{{ t('common.notFound.contact') }}</RouterLink>
      </div>

      <h2 class="not-found-subtitle">{{ t('common.notFound.treatments') }}</h2>
      <ul class="list-unstyled d-flex flex-wrap justify-content-center gap-2 gap-md-3 mt-3 mb-0">
        <li v-for="item in behandelingen" :key="item.slug">
          <RouterLink :to="{ name: 'behandeling', params: { slug: item.slug } }" class="not-found-link">
            {{ item.card.title }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  min-height: 60vh;
}
.not-found-code {
  font-family: 'Montserrat', sans-serif;
  font-weight: 900;
  font-size: clamp(5rem, 18vw, 10rem);
  line-height: 1;
  color: var(--main-ink);
  margin-bottom: 1rem;
}
.not-found-subtitle {
  text-transform: uppercase;
  font-size: 1.1rem;
  letter-spacing: 1px;
}
.not-found-link {
  display: inline-block;
  padding: 0.4rem 1rem;
  border: 1px solid #e2e8f0;
  color: var(--brand-dark);
  text-decoration: none;
  font-size: 0.9rem;
  transition: border-color 0.2s, color 0.2s;
}
.not-found-link:hover {
  border-color: var(--main);
  color: var(--main-ink);
}
</style>