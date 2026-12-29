<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NotFound from '@/pages/GeneralComponents/NotFound.vue'
import AuthorCard from '@/pages/GeneralComponents/AuthorCard.vue'
import RichText from '@/pages/BlogComponents/RichText.vue'
import site from '@/data/site.json'
import { getKlacht, getTreatment, posts } from '@/content.js'

const route = useRoute()
const { t, locale } = useI18n()

const klacht = computed(() => getKlacht(route.params.slug, locale.value))
const treatments = computed(() => (klacht.value?.treatments ?? []).map((slug) => getTreatment(slug, locale.value)))
const relatedPosts = computed(() => (klacht.value?.posts ?? []).map((slug) => posts.find((p) => p.slug === slug)))
const imageError = ref(false)

watch(() => route.params.slug, () => { imageError.value = false })
</script>

<template>
  <div v-if="klacht">
    <section class="klacht-hero">
      <div class="container py-5">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <RouterLink :to="{ name: 'home' }">Home</RouterLink>
            </li>
            <li class="breadcrumb-item">
              <RouterLink :to="{ name: 'klachten' }">{{ t('klachten.title') }}</RouterLink>
            </li>
            <li class="breadcrumb-item active" aria-current="page">
              {{ klacht.hero.title }}
            </li>
          </ol>
        </nav>
        <h1>{{ klacht.hero.title }}</h1>
        <p class="lead" style="max-width: 640px;">{{ klacht.hero.subtitle }}</p>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <h2 class="section-title mb-4">{{ klacht.intro.title }}</h2>
        <div style="max-width: 800px;">
          <p
              class="fs-5"
              v-for="(paragraph, i) in klacht.intro.paragraphs"
              :key="i"
          >
            <RichText :text="paragraph" />
          </p>
        </div>
      </div>
    </section>

    <section class="dark-info-section">
      <div class="container">
        <div class="row align-items-center gy-5 gx-lg-5">
          <div class="col-lg-6 order-lg-2">
            <div class="image-frame">
              <img
                  v-if="klacht.imageSrc && !imageError"
                  :src="klacht.imageSrc"
                  :alt="klacht.image.alt"
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  class="section-image"
                  @error="imageError = true"
              />
              <div v-else class="image-fallback">
                <i class="bi bi-card-image"></i>
              </div>
            </div>
          </div>
          <div class="col-lg-6 order-lg-1">
            <h2>{{ klacht.recognize.title }}</h2>
            <p class="recognize-text">{{ klacht.recognize.text }}</p>
            <div
                class="check-item"
                v-for="(item, i) in klacht.recognize.items"
                :key="i"
            >
              <i class="bi bi-check2" aria-hidden="true"></i>
              <span>{{ item }}</span>
            </div>
            <p class="recognize-note mb-0">{{ klacht.recognize.note }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <h2 class="section-title mb-4">{{ klacht.causes.title }}</h2>
        <p class="fs-5 mb-4" style="max-width: 800px;">{{ klacht.causes.text }}</p>
        <div class="row g-4">
          <div class="col-md-6" v-for="(cause, i) in klacht.causes.items" :key="i">
            <div class="cause-card h-100">
              <h3 class="cause-title">{{ cause.title }}</h3>
              <p class="mb-0"><RichText :text="cause.text" /></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="pb-5">
      <div class="container">
        <h2 class="section-title mb-4">{{ t('klachten.detailText.treatments') }}</h2>
        <div class="row g-4">
          <div class="col-md-6 col-xl-3" v-for="item in treatments" :key="item.slug">
            <RouterLink :to="{ name: 'behandeling', params: { slug: item.slug } }" class="service-link">
              <div class="service-card h-100">
                <i :class="['bi', item.icon, 'service-icon']" aria-hidden="true"></i>
                <h3 class="service-title">{{ item.card.title.replaceAll('/', '/\u200b') }}</h3>
                <p class="mb-0">{{ item.card.description }}</p>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="pb-5">
      <div class="container">
        <AuthorCard class="related-posts mx-auto" />
      </div>
    </section>

    <section v-if="relatedPosts.length" class="pb-5">
      <div class="container">
        <div class="related-posts mx-auto">
          <h2 class="related-title mb-3">{{ t('klachten.detailText.blog') }}</h2>
          <ul class="list-unstyled mb-0">
            <li v-for="p in relatedPosts" :key="p.slug">
              <RouterLink :to="{ name: 'blogpost', params: { slug: p.slug } }" class="related-link" lang="nl">
                <i class="bi bi-journal-text" aria-hidden="true"></i>
                <span>{{ p.title }}</span>
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="py-5 text-center">
      <div class="container">
        <h2>{{ klacht.cta.title }}</h2>
        <p class="mx-auto mb-4" style="max-width: 560px;">
          {{ klacht.cta.text }}
        </p>

        <div class="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mx-auto"
             style="max-width: 750px;">
          <RouterLink :to="{ name: 'contact' }" class="btn btn-brand flex-fill py-3">
            {{ klacht.cta.button }}
          </RouterLink>
          <span class="fw-semibold text-nowrap" style="text-transform: uppercase; font-weight: bold;">
        -- {{ t(`behandelingen.detailText.of`) }} --
          </span>
          <a :href="`tel:${site.phoneIntl}`" class="btn btn-brand flex-fill py-3">
            <i class="bi bi-telephone-fill me-2" aria-hidden="true"></i>
            {{ t(`behandelingen.detailText.bel`) }}
            {{ site.phone }}
          </a>

        </div>
      </div>
    </section>
  </div>
  <NotFound v-else />
</template>


<style scoped>
.klacht-hero {
  background-color: var(--brand-dark);
  color: white;
  overflow: clip;
}
.klacht-hero h1 {
  color: white;
}
.klacht-hero .lead {
  color: #cbd5e1;
}
.klacht-hero .breadcrumb {
  --bs-breadcrumb-divider-color: #64748b;
  margin-bottom: 1.5rem;
}
.klacht-hero .breadcrumb-item a {
  color: #cbd5e1;
  text-decoration: none;
}
.klacht-hero .breadcrumb-item a:hover {
  color: var(--main-ink);
}
.klacht-hero .breadcrumb-item.active {
  color: var(--main-ink);
}

.section-title {
  font-size: 2rem;
}

.dark-info-section {
  background-color: var(--brand-dark);
  color: white;
  padding: 5rem 0;
}
.dark-info-section h2 {
  color: white;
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
  flex-shrink: 0;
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

.section-image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.image-fallback {
  width: 100%;
  aspect-ratio: 4 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px dashed rgba(255, 255, 255, 0.25);
}
.image-fallback i {
  font-size: 4rem;
  color: var(--main-ink);
}

.service-link {
  display: block;
  height: 100%;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.service-link:focus-visible {
  outline: none;
}
.service-link:focus-visible .service-card {
  outline: 3px solid var(--main-ink);
  outline-offset: 2px;
}

.service-card {
  background: white;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  height: 100%;
  transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
  position: relative;
  overflow: hidden;
  color: var(--brand-dark);
}

.service-card .service-title {
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 4px; height: 100%;
  background-color: var(--main);
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.3s ease;
}
@media (hover: hover) {
  .service-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  }
  .service-card:hover::before { transform: scaleY(1); }
  .service-card:hover:active { transform: translateY(-5px) scale(0.97); }
}
.service-link:focus-visible .service-card::before { transform: scaleY(1); }

.service-icon {
  font-size: 2.5rem;
  color: var(--main-ink);
  margin-bottom: 1.5rem;
}

.related-posts {
  max-width: 760px;
}
.related-title {
  font-size: 1.4rem;
}
.related-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 1.25rem;
  margin-bottom: 0.75rem;
  border: 1px solid #e2e8f0;
  color: var(--brand-dark);
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s;
}
.related-link:hover {
  border-color: var(--main);
  color: var(--main-ink);
}
.related-link i {
  color: var(--main-ink);
  font-size: 1.25rem;
  flex-shrink: 0;
}
.related-link .bi-arrow-right {
  margin-left: auto;
}

.recognize-text {
  color: #cbd5e1;
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}
.recognize-note {
  color: #cbd5e1;
  margin-top: 1.5rem;
}

.cause-card {
  padding: 1.75rem;
  border: 1px solid #e2e8f0;
  border-top: 3px solid var(--main);
  background: white;
}
.cause-title {
  font-size: 1.2rem;
  margin-bottom: 0.75rem;
}

.approach-callout {
  max-width: 800px;
  padding: 2rem 2.5rem;
  border-left: 4px solid var(--main);
  background-color: #faf9f7;
}
</style>