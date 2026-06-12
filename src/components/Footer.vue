<script>
import { behandelingen } from "@/data/behandelingen";
import { openingstijden} from "@/data/openingstijden.js";

export default {
  data() {
    return {
      name: "FooterData",
      behandelingen,
      openingstijden
    };
  }
};
</script>
<template>
  <footer id="footer">
    <div class="container">
      <div class="row gy-4">

        <div class="col-lg-4 col-md-4">
          <h5>Behandelingen</h5>
          <div v-for="item in behandelingen">
            <RouterLink to="/" class="footer-link text-start">{{item.behandeling}}</RouterLink>
          </div>
        </div>

        <div class="col-lg-4 col-md-4">
          <h5 class="">Openingstijden:</h5>
          <div v-for="tijd in openingstijden">
            <p class="footer-link">{{tijd.dag}}: {{tijd.openingstijd}}</p>
          </div>
          <hr>
          <p>Komt een andere dag beter uit? <br> In overleg zijn andere dagen ook mogelijk</p>
        </div>

        <div class="col-lg-4 col-md-4 text-end">
          <h5>Contactgegevens</h5>
          <p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i> Rigtersbleek-Aalten 35<br><span class="ms-4">7521 RA Enschede </span></p>
          <p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i> 06 400 0000</p>
          <p class="mb-4"><i class="bi bi-envelope-fill text-main me-2"></i> info@performancefysiotwente.com</p>
        </div>
      </div>

      <div class="row mt-5 pt-4 border-top border-secondary">
        <div class="col-md-4 text-start text-md-start mb-3 mb-md-0">
          <small>&copy; 2026 Performance Fysio Twente. Alle rechten voorbehouden.</small>
        </div>
        <div class="col-md-4 text-center">
          <small>KVK: 42064201</small>
        </div>
        <div class="col-md-4 text-end">
          <small>
            <a href="#" class="footer-link">Privacybeleid</a>
          </small>
        </div>
      </div>
    </div>
  </footer>
</template>
<style>
:root {
  --footer-main: #94a3b8;
  --footer-text: #020617;
}

footer {
  background-color: var(--footer-text);
  color: var(--footer-main);
  padding: 4rem;
}

footer h5 {
  color: white;
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
}

.footer-link {
  color: var(--footer-main);
  text-decoration: none;
  display: block;
  margin-bottom: 0.5rem;
  transition: color 0.2s;
}
</style>