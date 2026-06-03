<script>
export default {
  name: 'Design3',
  mounted() {
    if (!document.getElementById('bootstrap-js-d3')) {
      const script = document.createElement('script');
      script.id = 'bootstrap-js-d3';
      script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js';
      document.body.appendChild(script);
    }
  }
};
</script>

<template>
  <div>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500;0,700;0,900&family=Roboto:wght@300;400;500&display=swap" rel="stylesheet" />

    <!-- Top Info Bar -->
    <div class="d3-top-bar d-none d-lg-block">
      <div class="container d-flex justify-content-between align-items-center">
        <div>
          <i class="bi bi-geo-alt-fill me-2 d3-text-orange"></i> Boulevard 1945 2, 7511 AE Enschede
        </div>
        <div class="d-flex gap-4">
          <a href="tel:0531234567"><i class="bi bi-telephone-fill me-2 d3-text-orange"></i> 053 - 123 45 67</a>
          <a href="mailto:info@performancefysiotwente.nl"><i class="bi bi-envelope-fill me-2 d3-text-orange"></i> info@performancefysiotwente.nl</a>
        </div>
      </div>
    </div>

    <!-- Navbar -->
    <nav class="d3-navbar navbar navbar-expand-lg sticky-top">
      <div class="container">
        <a class="d3-navbar-brand" href="#">
          PERFORMANCE<span>FYSIO</span>
        </a>
        <button class="navbar-toggler rounded-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavD3" aria-controls="mainNavD3" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNavD3">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
            <li class="nav-item"><a class="d3-nav-link" href="#">Home</a></li>
            <li class="nav-item"><a class="d3-nav-link" href="#">Behandelingen</a></li>
            <li class="nav-item"><a class="d3-nav-link" href="#">Sportrevalidatie</a></li>
            <li class="nav-item"><a class="d3-nav-link" href="#">Ons Team</a></li>
            <li class="nav-item"><a class="d3-nav-link" href="#">Tarieven</a></li>
            <li class="nav-item"><a class="d3-nav-link" href="#">Contact</a></li>
          </ul>
          <a href="#" class="d3-btn-brand">Maak Afspraak</a>
        </div>
      </div>
    </nav>

    <!-- Hero -->
    <header class="d3-hero-section">
      <div class="container d3-hero-content">
        <div class="row">
          <div class="col-lg-7 col-xl-6">
            <div class="d-inline-block d3-bg-orange text-white px-3 py-1 fw-bold mb-4 text-uppercase" style="letter-spacing: 2px; font-size: 0.8rem;">
              #1 Sportfysiotherapie in Enschede
            </div>
            <h1>DOMINEER<br><span class="d3-text-orange">JOUW</span> HERSTEL.</h1>
            <p>Geen standaard behandelingen. Wij bieden resultaatgerichte fysiotherapie en sportrevalidatie voor de actieve mens. Kom sterker terug dan ooit.</p>
            <div class="d-flex gap-3 flex-wrap mt-4">
              <a href="#" class="d3-btn-brand">Start Je Herstel</a>
              <a href="#" class="d3-btn-outline-brand" style="border-color: white; color: white;">Bekijk Aanpak</a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Services -->
    <section class="py-5 my-4">
      <div class="container">
        <div class="row mb-5">
          <div class="col-lg-8">
            <h2 class="d3-section-title">Onze <span>Expertise</span></h2>
            <p class="d3-section-subtitle">Van acute sportblessures tot chronische klachten. Wij gebruiken de nieuwste methoden om jou zo snel mogelijk weer in beweging te krijgen.</p>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4">
            <div class="d3-service-card">
              <i class="bi bi-activity d3-service-icon"></i>
              <h5>Sportfysiotherapie</h5>
              <p>Specifiek gericht op sporters. Analyse van bewegingspatronen, sportspecifieke revalidatie en return-to-play protocollen.</p>
              <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right d3-text-orange"></i></a>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="d3-service-card">
              <i class="bi bi-person-arms-up d3-service-icon"></i>
              <h5>Manuele Therapie</h5>
              <p>Effectieve behandeling voor complexe gewrichts- en wervelkolomklachten. Direct meer bewegingsvrijheid en minder pijn.</p>
              <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right d3-text-orange"></i></a>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="d3-service-card">
              <i class="bi bi-lightning-charge d3-service-icon"></i>
              <h5>Dry Needling</h5>
              <p>Snelle en uiterst effectieve methode voor het uitschakelen van spierverhardingen (triggerpoints) die pijn uitstralen.</p>
              <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right d3-text-orange"></i></a>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="d3-service-card">
              <i class="bi bi-heart-pulse d3-service-icon"></i>
              <h5>Post-OP Revalidatie</h5>
              <p>Intensieve begeleiding na operaties zoals een nieuwe knie, heup of kruisbandreconstructie voor maximaal resultaat.</p>
              <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right d3-text-orange"></i></a>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="d3-service-card">
              <i class="bi bi-bandaid d3-service-icon"></i>
              <h5>Medical Taping</h5>
              <p>Ondersteuning van spieren en gewrichten zonder bewegingsvrijheid te beperken. Ideaal tijdens sportwedstrijden.</p>
              <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right d3-text-orange"></i></a>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="d3-service-card">
              <i class="bi bi-graph-up-arrow d3-service-icon"></i>
              <h5>Echografie</h5>
              <p>Nauwkeurige diagnostiek van pezen, spieren en gewrichten om direct de juiste behandelstrategie te bepalen.</p>
              <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right d3-text-orange"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Dark Info Section -->
    <section class="d3-dark-info-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-5 mb-lg-0">
            <h2 class="d3-section-title mb-4">GEEN PLEISTERS PLAKKEN, <br><span class="d3-text-orange">MAAR OORZAKEN AANPAKKEN.</span></h2>
            <p class="mb-4" style="color: #cbd5e1; font-size: 1.1rem; line-height: 1.7;">
              Bij Performance Fysio Twente geloven we niet in eindeloze massages zonder resultaat. We analyseren de oorzaak van je klacht, maken een strak plan en werken actief aan je herstel. Zodat jij je doelen kunt behalen.
            </p>
            <div class="d3-check-item">
              <i class="bi bi-check2-square"></i>
              <span>Binnen 24 uur een afspraak (ook in de avond)</span>
            </div>
            <div class="d3-check-item">
              <i class="bi bi-check2-square"></i>
              <span>Geavanceerde test- en meetapparatuur</span>
            </div>
            <div class="d3-check-item">
              <i class="bi bi-check2-square"></i>
              <span>High-end oefenzaal voor optimale revalidatie</span>
            </div>
            <div class="d3-check-item">
              <i class="bi bi-check2-square"></i>
              <span>Contracten met alle Nederlandse zorgverzekeraars</span>
            </div>
            <a href="#" class="d3-btn-brand mt-4 d-inline-block">Word Weer Fit</a>
          </div>
          <div class="col-lg-5 offset-lg-1">
            <div class="position-relative">
              <div style="background: url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80') center/cover; height: 500px; width: 100%;"></div>
              <div class="d3-bg-orange" style="position: absolute; bottom: -20px; left: -20px; width: 150px; height: 150px; z-index: -1;"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-5 text-center bg-white border-bottom border-top">
      <div class="container py-4">
        <h3 class="mb-3">Klaar om de volgende stap te zetten?</h3>
        <p class="mb-4 text-muted mx-auto" style="max-width: 600px;">Plan direct online een afspraak in. Je hebt geen verwijzing van de huisarts nodig om bij ons behandeld te worden.</p>
        <a href="#" class="d3-btn-brand d3-btn-lg"><i class="bi bi-calendar2-check me-2"></i> Online Agenda Bekijken</a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="d3-footer">
      <div class="container">
        <div class="row gy-4">
          <div class="col-lg-4">
            <h5 class="text-white mb-3">PERFORMANCE<span class="d3-text-orange">FYSIO</span></h5>
            <p class="mb-4 pe-lg-4">Dé specialist in Enschede voor sportfysiotherapie, manuele therapie en actieve revalidatie. Presteer op jouw hoogste niveau.</p>
            <div class="d-flex gap-2">
              <a href="#" class="d3-social-icon"><i class="bi bi-instagram"></i></a>
              <a href="#" class="d3-social-icon"><i class="bi bi-facebook"></i></a>
              <a href="#" class="d3-social-icon"><i class="bi bi-linkedin"></i></a>
            </div>
          </div>
          <div class="col-lg-2 col-md-6">
            <h5>Snel naar</h5>
            <a href="#" class="d3-footer-link">Home</a>
            <a href="#" class="d3-footer-link">Ons Team</a>
            <a href="#" class="d3-footer-link">Tarieven & Vergoeding</a>
            <a href="#" class="d3-footer-link">Patiënt Ervaringen</a>
            <a href="#" class="d3-footer-link">Contact</a>
          </div>
          <div class="col-lg-3 col-md-6">
            <h5>Behandelingen</h5>
            <a href="#" class="d3-footer-link">Sportfysiotherapie</a>
            <a href="#" class="d3-footer-link">Manuele Therapie</a>
            <a href="#" class="d3-footer-link">Dry Needling</a>
            <a href="#" class="d3-footer-link">Echografie</a>
            <a href="#" class="d3-footer-link">Medical Taping</a>
          </div>
          <div class="col-lg-3">
            <h5>Contactgegevens</h5>
            <p class="mb-2"><i class="bi bi-geo-alt-fill d3-text-orange me-2"></i> Boulevard 1945 2<br><span class="ms-4">7511 AE Enschede</span></p>
            <p class="mb-2"><i class="bi bi-telephone-fill d3-text-orange me-2"></i> 053 - 123 45 67</p>
            <p class="mb-4"><i class="bi bi-envelope-fill d3-text-orange me-2"></i> info@performancefysiotwente.nl</p>
            <p class="mb-1 fw-bold text-white">Openingstijden:</p>
            <p class="mb-0 small">Ma - Do: 07:30 - 21:00</p>
            <p class="mb-0 small">Vrijdag: 07:30 - 18:00</p>
            <p class="mb-0 small">Zaterdag: 08:00 - 13:00</p>
          </div>
        </div>
        <div class="row mt-5 pt-4 border-top border-secondary">
          <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <small>&copy; 2026 Performance Fysio Twente. Alle rechten voorbehouden.</small>
          </div>
          <div class="col-md-6 text-center text-md-end">
            <small>
              <a href="#" class="text-muted text-decoration-none me-3">Privacybeleid</a>
              <a href="#" class="text-muted text-decoration-none">Klachtenregeling</a>
            </small>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* --- Color Variables & Typography --- */
