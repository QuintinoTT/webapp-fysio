<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { behandelingen as behandelingenData } from "@/data/behandelingen.js"
import { useFlyInAnimation } from "@/data/scripts.js"

useFlyInAnimation()

const { t, tm } = useI18n()

const behandelingen = computed(() =>
    tm('home.behandelingen.items').map((item, i) => ({
      icon: behandelingenData[i].icon,
      behandeling: item.behandeling,
      omschrijving: item.omschrijving,
    }))
)
</script>

<template>
  <section id="behandelingen" class="py-5 my-4">
    <div class="container">
      <div class="row mb-5">
        <div class="col-lg-8">
          <h2 class="section-title">
            {{ t('home.behandelingen.titlePre') }}<span>{{ t('home.behandelingen.titleHighlight') }}</span>
          </h2>
        </div>
      </div>

      <div class="row g-4">
        <div v-for="(item, i) in behandelingen" :key="i" class="col-md-6 col-lg-4">
          <div class="service-card" :class="i >= 3 ? 'anim-fly-right' : 'anim-fly-left'" :style="{ '--delay': 0.2 + 's' }">
            <i class="service-icon" :class="item.icon"></i>
            <h5>{{ item.behandeling }}</h5>
            <p>{{ item.omschrijving }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
#behandelingen {
  overflow: hidden;
}

.section-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.section-title span {
  color: var(--main);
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
}
</style>