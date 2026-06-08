<script>
import { behandelingen } from "@/data/behandelingen";
export default {
  data() {
    return {
      name: "Behandelingen",
      behandelingen
    };
  }
};
</script>
<template>
  <section class="py-5 my-4">
  <div class="container">
    <div class="row mb-5">
      <div class="col-lg-8">
        <h2 class="section-title">Onze<span>Expertise</span></h2>
        <p class="section-sub-title">Van acute sportblessures tot chronische klachten. Wij gebruiken de nieuwste methoden om jou zo snel mogelijk weer in beweging te krijgen.</p>
      </div>
    </div>

    <div class="row g-4">
      <div v-for="item in behandelingen" class="col-md-6 col-lg-4">
        <div class="service-card">
          <i :class="item.icon + ' service-icon'"></i>
          <h5>{{item.behandeling}}</h5>
          <p>{{item.omschrijving}}</p>
          <small class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase">Lees meer <i class="bi bi-arrow-right text-main"></i></small>
          </div>
        </div>
    </div>
  </div>
</section>
</template>
<style>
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