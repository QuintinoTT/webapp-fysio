<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t, tm } = useI18n()

const behandelingen = computed(() =>
    tm('treatments.behandelingen').map(item => ({
      icon: item.icon,
      behandeling: item.behandeling,
      omschrijving: item.omschrijving,
      slug: item.slug
    }))
)
</script>

<template>
  <section class="treatment-hero">
    <div class="container py-5">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item">
            <RouterLink to="/">Home</RouterLink>
          </li>
          <li class="breadcrumb-item active" aria-current="page">
            {{ t('behandelingenOverzicht.title') }}
          </li>
        </ol>
      </nav>
      <h1>{{ t('behandelingenOverzicht.title') }}</h1>
      <p class="lead mb-0" style="max-width: 640px;">{{ t('behandelingenOverzicht.subtitle') }}</p>
    </div>
  </section>

  <section class="py-5">
    <div class="container">
      <div class="mb-5" style="max-width: 800px;">
        <p
            class="fs-5"
            v-for="(paragraph, i) in tm('behandelingenOverzicht.intro')"
            :key="i"
        >
          {{ paragraph }}
        </p>
      </div>

      <div class="row g-4">
        <div
            class="col-md-6 col-lg-3"
            v-for="item in behandelingen"
            :key="item.slug"
        >
          <RouterLink :to="`/behandelingen/${item.slug}`" class="service-link">
            <div class="service-card h-100">
              <i :class="['bi', item.icon, 'service-icon']" aria-hidden="true"></i>
              <h2 class="service-title">{{ item.behandeling }}</h2>
              <p class="mb-3">{{ item.omschrijving }}</p>
              <span class="read-more">
                {{ t('behandelingenOverzicht.readMore') }}
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <section class="py-5 text-center">
    <div class="container">
      <h2>{{ t('behandelingenOverzicht.cta.title') }}</h2>
      <p class="mx-auto mb-4" style="max-width: 560px;">
        {{ t('behandelingenOverzicht.cta.text') }}
      </p>

      <div class="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mx-auto"
           style="max-width: 750px;">
        <RouterLink to="/contact" class="btn btn-brand flex-fill py-3">
          {{ t('behandelingenOverzicht.cta.button') }}
        </RouterLink>
        <span class="fw-semibold text-nowrap" style="text-transform: uppercase; font-weight: bold;">
          -- {{ t('behandelingenOverzicht.detailText.of') }} --
        </span>
        <a href="tel:+31627500183" class="btn btn-brand flex-fill py-3">
          <i class="bi bi-telephone-fill me-2" aria-hidden="true"></i>
          {{ t('behandelingenOverzicht.detailText.bel') }}
          {{ t('common.siteData.phone') }}
        </a>
      </div>
    </div>
  </section>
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

.read-more {
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--main-ink);
}

@media (prefers-reduced-motion: reduce) {
  .service-card,
  .service-card::before { transition: none; }
  .service-card:hover,
  .service-card:hover:active { transform: none; }
}
</style>
