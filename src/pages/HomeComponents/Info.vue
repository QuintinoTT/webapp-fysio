<script>
import { useFlyInAnimation } from "@/data/scripts.js";

export default {
  setup() {
    useFlyInAnimation()
  },
  data() {
    return {
      info: [
        {text: 'Binnen 1 week een afspraak (ook in de avond)'},
        {text: 'High-end oefenzaal voor optimale revalidatie'},
        {text: 'Contracten met alle Nederlandse zorgverzekeraars'}
      ]
    }
  }
}
</script>
<template>
  <article id="info" class="dark-info-section">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 mb-5 mb-lg-0">
          <h2 class="section-title mb-4">GEEN PLEISTERS PLAKKEN, <br><span class="text-main">MAAR OORZAKEN AANPAKKEN.</span></h2>
          <p class="mb-4" style="color: #cbd5e1; font-size: 1.1rem; line-height: 1.7;">
            Bij Performance Fysio Twente geloof ik niet in eindeloze massages zonder resultaat. Ik analyseer de oorzaak van uw klacht, maak een strak plan en werk actief aan je herstel. Zodat jij je doelen kunt behalen.
          </p>

          <div v-for="(data, i) in info" :key="i" class="check-item anim-fly-right" :style="{ '--delay': `${i * 0.25}s` }">
            <i class="bi bi-check2-square"></i>
            <span>{{data.text}}</span>
          </div>
          <RouterLink to="/contact" class="btn btn-brand mt-4">Word Weer Fit</RouterLink>
        </div>

        <div class="col-lg-5 offset-lg-1">
          <div class="image-frame">
            <img class="img-fluid section-image" src="../../assets/fysio_1_trimmed.jpeg" alt="foto van fysiotherapeut">
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
<style scoped>
.dark-info-section {
  background-color: var(--brand-dark);
  color: white;
  padding: 5rem 0;
}
.dark-info-section h2 {
  color: white;
}

.section-image {
  max-height: 120%;
  width: 80%;
  object-fit: cover;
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
}
</style>