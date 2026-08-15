<script setup>
import { computed, watchEffect, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const { t, te, tm } = useI18n()

const slug = computed(() => route.params.slug)

const exists = computed(() => te(`${slug.value}.meta.title`))

const images = import.meta.glob('/src/assets/*.jpg', { eager: true, import: 'default' })

const imageSrc = computed(() => images[`/src/assets/${slug.value}.jpg`] ?? null)

const imageError = ref(false)

watch(slug, () => { imageError.value = false })

watchEffect(() => {
  if (!exists.value) return

  document.title = t(`${slug.value}.meta.title`)

  let metaDescriptionTag = document.querySelector('meta[name="description"]')
  if (!metaDescriptionTag) {
    metaDescriptionTag = document.createElement('meta')
    metaDescriptionTag.setAttribute('name', 'description')
    document.head.appendChild(metaDescriptionTag)
  }
  metaDescriptionTag.setAttribute('content', t(`${slug.value}.meta.description`))
})

watchEffect(() => {
  if (!exists.value) return

  document.title = t(`${slug.value}.meta.title`)

  let metaDescriptionTag = document.querySelector('meta[name="description"]')
  if (!metaDescriptionTag) {
    metaDescriptionTag = document.createElement('meta')
    metaDescriptionTag.setAttribute('name', 'description')
    document.head.appendChild(metaDescriptionTag)
  }
  metaDescriptionTag.setAttribute('content', t(`${slug.value}.meta.description`))
})
</script>

<template>
  <div v-if="exists">
    <section class="treatment-hero anim-fly-left is-visible">
      <div class="container py-5">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/">Home</router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link to="/behandelingen">{{ t('behandelingenOverzicht.title') }}</router-link>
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
        <div class="row align-items-center g-5">
          <div class="col-lg-6 order-lg-2">
            <div class="image-frame">
              <img
                  v-if="!imageError"
                  :src="imageSrc"
                  :alt="t(`${slug}.image.alt`)"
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
              <i class="bi bi-check2"></i>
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
        <p class="mx-auto mb-4" style="max-width: 560px;">{{ t(`${slug}.cta.text`) }}</p>
        <router-link to="/contact" class="btn btn-brand">
          {{ t(`${slug}.cta.button`) }}
        </router-link>
      </div>
    </section>
  </div>

  <div v-else class="container py-5 text-center">
    <h1>{{ t('behandelingenOverzicht.notFound.title') }}</h1>
    <p>{{ t('behandelingenOverzicht.notFound.text') }}</p>
    <router-link to="/behandelingen" class="btn btn-outline-brand mt-3">
      {{ t('behandelingenOverzicht.notFound.back') }}
    </router-link>
  </div>
</template>


<style scoped>
.treatment-hero {
  background-color: var(--brand-dark);
  color: white;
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
  color: var(--main);
}
.treatment-hero .breadcrumb-item.active {
  color: var(--main);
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
  color: var(--main);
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
  color: var(--main);
}

.approach-callout {
  max-width: 760px;
  padding: 2rem 2.5rem;
  border-left: 4px solid var(--main);
  background-color: #faf9f7;
}
</style>