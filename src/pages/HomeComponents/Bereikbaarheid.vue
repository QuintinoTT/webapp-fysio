<script setup>
import { computed, ref } from 'vue'
import { consent } from '@/consent.js'
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import wijken from '@/data/wijken.json'
const { t } = useI18n()

const { street, postalCode, city } = site.address
const mapSrc = site.mapEmbed || `https://maps.google.com/maps?q=${encodeURIComponent(`${site.name}, ${street}, ${postalCode} ${city}`)}&z=15&output=embed`
const mapClicked = ref(false)
const mapLoaded = computed(() => consent.media || mapClicked.value)
</script>

<template>
  <section id="bereikbaarheid" class="bereikbaarheid-section">
    <div class="container">
      <div class="row mb-4">
        <div class="col-lg-8">
          <h2 class="section-title">{{ t('home.bereikbaarheid.title') }}</h2>
          <p class="fs-5 mb-0 section-text">{{ t('home.bereikbaarheid.text') }}</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-7">
          <div class="row g-4">
            <div v-for="group in wijken" :key="group.area" class="col-sm-6">
              <div class="area-card h-100">
                <h3 class="area-title">{{ t(`home.bereikbaarheid.areas.${group.area}`) }}</h3>
                <ul class="list-unstyled mb-0">
                  <li v-for="wijk in group.wijken" :key="wijk">{{ wijk }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="map-frame">
            <iframe
                v-if="mapLoaded"
                :src="mapSrc"
                :title="t('home.bereikbaarheid.map.title')"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
            ></iframe>
            <div v-else class="map-placeholder">
              <i class="bi bi-map" aria-hidden="true"></i>
              <button type="button" class="btn btn-brand" @click="mapClicked = true">
                {{ t('home.bereikbaarheid.map.load') }}
              </button>
              <p class="map-note mb-0">{{ t('home.bereikbaarheid.map.note') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bereikbaarheid-section {
  background-color: var(--brand-dark);
  color: white;
  padding: 5rem 0;
}
.bereikbaarheid-section h2,
.bereikbaarheid-section h3 {
  color: white;
}
.section-text {
  color: #cbd5e1;
}
.area-card {
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-top: 3px solid var(--main);
  background: rgba(255, 255, 255, 0.04);
}
.area-title {
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin-bottom: 0.75rem;
}
.map-frame {
  height: 100%;
  min-height: 320px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-top: 3px solid var(--main);
  background: rgba(255, 255, 255, 0.04);
}
.map-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 320px;
  border: 0;
}
.map-placeholder {
  height: 100%;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
}
.map-placeholder i {
  font-size: 3rem;
  color: var(--main-ink);
}
.map-note {
  font-size: 0.85rem;
  color: #94a3b8;
}
.area-card li {
  padding: 0.2rem 0;
  color: #cbd5e1;
}
</style>
