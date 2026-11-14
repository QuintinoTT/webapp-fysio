<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NotFound from '@/pages/GeneralComponents/NotFound.vue'

const route = useRoute()
const { t, te, tm } = useI18n()

const slug = computed(() => route.params.slug)

const exists = computed(() => te(`${slug.value}.meta.title`))

const images = import.meta.glob('/src/assets/img/*.webp', { eager: true, import: 'default' })

const imageSrc = computed(() => images[`/src/assets/img/${slug.value}.webp`] ?? null)
const imageError = ref(false)

watch(slug, () => { imageError.value = false })
</script>

<template>
  <div v-if="exists">
    <section class="treatment-hero">
      <div class="container py-5">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <RouterLink to="/">Home</RouterLink>
            </li>
            <li class="breadcrumb-item">
              <RouterLink to="/#behandelingen">{{ t('behandelingenOverzicht.title') }}</RouterLink>
            </li>
            <li class="breadcrumb-item active" aria-current="page">
              {{ t(`${slug}.hero.title`) }}
            </li>
          </ol>
        </nav>
        <h1>{{ t(`${slug}.hero.title`) }}</h1>
        <p class="lead" style="max-width: 640px;">{{ t(`${slug}.hero.subtitle`) }}</p>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <h2 class="section-title mb-4">{{ t(`${slug}.intro.title`) }}</h2>
        <div style="max-width: 800px;">
          <p
              class="fs-5"
              v-for="(paragraph, i) in tm(`${slug}.intro.paragraphs`)"
              :key="i"
          >
            {{ paragraph }}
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
                  v-if="imageSrc && !imageError"
                  :src="imageSrc"
                  :alt="t(`${slug}.image.alt`)"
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
            <h2>{{ t(`${slug}.indications.title`) }}</h2>
            <div
                class="check-item"
                v-for="(item, i) in tm(`${slug}.indications.items`)"
                :key="i"
            >
              <i class="bi bi-check2" aria-hidden="true"></i>
              <span>{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="approach-callout mx-auto">
          <p class="mb-0 fs-5">{{ t(`${slug}.approach.text`) }}</p>
        </div>
      </div>
    </section>

    <section class="py-5 text-center">
      <div class="container">
        <h2>{{ t(`${slug}.cta.title`) }}</h2>
        <p class="mx-auto mb-4" style="max-width: 560px;">
          {{ t(`${slug}.cta.text`) }}
        </p>

        <div class="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mx-auto"
             style="max-width: 750px;">
          <RouterLink to="/contact" class="btn btn-brand flex-fill py-3">
            {{ t(`${slug}.cta.button`) }}
          </RouterLink>
          <span class="fw-semibold text-nowrap" style="text-transform: uppercase; font-weight: bold;">
        -- {{ t(`behandelingenOverzicht.detailText.of`) }} --
          </span>
          <a href="tel:+31627500183" class="btn btn-brand flex-fill py-3">
            <i class="bi bi-telephone-fill me-2" aria-hidden="true"></i>
            {{ t(`behandelingenOverzicht.detailText.bel`) }}
            {{ t(`common.siteData.phone`) }}
          </a>

        </div>
      </div>
    </section>
  </div>
  <NotFound v-else />
</template>


<style scoped>
.treatment-hero {
  background-color: var(--brand-dark);
  color: white;
  overflow: clip;
}
.treatment-hero h1 {
  color: white;
}
.treatment-hero .lead {
  color: #cbd5e1;
}
.treatment-hero .breadcrumb {
  --bs-breadcrumb-divider-color: #64748b;
  margin-bottom: 1.5rem;
}
.treatment-hero .breadcrumb-item a {
  color: #cbd5e1;
  text-decoration: none;
}
.treatment-hero .breadcrumb-item a:hover {
  color: var(--main-ink);
}
.treatment-hero .breadcrumb-item.active {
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

.approach-callout {
  max-width: 760px;
  padding: 2rem 2.5rem;
  border-left: 4px solid var(--main);
  background-color: #faf9f7;
}
</style>