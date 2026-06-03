<style>
      /* --- Color Variables & Typography --- */
      :root {
          --brand-orange: #f97316;
          --brand-orange-hover: #ea580c;
          --brand-dark: #0f172a;
          --brand-slate: #334155;
          --brand-light: #f8fafc;
      }

      body {
          font-family: 'Roboto', sans-serif;
          color: var(--brand-slate);
          background-color: var(--brand-light);
      }

      h1, h2, h3, h4, h5, h6, .navbar-brand {
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          color: var(--brand-dark);
          text-transform: uppercase;
      }

      /* --- Utility Classes --- */
      .text-orange { color: var(--brand-orange) !important; }
      .bg-orange { background-color: var(--brand-orange) !important; }
      .bg-dark-slate { background-color: var(--brand-dark) !important; }

      .btn-brand {
          background-color: var(--brand-orange);
          color: white;
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 0.8rem 2rem;
          border-radius: 0; /* Square edges for a rugged, sporty look */
          border: 2px solid var(--brand-orange);
          transition: all 0.3s ease;
      }

      .btn-brand:hover {
          background-color: transparent;
          color: var(--brand-orange);
      }

      .btn-outline-brand {
          background-color: transparent;
          color: var(--brand-orange);
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 0.8rem 2rem;
          border-radius: 0;
          border: 2px solid var(--brand-orange);
          transition: all 0.3s ease;
      }

      .btn-outline-brand:hover {
          background-color: var(--brand-orange);
          color: white;
      }

      /* --- Top Info Bar --- */
      .top-bar {
          background-color: var(--brand-dark);
          color: #cbd5e1;
          font-size: 0.85rem;
          padding: 0.5rem 0;
      }
      .top-bar a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.2s;
      }
      .top-bar a:hover { color: var(--brand-orange); }

      /* --- Navbar --- */
      .navbar {
          background-color: white;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          padding: 1rem 0;
      }
      .navbar-brand {
          font-size: 1.5rem;
          letter-spacing: -0.5px;
      }
      .navbar-brand span { color: var(--brand-orange); }
      .nav-link {
          font-family: 'Montserrat', sans-serif;
          font-weight: 500;
          color: var(--brand-dark) !important;
          font-size: 0.9rem;
          margin: 0 0.5rem;
          position: relative;
      }
      .nav-link::after {
          content: '';
          position: absolute;
          width: 0; height: 2px;
          bottom: 0; left: 0;
          background-color: var(--brand-orange);
          transition: width 0.3s ease;
      }
      .nav-link:hover::after { width: 100%; }

      /* --- Hero Section --- */
      .hero-section {
          background: linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.8) 100%),
          url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
          min-height: 85vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
      }

      /* Diagonal graphic element */
      .hero-section::before {
          content: '';
          position: absolute;
          right: 0;
          bottom: 0;
          width: 50%;
          height: 100%;
          background-color: var(--brand-orange);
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

      /* --- Services Section --- */
      .section-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
      }
      .section-title span { color: var(--brand-orange); }
      .section-subtitle {
          font-size: 1.1rem;
          color: var(--brand-slate);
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
          background-color: var(--brand-orange);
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
          color: var(--brand-orange);
          margin-bottom: 1.5rem;
      }

      /* --- Dark Info Section --- */
      .dark-info-section {
          background-color: var(--brand-dark);
          color: white;
          padding: 5rem 0;
      }
      .dark-info-section h2 { color: white; }
      .check-item {
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
          font-size: 1.1rem;
      }
      .check-item i {
          color: var(--brand-orange);
          font-size: 1.5rem;
          margin-right: 1rem;
      }

      /* --- Footer --- */
      footer {
          background-color: #020617;
          color: #94a3b8;
          padding: 4rem 0 2rem;
      }
      footer h5 {
          color: white;
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
      }
      .footer-link {
          color: #94a3b8;
          text-decoration: none;
          display: block;
          margin-bottom: 0.5rem;
          transition: color 0.2s;
      }
      .footer-link:hover { color: var(--brand-orange); }
      .social-icon {
          color: white;
          background-color: var(--brand-slate);
          width: 40px; height: 40px;
          display: inline-flex;
          align-items: center; justify-content: center;
          text-decoration: none;
          transition: background 0.3s;
      }
      .social-icon:hover { background-color: var(--brand-orange); }

      @media (max-width: 992px) {
          .hero-section::before { display: none; } /* Hide diagonal on smaller screens for readability */
      }
  </style>
