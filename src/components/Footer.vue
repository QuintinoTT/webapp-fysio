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
  <footer id="footer">
    <div class="container">
      <div class="row gy-4">

        <div class="col-lg-3 col-md-4 ms-auto">
          <h5>Behandelingen</h5>
          <div v-for="item in behandelingen">
            <RouterLink to="/" class="footer-link text-start">{{item.behandeling}}</RouterLink>
          </div>
        </div>

        <div class="col-lg-3 col-md-4">
          <p class="mb-1 fw-bold text-white">Openingstijden:</p>
          <p class="mb-0 small">Ma - Do: 07:30 - 21:00</p>
          <p class="mb-0 small">Vrijdag: 07:30 - 18:00</p>
          <p class="mb-0 small">Zaterdag: 08:00 - 13:00</p>
          <p>Komt een andere dag beter uit? In overleg zijn andere dagen ook modelijk</p>
        </div>

        <div class="col-lg-3 justify-content-end">
          <h5>Contactgegevens</h5>
          <p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i> Rigtersbleek-Aalten 35<br><span class="ms-4">7521 RA Enschede </span></p>
          <p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i> 06 400 0000</p>
          <p class="mb-4"><i class="bi bi-envelope-fill text-main me-2"></i> info@performancefysiotwente.com</p>
        </div>
      </div>

      <div class="row mt-5 pt-4 border-top border-secondary">
        <div class="col-md-4 text-center text-md-start mb-3 mb-md-0">
          <small>&copy; 2026 Performance Fysio Twente. Alle rechten voorbehouden.</small>
        </div>
        <div class="col-md-4 text-center">
          <small>KVK: 42064201</small>
        </div>
        <div class="col-md-4 text-end">
          <small>
            <a href="#" class="text-muted text-decoration-none me-3">Privacybeleid</a>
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
</style>