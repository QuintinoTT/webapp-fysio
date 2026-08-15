<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { t, tm } = useI18n()

const behandelingen = computed(() =>
    tm('treatments.behandelingen').map(item => ({
      icon: item.icon,
      behandeling: item.behandeling,
      omschrijving: item.omschrijving,
      slug: item.slug,
    }))
)

</script>
<template>
  <section class="page-hero anim-fly-left is-visible">
    <div class="container py-5 text-center">
      <h1>{{ t('behandelingenOverzicht.title') }}</h1>
      <p class="lead mx-auto" style="max-width: 640px;">
        {{ t('behandelingenOverzicht.subtitle') }}
      </p>
    </div>
  </section>

  <section id="behandelingen" class="py-5">
    <div class="container">
      <div class="row g-4">
        <div
            class="col-md-6 col-lg-4"
            v-for="item in behandelingen"
            :key="item.behandeling"
        >
          <RouterLink :to="`/behandelingen/${item.slug}`" class="card-link">
            <div class="service-card h-100">
              <i :class="['bi', item.icon, 'service-icon']"></i>
              <h5>{{ t(`${item.behandeling}`) }}</h5>
              <p class="mb-3">{{ t(`${item.omschrijving}`) }}</p>
              <span class="read-more">
                {{ t('behandelingenOverzicht.readMore') }}
                <i class="bi bi-arrow-right"></i>
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.page-hero {
  background-color: var(--brand-dark);
  color: white;
  padding: 3rem 0;
}
.page-hero h1 {
  color: white;
}
.page-hero .lead {
  color: #cbd5e1;
}

.card-link {
  text-decoration: none;
  display: block;
  height: 100%;
  color: var(--brand-dark);
}

.service-card {
  background: white;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  border-radius: 0;
  height: 100%;
  transition: transform 0.3s, box-shadow 0.3s;
  position: relative;
  overflow: hidden;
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
.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
.service-card:hover::before { transform: scaleY(1); }

.service-icon {
  font-size: 2.5rem;
  color: var(--main);
  margin-bottom: 1.5rem;
  display: block;
}

.read-more {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--main);
}
.card-link:hover .read-more i {
  transform: translateX(4px);
}
.read-more i {
  display: inline-block;
  transition: transform 0.2s ease;
}
</style>