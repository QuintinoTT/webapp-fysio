<script setup>
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import wijken from '@/data/wijken.json'
const { t } = useI18n()
</script>

<template>
  <section id="bereikbaarheid" class="py-5 my-4">
    <div class="container">
      <div class="row mb-4">
        <div class="col-lg-8">
          <h2 class="section-title">{{ t('home.bereikbaarheid.title') }}</h2>
          <p class="fs-5 mb-0">{{ t('home.bereikbaarheid.text') }}</p>
        </div>
      </div>

      <div class="row g-4">
        <div v-for="group in wijken" :key="group.area" class="col-sm-6 col-lg-3">
          <div class="area-card h-100">
            <h3 class="area-title">{{ t(`home.bereikbaarheid.areas.${group.area}`) }}</h3>
            <ul class="list-unstyled mb-0">
              <li v-for="wijk in group.wijken" :key="wijk">{{ wijk }}</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-4">
        <a :href="site.route" class="btn btn-outline-brand" target="_blank" rel="noopener">
          <i class="bi bi-geo-alt-fill me-2" aria-hidden="true"></i>{{ t('home.bereikbaarheid.route') }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.area-card {
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
  border-top: 3px solid var(--main);
  background: white;
}
.area-title {
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin-bottom: 0.75rem;
}
.area-card li {
  padding: 0.2rem 0;
  color: #475569;
}
</style>