<template>
<div class="top-bar d-none d-lg-block">
    <div class="container d-flex justify-content-between align-items-center">
        <div>
            <i class="bi bi-geo-alt-fill me-2 text-orange"></i> Boulevard 1945 2, 7511 AE Enschede
        </div>
        <div class="d-flex gap-4">
            <a href="tel:0531234567"><i class="bi bi-telephone-fill me-2 text-orange"></i> 053 - 123 45 67</a>
            <a href="mailto:info@performancefysiotwente.nl"><i class="bi bi-envelope-fill me-2 text-orange"></i> info@performancefysiotwente.nl</a>
        </div>
    </div>
</div>

<nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
        <a class="navbar-brand" href="#">
            PERFORMANCE<span>FYSIO</span>
        </a>
        <button class="navbar-toggler rounded-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="mainNav">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                <li class="nav-item">
                    <a class="nav-link" href="../../index.html">Home</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="behandelingen.html">Behandelingen</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="sportrevalidatie.html">Sportrevalidatie</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="ons-team.html">Ons Team</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="tarieven.html">Tarieven</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="contact.html">Contact</a>
                </li>
            </ul>
            <a href="afspraak.html" class="btn btn-brand">Maak Afspraak</a>
        </div>
    </div>
</nav>

<header class="hero-section">
    <div class="container hero-content">
        <div class="row">
            <div class="col-lg-7 col-xl-6">
                <div class="d-inline-block bg-orange text-white px-3 py-1 fw-bold mb-4 text-uppercase" style="letter-spacing: 2px; font-size: 0.8rem;">
                    #1 Sportfysiotherapie in Enschede
                </div>
                <h1>DOMINEER<br><span class="text-orange">JOUW</span> HERSTEL.</h1>
                <p>Geen standaard behandelingen. Wij bieden resultaatgerichte fysiotherapie en sportrevalidatie voor de actieve mens. Kom sterker terug dan ooit.</p>
                <div class="d-flex gap-3 flex-wrap mt-4">
                    <a href="afspraak.html" class="btn btn-brand">Start Je Herstel</a>
                    <a href="behandelingen.html" class="btn btn-outline-brand" style="border-color: white; color: white;">Bekijk Aanpak</a>
                </div>
            </div>
        </div>
    </div>
</header>

