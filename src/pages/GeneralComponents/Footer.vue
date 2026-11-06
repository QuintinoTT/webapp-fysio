<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const openingstijden = computed(() =>
    tm('common.openingstijden.items').map(item => ({
      dag: item.dag,
      openingstijd: item.tijd,
    }))
)
</script>
<template>
  <footer id="footer">
    <div class="container">
      <div class="row gy-4">
        <div class="col-lg-4">
          <h2>{{ t('common.footer.pages.title') }}</h2>
          <RouterLink class="footer-link" to="/">Home</RouterLink>
          <RouterLink class="footer-link" to="/#behandelingen">{{ t('common.navbar.links.behandelingen') }}</RouterLink>
          <RouterLink class="footer-link" to="/informatie">{{ t('common.navbar.links.informatie') }}</RouterLink>
          <RouterLink class="footer-link" to="/overmij">{{ t('common.navbar.links.overMij') }}</RouterLink>
          <RouterLink class="footer-link" to="/blog">{{ t('common.navbar.links.blog') }}</RouterLink>
        </div>

        <div class="col-lg-4">
          <h2>{{ t('common.openingstijden.title') }}</h2>
          <div v-for="(tijd, i) in openingstijden" :key="i">
            <p class="footer-link">{{ tijd.dag }}: {{ tijd.openingstijd }}</p>
          </div>
        </div>

        <div class="col-lg-4">
          <h2>{{ t('common.footer.contactFooter.title') }}</h2>
          <p class="mb-2"><i class="bi bi-clock-history text-main me-2"></i>Binnen 1 minuut een afspraak geregeld</p>
          <p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i>Rigtersbleek-Aalten 35, 7521 RA Enschede</p>
          <p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i>06 27500183</p>
          <p class="mb-2"><i class="bi bi-envelope-fill text-main me-2"></i>info@performancefysiotwente.com</p>
        </div>
      </div>
      <hr>
      <div class="d-flex justify-content-between align-items-center">
        <p class="footer-bottom">{{ t(`common.footer.bottom.copyright`) }}</p>
        <RouterLink class="footer-bottom" to="/privacy">{{ t(`common.footer.bottom.privacyLink`) }}</RouterLink>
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

footer h2 {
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

.footer-bottom {
  opacity: 0.5;
  color: var(--footer-main);
  text-decoration: none;
  margin-bottom: 1rem;
}
</style>