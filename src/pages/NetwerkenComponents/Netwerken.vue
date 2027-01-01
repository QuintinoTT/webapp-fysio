<script setup>
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import RichText from '@/pages/BlogComponents/RichText.vue'

const { t } = useI18n()

const images = import.meta.glob('../../assets/img/netwerken/*.{webp,jpg,jpeg,png,svg}', { eager: true, import: 'default' })
const imageFor = (id) => Object.entries(images).find(([path]) => path.split('/').pop().split('.')[0] === id)?.[1] ?? null
</script>

<template>
  <section class="page-hero">
    <div class="container py-5">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item">
            <RouterLink :to="{ name: 'home' }">Home</RouterLink>
          </li>
          <li class="breadcrumb-item active" aria-current="page">{{ t('netwerken.title') }}</li>
        </ol>
      </nav>
      <h1>{{ t('netwerken.title') }}</h1>
      <p class="lead mb-0" style="max-width: 640px;">{{ t('netwerken.subtitle') }}</p>
    </div>
  </section>

  <section class="py-5">
    <div class="container">
      <p class="fs-5 mb-0" style="max-width: 800px;">{{ t('netwerken.intro') }}</p>
    </div>
  </section>

  <section v-for="(network, i) in site.networks" :key="network.id" :id="network.id" class="pb-5">
    <div class="container">
      <div class="row align-items-center gy-4 gx-lg-5">
        <div class="col-lg-5" :class="{ 'order-lg-2': i % 2 }">
          <div class="network-image" :class="{ 'has-image': imageFor(network.id) }">
            <img
                v-if="imageFor(network.id)"
                :src="imageFor(network.id)"
                :alt="t('netwerken.imageAlt', { name: network.name })"
                width="800"
                height="500"
                loading="lazy"
                decoding="async"
            />
            <i v-else class="bi bi-card-image" aria-hidden="true"></i>
          </div>
        </div>
        <div class="col-lg-7">
          <h2 class="section-title mb-4">{{ t(`netwerken.networks.${network.id}.title`) }}</h2>
          <p class="fs-5">
            <RichText :text="t(`netwerken.networks.${network.id}.paragraphs.0`)" />
          </p>
          <div class="network-actions">
            <RouterLink
                :to="{ name: 'netwerk', params: { slug: network.id } }"
                class="btn btn-brand"
                :aria-label="t('netwerken.moreLabel', { name: network.name })"
            >
              {{ t('netwerken.more') }}
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </RouterLink>
            <a
                :href="network.url"
                class="btn btn-outline-brand"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="t('netwerken.toSiteLabel', { name: network.name })"
            >
              {{ t('netwerken.toSite') }}
              <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="pb-5">
    <div class="container">
      <h2 class="section-title mb-4">{{ t('netwerken.links') }}</h2>
      <ul class="partner-links">
        <li v-for="link in site.partnerLinks" :key="link.url">
          <a :href="link.url" class="btn btn-outline-brand" target="_blank" rel="noopener noreferrer">
            {{ link.name }}
            <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
          </a>
        </li>
      </ul>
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

.network-actions {
  display: flex;
  gap: 1rem;
}
.network-actions .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  white-space: nowrap;
}

.partner-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.partner-links .btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

@media (max-width: 991.98px) {
  .partner-links {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 575.98px) {
  .network-actions {
    gap: 0.5rem;
  }
  .network-actions .btn {
    flex: 1 1 0;
    min-width: 0;
    padding: 0.7rem 0.5rem;
    font-size: 0.8rem;
    letter-spacing: 0.5px;
  }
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
