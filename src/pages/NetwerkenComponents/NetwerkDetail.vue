<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import RichText from '@/pages/BlogComponents/RichText.vue'
import NotFound from '@/pages/GeneralComponents/NotFound.vue'

const route = useRoute()
const { t, tm } = useI18n()

const images = import.meta.glob('../../assets/img/netwerken/*.{webp,jpg,jpeg,png,svg}', { eager: true, import: 'default' })
const imageFor = (id) => Object.entries(images).find(([path]) => path.split('/').pop().split('.')[0] === id)?.[1] ?? null

const network = computed(() => site.networks.find((n) => n.id === route.params.slug))
const key = computed(() => `netwerken.networks.${network.value?.id}`)
</script>

<template>
  <div v-if="network">
    <section class="page-hero">
      <div class="container py-5">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <RouterLink to="/">Home</RouterLink>
            </li>
            <li class="breadcrumb-item">
              <RouterLink :to="{ name: 'netwerken' }">{{ t('netwerken.title') }}</RouterLink>
            </li>
            <li class="breadcrumb-item active" aria-current="page">{{ network.name }}</li>
          </ol>
        </nav>
        <h1>{{ t(`${key}.title`) }}</h1>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="row align-items-center gy-4 gx-lg-5">
          <div class="col-lg-5">
            <div class="network-image" :class="{ 'has-image': imageFor(network.id) }">
              <img
                  v-if="imageFor(network.id)"
                  :src="imageFor(network.id)"
                  :alt="t('netwerken.imageAlt', { name: network.name })"
                  width="800"
                  height="500"
                  decoding="async"
              />
              <i v-else class="bi bi-card-image" aria-hidden="true"></i>
            </div>
          </div>
          <div class="col-lg-7">
            <p class="fs-5" v-for="(paragraph, j) in tm(`${key}.paragraphs`)" :key="j">
              <RichText :text="t(`${key}.paragraphs.${j}`)" />
            </p>
            <div class="d-flex flex-wrap gap-3">
              <a :href="network.url" class="btn btn-outline-brand" target="_blank" rel="noopener noreferrer">
                {{ t(`${key}.link`) }}
                <i class="bi bi-box-arrow-up-right ms-2" aria-hidden="true"></i>
              </a>
              <RouterLink :to="{ name: 'netwerken' }" class="btn btn-outline-brand">
                {{ t('netwerken.back') }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-for="(section, i) in tm(`${key}.sections`)" :key="i" class="pb-5">
      <div class="container">
        <div class="network-section">
          <h2 class="section-title mb-4">{{ t(`${key}.sections.${i}.title`) }}</h2>
          <p class="fs-5" v-for="(paragraph, j) in tm(`${key}.sections.${i}.paragraphs`)" :key="j">
            <RichText :text="t(`${key}.sections.${i}.paragraphs.${j}`)" />
          </p>
        </div>
      </div>
    </section>

    <section class="py-5 text-center">
      <div class="container">
        <h2>{{ t('netwerken.cta.title') }}</h2>
        <p class="mx-auto mb-4" style="max-width: 560px;">{{ t('netwerken.cta.text') }}</p>
        <div class="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mx-auto"
             style="max-width: 750px;">
          <RouterLink :to="{ name: 'contact' }" class="btn btn-brand flex-fill py-3">
            {{ t('netwerken.cta.button') }}
          </RouterLink>
          <span class="fw-semibold text-nowrap" style="text-transform: uppercase; font-weight: bold;">
            -- {{ t('behandelingen.detailText.of') }} --
          </span>
          <a :href="`tel:${site.phoneIntl}`" class="btn btn-brand flex-fill py-3">
            <i class="bi bi-telephone-fill me-2" aria-hidden="true"></i>
            {{ t('behandelingen.detailText.bel') }}
            {{ site.phone }}
          </a>
        </div>
      </div>
    </section>
  </div>
  <NotFound v-else />
</template>

<style scoped>
.page-hero {
  background-color: var(--brand-dark);
  color: white;
  overflow: clip;
}
.page-hero h1 {
  color: white;
}
.page-hero .lead {
  color: #cbd5e1;
}
.page-hero .breadcrumb {
  --bs-breadcrumb-divider-color: #64748b;
  margin-bottom: 1.5rem;
}
.page-hero .breadcrumb-item a {
  color: #cbd5e1;
  text-decoration: none;
}
.page-hero .breadcrumb-item a:hover {
  color: var(--main-ink);
}
.page-hero .breadcrumb-item.active {
  color: var(--main-ink);
}

.section-title {
  font-size: 2rem;
}

.network-section {
  max-width: 800px;
  padding-top: 2rem;
  border-top: 1px solid #e2e8f0;
}

.network-image {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 8 / 5;
  border: 1px solid #e2e8f0;
  border-top: 3px solid var(--main);
  background: #faf9f7;
  padding: 2rem;
}
.network-image.has-image {
  display: block;
  aspect-ratio: auto;
  padding: 0;
  background: white;
}
.network-image img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 420px;
  object-fit: contain;
}
.network-image i {
  font-size: 4rem;
  color: var(--main-ink);
}
</style>
