<template>
  <header class="hero-section" id="hero">
    <div class="container hero-content">
      <div class="row">
        <div class="col-lg-7 col-xl-6">
          <div class="d-inline-block bg-main text-white px-3 py-1 fw-bold mb-4 text-uppercase" style="letter-spacing: 2px; font-size: 0.8rem;">
            #1 Sportfysiotherapie in Enschede
          </div>
          <h1>DOMINEER<br><span class="text-main">JOUW</span> HERSTEL.</h1>
          <p>Geen standaard behandelingen. Wij bieden resultaatgerichte fysiotherapie en sportrevalidatie voor de actieve mens. Kom sterker terug dan ooit.</p>
          <div class="d-flex gap-3 flex-wrap mt-4">
            <RouterLink to="/contact" class="btn btn-brand">Start Je Herstel</RouterLink>
            <RouterLink to="#behandelingen" class="btn btn-outline-brand" style="border-color: white; color: white;">Bekijk Aanpak</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
<style>
.hero-section {
  background: linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.8) 100%),
  url('@/assets/logoPFT.png') center/cover no-repeat;
  min-height: 85vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}


.hero-section::before {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  width: 50%;
  height: 100%;
  background-color: var(--main);
  clip-path: polygon(100% 0, 100% 100%, 20% 100%);
  opacity: 0.85;
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-section h1 {
  color: white;
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.5rem;
}
.hero-section p {
  color: #e2e8f0;
  font-size: 1.1rem;
  max-width: 500px;
  margin-bottom: 2rem;
  font-weight: 300;
}

</style>