.d3-text-orange { color: #f97316 !important; }
.d3-bg-orange   { background-color: #f97316 !important; }

/* --- Buttons --- */
.d3-btn-brand {
  background-color: #f97316;
  color: white;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 0.8rem 2rem;
  border-radius: 0;
  border: 2px solid #f97316;
  transition: all 0.3s ease;
  text-decoration: none;
  cursor: pointer;
  display: inline-block;
}
.d3-btn-brand:hover { background-color: transparent; color: #f97316; }

.d3-btn-lg { padding: 1rem 2.5rem; font-size: 1.05rem; }

.d3-btn-outline-brand {
  background-color: transparent;
  color: #f97316;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 0.8rem 2rem;
  border-radius: 0;
  border: 2px solid #f97316;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}
.d3-btn-outline-brand:hover { background-color: #f97316; color: white; }

/* --- Top Info Bar --- */
.d3-top-bar {
  background-color: #0f172a;
  color: #cbd5e1;
  font-size: 0.85rem;
  padding: 0.5rem 0;
}
.d3-top-bar a { color: #cbd5e1; text-decoration: none; transition: color 0.2s; }
.d3-top-bar a:hover { color: #f97316; }

/* --- Navbar --- */
.d3-navbar {
  background-color: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  padding: 1rem 0;
}
.d3-navbar-brand {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1.5rem;
  letter-spacing: -0.5px;
  color: #0f172a !important;
  text-decoration: none;
}
.d3-navbar-brand span { color: #f97316; }

.d3-nav-link {
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  color: #0f172a !important;
  font-size: 0.9rem;
  margin: 0 0.5rem;
  position: relative;
  text-decoration: none;
  padding: .5rem 0;
  display: inline-block;
}
.d3-nav-link::after {
  content: '';
  position: absolute;
  width: 0; height: 2px;
  bottom: 0; left: 0;
  background-color: #f97316;
  transition: width 0.3s ease;
}
.d3-nav-link:hover::after { width: 100%; }

/* --- Hero Section --- */
.d3-hero-section {
  background: linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.8) 100%),
  url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
  min-height: 85vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}
.d3-hero-section::before {
  content: '';
  position: absolute;
  right: 0; bottom: 0;
  width: 50%; height: 100%;
  background-color: #f97316;
  clip-path: polygon(100% 0, 100% 100%, 20% 100%);
  opacity: 0.85;
  z-index: 1;
}
.d3-hero-content { position: relative; z-index: 2; }

.d3-hero-section h1 {
  color: white;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  text-transform: uppercase;
}
.d3-hero-section p { color: #e2e8f0; font-size: 1.1rem; max-width: 500px; margin-bottom: 2rem; font-weight: 300; }

/* --- Services Section --- */
.d3-section-title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #0f172a;
}
.d3-section-title span { color: #f97316; }
.d3-section-subtitle { font-size: 1.1rem; color: #334155; margin-bottom: 3rem; font-weight: 300; }

.d3-service-card {
  background: white;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  border-radius: 0;
  height: 100%;
  transition: transform 0.3s, box-shadow 0.3s;
  position: relative;
  overflow: hidden;
}
.d3-service-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 4px; height: 100%;
  background-color: #f97316;
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.3s ease;
}
.d3-service-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }
.d3-service-card:hover::before { transform: scaleY(1); }
.d3-service-card h5 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  color: #0f172a;
}

.d3-service-icon { font-size: 2.5rem; color: #f97316; margin-bottom: 1.5rem; }

/* --- Dark Info Section --- */
.d3-dark-info-section { background-color: #0f172a; color: white; padding: 5rem 0; }
.d3-dark-info-section h2 { color: white; }

.d3-check-item { display: flex; align-items: center; margin-bottom: 1rem; font-size: 1.1rem; }
.d3-check-item i { color: #f97316; font-size: 1.5rem; margin-right: 1rem; }

/* --- Footer --- */
.d3-footer { background-color: #020617; color: #94a3b8; padding: 4rem 0 2rem; }
.d3-footer h5 {
  color: white;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
}
.d3-footer-link { color: #94a3b8; text-decoration: none; display: block; margin-bottom: 0.5rem; transition: color 0.2s; }
.d3-footer-link:hover { color: #f97316; }

.d3-social-icon {
  color: white;
  background-color: #334155;
  width: 40px; height: 40px;
  display: inline-flex;
  align-items: center; justify-content: center;
  text-decoration: none;
  transition: background 0.3s;
}
.d3-social-icon:hover { background-color: #f97316; }

@media (max-width: 992px) {
  .d3-hero-section::before { display: none; }
}
</style>