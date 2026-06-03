<script setup>
  import { RouterLink, RouterView} from 'vue-router';
</script>

<template>
  <div id="app">
    <div class="navbar sticky-top">
      <nav class="nav-links px-20">
          <RouterLink class="navbar-brand" to="/home">Fysio</RouterLink>
        <div class="menu-items">
          <RouterLink class="navbar-brand" to="/behandelingen">Behandelingen</RouterLink>
          <RouterLink class="navbar-brand" to="/contact">Contact</RouterLink>
          <RouterLink class="navbar-brand" to="/about">About</RouterLink>
        </div>
      </nav>
    </div>

    <main class="router-view">
      <RouterView />
    </main>

    <footer class="footer">
      <div class="row g-5">

        <div class="col-lg-4">
          <div class="footer-brand">Performance<span>FysioTwente</span></div>
          <p class="footer-tagline">
            Professionele fysiotherapie voor iedereen. Persoonlijk, betrokken en resultaatgericht.
          </p>
          <p>Socials</p>
          <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
          <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
          <a href="#" class="social-icon"><i class="bi bi-linkedin"></i></a>
          <a href="#" class="social-icon"><i class="bi bi-whatsapp"></i></a>
        </div>

        <div class="col-sm-6 col-lg-2">
          <div class="footer-heading">Behandelingen</div>
          <a class="footer-link" href="#" @click.prevent="scrollTo('behandelingen')">Fysiotherapie</a>
          <a class="footer-link" href="#" @click.prevent="scrollTo('behandelingen')">Manuele therapie</a>
          <a class="footer-link" href="#" @click.prevent="scrollTo('behandelingen')">Sportfysiotherapie</a>
          <a class="footer-link" href="#" @click.prevent="scrollTo('behandelingen')">Dry Needling</a>
          <a class="footer-link" href="#" @click.prevent="scrollTo('behandelingen')">Bekkenfysiotherapie</a>
        </div>

        <div class="col-sm-6 col-lg-2">
          <div class="footer-heading">Praktijk</div>
          <a class="footer-link" href="#" @click.prevent="scrollTo('over-ons')">Over Ons</a>
          <a class="footer-link" href="#" @click.prevent="scrollTo('team')">Ons Team</a>
          <a class="footer-link" href="#" @click.prevent="scrollTo('werkwijze')">Werkwijze</a>
          <a class="footer-link" href="#" @click.prevent="scrollTo('contact')">Contact</a>
        </div>

        <div class="col-lg-4">
          <div class="footer-heading">Contact</div>
          <p class="footer-link"><i class="bi bi-geo-alt me-2"></i>Voorbeeldstraat 12, Enschede</p>
          <p class="footer-link"><i class="bi bi-telephone me-2"></i>010 – 123 45 67</p>
          <p class="footer-link"><i class="bi bi-envelope me-2"></i>info@performancefysiotwente.nl</p>
          <p class="footer-link"><i class="bi bi-clock me-2"></i>Ma – Vr: 08:00 – 18:00</p>
        </div>

      </div>
      <hr class="footer-divider" />
      <div class="d-flex flex-wrap justify-content-between align-items-center footer-bottom gap-2">
        <span>© 2026 PerformanceFysioTwente. Alle rechten voorbehouden.</span>
        <div class="d-flex gap-3">
          <a href="#" class="footer-link mb-0" style="font-size:.8rem">Privacybeleid</a>
          <a href="#" class="footer-link mb-0" style="font-size:.8rem">Disclaimer</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
#app {
  background: rgb(24, 126, 126, 0.1);
}
.nav-links {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0 15%;
}

.menu-items {
  margin-left: auto;
  display: flex;
  gap: 2rem;
}

.navbar {
  background: #187f7f;
}

footer {
  background: #187e7e;
  color: rgb(24, 125, 125);
  padding: 0 15% 32px;
}
.footer-brand {
  font-family: 'DM Serif Display', serif;
  font-size: 1.5rem;
  color: #ffffff;
  margin-bottom: .75rem;
}
.footer-brand span {
  color: #e85d26;
}

.footer-tagline {
  font-size: .875rem;
  line-height: 1.65;
  margin-bottom: 1.5rem;
  max-width: 280px;
}
.footer-heading {
  font-size: .75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255,255,255,.5);
  margin-bottom: 1rem;
}
.footer-link {
  display: block;
  font-size: .875rem;
  color: rgba(255,255,255,.7);
  text-decoration: none;
  margin-bottom: .5rem;
  transition: color .15s;
}
.footer-link:hover {
  color: #ffffff;
}

.footer-divider {
  border-color: rgba(255,255,255,.1);
  margin: 2rem 0 1.5rem;
}
.footer-bottom {
  font-size: .8rem;
  color: rgba(255,255,255,.4);
}
.social-icon {
  width: 36px;
  height: 36px;
  background: rgba(255,255,255,.1);
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,.75);
  font-size: 1rem;
  text-decoration: none;
  transition: background .2s, color .2s;
  margin-right: .4rem;
}
.social-icon:hover {
  background: rgba(255,255,255,.2);
  color: #ffffff;
}
</style>