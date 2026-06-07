<template>
  <article class="dark-info-section">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 mb-5 mb-lg-0">
          <h2 class="section-title mb-4">GEEN PLEISTERS PLAKKEN, <br><span class="text-main">MAAR OORZAKEN AANPAKKEN.</span></h2>
          <p class="mb-4" style="color: #cbd5e1; font-size: 1.1rem; line-height: 1.7;">
            Bij Performance Fysio Twente geloven we niet in eindeloze massages zonder resultaat. We analyseren de oorzaak van je klacht, maken een strak plan en werken actief aan je herstel. Zodat jij je doelen kunt behalen.
          </p>

          <div class="check-item">
            <i class="bi bi-check2-square"></i>
            <span>Binnen 24 uur een afspraak (ook in de avond)</span>
          </div>
          <div class="check-item">
            <i class="bi bi-check2-square"></i>
            <span>Geavanceerde test- en meetapparatuur</span>
          </div>
          <div class="check-item">
            <i class="bi bi-check2-square"></i>
            <span>High-end oefenzaal voor optimale revalidatie</span>
          </div>
          <div class="check-item">
            <i class="bi bi-check2-square"></i>
            <span>Contracten met alle Nederlandse zorgverzekeraars</span>
          </div>
          <RouterLink to="/contact" class="btn btn-brand mt-4">Word Weer Fit</RouterLink>
        </div>

        <div class="col-lg-5 offset-lg-1">
          <img class="position-relative" src="@/assets/logoPFT.png" alt="foto van fysiotherapeut">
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

.info-row {
  display: flex;
  gap: .9rem;
  margin-bottom: 1.1rem;
  align-items: flex-start;
}

.info-icon {
  font-size: 1.1rem;
  color: var(--main);
  flex-shrink: 0;
  margin-top: .1rem;

}
.info-lbl {
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mid);
}

.info-val {
  font-size: .9rem;
  font-weight: 700;
  color: var(--background);
}

.info-val a {
  color: var(--background);
  text-decoration: none;
}

.info-val a:hover {
  color: var(--main);
}
</style>