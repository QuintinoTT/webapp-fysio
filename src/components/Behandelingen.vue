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
      <div class="col-md-6 col-lg-4">
        <div class="service-card">
          <i class="bi bi-activity service-icon"></i>
          <h5>Sportfysiotherapie</h5>
          <p>Specifiek gericht op sporters. Analyse van bewegingspatronen, sportspecifieke revalidatie en return-to-play protocollen.</p>
          <small class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase">Lees meer <i class="bi bi-arrow-right text-main"></i></small>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="service-card">
          <i class="bi bi-person-arms-up service-icon"></i>
          <h5>Manuele Therapie</h5>
          <p>Effectieve behandeling voor complexe gewricht- en wervelkolomklachten. Direct meer bewegingsvrijheid en minder pijn.</p>
          <small class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase">Lees meer <i class="bi bi-arrow-right text-main"></i></small>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="service-card">
          <i class="bi bi-lightning-charge service-icon"></i>
          <h5>Dry Needling</h5>
          <p>Snelle en uiterst effectieve methode voor het uitschakelen van spierverhardingen (trigger points) die pijn uitstralen.</p>
          <small class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase">Lees meer <i class="bi bi-arrow-right text-main"></i></small>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="service-card">
          <i class="bi bi-heart-pulse service-icon"></i>
          <h5>Post-OP Revalidatie</h5>
          <p>Intensieve begeleiding na operaties zoals een nieuwe knie, heup of kruisbandreconstructie voor maximaal resultaat.</p>
          <small class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase">Lees meer <i class="bi bi-arrow-right text-main"></i></small>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="service-card">
          <i class="bi bi-bandaid service-icon"></i>
          <h5>Medical Taping</h5>
          <p>Ondersteuning van spieren en gewrichten zonder bewegingsvrijheid te beperken. Ideaal tijdens sportwedstrijden.</p>
          <small class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase">Lees meer <i class="bi bi-arrow-right text-main"></i></small>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="service-card">
          <i class="bi bi-graph-up-arrow service-icon"></i>
          <h5>Echografie</h5>
          <p>Nauwkeurige diagnostiek van pezen, spieren en gewrichten om direct de juiste behandelstrategie te bepalen.</p>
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

.section-subtitle {
  font-size: 1.1rem;
  color: var(--brand-dark);
  margin-bottom: 3rem;
  font-weight: 300;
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