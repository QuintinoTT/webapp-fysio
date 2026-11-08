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
  <section id="behandelingen" class="py-5 my-4">
    <div class="container">
      <div class="row mb-5">
        <div class="col-lg-8">
          <h2 class="section-title">
            {{ t('home.behandelingen.titlePre') }} <span>{{ t('home.behandelingen.titleHighlight') }}</span>
          </h2>
        </div>
      </div>

      <div class="row g-4">
        <div
            class="col-md-6 col-lg-3"
            v-for="item in behandelingen"
            :key="item.behandeling"
        >
          <RouterLink :to="`/behandelingen/${item.slug}`" class="service-link">
            <div class="service-card h-100">
              <i :class="['bi', item.icon, 'service-icon']" aria-hidden="true"></i>
              <h3 class="service-title">{{ item.behandeling }}</h3>
              <p class="mb-3">{{ item.omschrijving }}</p>
              <span class="read-more">
                {{ t('treatments.readMore') }}
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#behandelingen {
  overflow: hidden;
}

.section-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.section-title span {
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
  border-radius: 0;
  height: 100%;
  transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
  position: relative;
  overflow: hidden;
  color: var(--brand-dark);
  text-decoration: none;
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
/* Press feedback (.service-card:active) lives in the global stylesheet. */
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
  .service-card:hover:active,
  .service-card:active { transform: none; }
}
</style>