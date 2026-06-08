<script>
import behandelingen from "@/components/Behandelingen.vue";
export default {
  components: {
    Behandelingen,
  }
}

</script>
<template>
  <footer>
    <div class="container">
      <div class="row gy-4">
        <div class="col-lg-4">
          <h5 class="text-white mb-3">PERFORMANCE<span class="text-main">FYSIO</span></h5>
          <p class="mb-4 pe-lg-4">Dé specialist in Enschede voor sportfysiotherapie, manuele therapie en actieve revalidatie. Presteer op jouw hoogste niveau.</p>
          <div class="d-flex gap-2">
            <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-linkedin"></i></a>
          </div>
        </div>

        <div class="col-lg-2 col-md-6">
          <h5>Snel naar</h5>
          <a href="index.html" class="footer-link">Home</a>
          <a href="ons-team.html" class="footer-link">Ons Team</a>
          <a href="tarieven.html" class="footer-link">Tarieven & Vergoeding</a>
          <a href="reviews.html" class="footer-link">Patiënt Ervaringen</a>
          <a href="contact.html" class="footer-link">Contact</a>
        </div>

        <div class="col-lg-3 col-md-6">
          <h5>Behandelingen</h5>
          <div v-for="item in behandelingen">
            <a href="#" class="footer-link">{{item.behandeling}}</a>
          </div>
          <a href="#" class="footer-link">Sportfysiotherapie</a>
          <a href="#" class="footer-link">Manuele Therapie</a>
          <a href="#" class="footer-link">Dry Needling</a>
          <a href="#" class="footer-link">Echografie</a>
          <a href="#" class="footer-link">Medical Taping</a>
        </div>

        <div class="col-lg-3">
          <h5>Contactgegevens</h5>
          <p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i> Rigtersbleek-Aalten 35<br><span class="ms-4">7521 RA Enschede </span></p>
          <p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i> 06 400 0000</p>
          <p class="mb-4"><i class="bi bi-envelope-fill text-main me-2"></i> info@performancefysiotwente.nl</p>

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
<style>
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
.footer-link:hover {
  color: var(--main);
}

.social-icon {
  color: white;
  background-color: var(--brand-dark);
  width: 40px; height: 40px;
  display: inline-flex;
  align-items: center; justify-content: center;
  text-decoration: none;
  transition: background 0.3s;
}
.social-icon:hover { background-color: var(--main); }

@media (max-width: 992px) {
  .hero-section::before { display: none; }
}
</style>