<section class="py-5 my-4">
    <div class="container">
        <div class="row mb-5">
            <div class="col-lg-8">
                <h2 class="section-title">Onze <span>Expertise</span></h2>
                <p class="section-sub-title">Van acute sportblessures tot chronische klachten. Wij gebruiken de nieuwste methoden om jou zo snel mogelijk weer in beweging te krijgen.</p>
            </div>
        </div>

        <div class="row g-4">
            <div class="col-md-6 col-lg-4">
                <div class="service-card">
                    <i class="bi bi-activity service-icon"></i>
                    <h5>Sportfysiotherapie</h5>
                    <p>Specifiek gericht op sporters. Analyse van bewegingspatronen, sportspecifieke revalidatie en return-to-play protocollen.</p>
                    <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right text-orange"></i></a>
                </div>
            </div>
            <div class="col-md-6 col-lg-4">
                <div class="service-card">
                    <i class="bi bi-person-arms-up service-icon"></i>
                    <h5>Manuele Therapie</h5>
                    <p>Effectieve behandeling voor complexe gewrichts- en wervelkolomklachten. Direct meer bewegingsvrijheid en minder pijn.</p>
                    <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right text-orange"></i></a>
                </div>
            </div>
            <div class="col-md-6 col-lg-4">
                <div class="service-card">
                    <i class="bi bi-lightning-charge service-icon"></i>
                    <h5>Dry Needling</h5>
                    <p>Snelle en uiterst effectieve methode voor het uitschakelen van spierverhardingen (triggerpoints) die pijn uitstralen.</p>
                    <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right text-orange"></i></a>
                </div>
            </div>
            <div class="col-md-6 col-lg-4">
                <div class="service-card">
                    <i class="bi bi-heart-pulse service-icon"></i>
                    <h5>Post-OP Revalidatie</h5>
                    <p>Intensieve begeleiding na operaties zoals een nieuwe knie, heup of kruisbandreconstructie voor maximaal resultaat.</p>
                    <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right text-orange"></i></a>
                </div>
            </div>
            <div class="col-md-6 col-lg-4">
                <div class="service-card">
                    <i class="bi bi-bandaid service-icon"></i>
                    <h5>Medical Taping</h5>
                    <p>Ondersteuning van spieren en gewrichten zonder bewegingsvrijheid te beperken. Ideaal tijdens sportwedstrijden.</p>
                    <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right text-orange"></i></a>
                </div>
            </div>
            <div class="col-md-6 col-lg-4">
                <div class="service-card">
                    <i class="bi bi-graph-up-arrow service-icon"></i>
                    <h5>Echografie</h5>
                    <p>Nauwkeurige diagnostiek van pezen, spieren en gewrichten om direct de juiste behandelstrategie te bepalen.</p>
                    <a href="#" class="text-dark fw-bold text-decoration-none mt-3 d-inline-block text-uppercase" style="font-size: 0.85rem;">Lees meer <i class="bi bi-arrow-right text-orange"></i></a>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="dark-info-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 mb-5 mb-lg-0">
                <h2 class="section-title mb-4">GEEN PLEISTERS PLAKKEN, <br><span class="text-orange">MAAR OORZAKEN AANPAKKEN.</span></h2>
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

                <a href="contact.html" class="btn btn-brand mt-4">Word Weer Fit</a>
            </div>

            <div class="col-lg-5 offset-lg-1">
                <div class="position-relative">
                    <div style="background: url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80') center/cover; height: 500px; width: 100%;"></div>
                    <div class="bg-orange" style="position: absolute; bottom: -20px; left: -20px; width: 150px; height: 150px; z-index: -1;"></div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="py-5 text-center bg-white border-bottom border-top">
    <div class="container py-4">
        <h3 class="mb-3">Klaar om de volgende stap te zetten?</h3>
        <p class="mb-4 text-muted mx-auto" style="max-width: 600px;">Plan direct online een afspraak in. Je hebt geen verwijzing van de huisarts nodig om bij ons behandeld te worden.</p>
        <a href="afspraak.html" class="btn btn-brand btn-lg"><i class="bi bi-calendar2-check me-2"></i> Online Agenda Bekijken</a>
    </div>
</section>

<footer>
    <div class="container">
        <div class="row gy-4">
            <div class="col-lg-4">
                <h5 class="text-white mb-3">PERFORMANCE<span class="text-orange">FYSIO</span></h5>
                <p class="mb-4 pe-lg-4">Dé specialist in Enschede voor sportfysiotherapie, manuele therapie en actieve revalidatie. Presteer op jouw hoogste niveau.</p>
                <div class="d-flex gap-2">
                    <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
                    <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
                    <a href="#" class="social-icon"><i class="bi bi-linkedin"></i></a>
                </div>
            </div>

            <div class="col-lg-2 col-md-6">
                <h5>Snel naar</h5>
                <a href="../../index.html" class="footer-link">Home</a>
                <a href="ons-team.html" class="footer-link">Ons Team</a>
                <a href="tarieven.html" class="footer-link">Tarieven & Vergoeding</a>
                <a href="reviews.html" class="footer-link">Patiënt Ervaringen</a>
                <a href="contact.html" class="footer-link">Contact</a>
            </div>

            <div class="col-lg-3 col-md-6">
                <h5>Behandelingen</h5>
                <a href="#" class="footer-link">Sportfysiotherapie</a>
                <a href="#" class="footer-link">Manuele Therapie</a>
                <a href="#" class="footer-link">Dry Needling</a>
                <a href="#" class="footer-link">Echografie</a>
                <a href="#" class="footer-link">Medical Taping</a>
            </div>

            <div class="col-lg-3">
                <h5>Contactgegevens</h5>
                <p class="mb-2"><i class="bi bi-geo-alt-fill text-orange me-2"></i> Boulevard 1945 2<br><span class="ms-4">7511 AE Enschede</span></p>
                <p class="mb-2"><i class="bi bi-telephone-fill text-orange me-2"></i> 053 - 123 45 67</p>
                <p class="mb-4"><i class="bi bi-envelope-fill text-orange me-2"></i> info@performancefysiotwente.nl</p>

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
</template>