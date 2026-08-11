<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { openingstijden as openingstijdenData } from "@/data/openingstijden.js"

const { t, tm } = useI18n()

const currentYear = new Date().getFullYear()

const behandelingen = computed(() => tm('treatments.items'))

const openingstijden = computed(() =>
    tm('common.openingstijden.items').map((item, i) => ({
      dag: item.dag,
      openingstijd: openingstijdenData[i].openingstijd,
    }))
)
</script>

<template>
  <footer id="footer">
    <div class="container">
      <div class="row gy-4">

        <div class="col-lg-4">
          <h5>{{ t('common.footer.behandelingen.title') }}</h5>
          <div v-for="(item, i) in behandelingen" :key="i">
            <RouterLink to="/" class="footer-link">{{ item.behandeling }}</RouterLink>
          </div>
        </div>

        <div class="col-lg-4">
          <h5>{{ t('common.footer.openingstijden.title') }}</h5>
          <div v-for="(tijd, i) in openingstijden" :key="i">
            <p class="footer-link">{{ tijd.dag }}: {{ tijd.openingstijd }}</p>
          </div>
          <hr>
          <p>{{ t('common.footer.openingstijden.note1') }} <br> {{ t('common.footer.openingstijden.note2') }}</p>
        </div>

        <div class="col-lg-4">
          <h5>{{ t('common.footer.contactFooter.title') }}</h5>
          <p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i>Rigtersbleek-Aalten 35<br><span class="ms-4">7521 RA Enschede </span></p>
          <p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i>06 27500183</p>
          <p class="mb-4"><i class="bi bi-envelope-fill text-main me-2"></i> info@performancefysiotwente.com</p>
        </div>
      </div>

      <div class="row mt-5 pt-4 border-top border-secondary">
        <div class="col-md-4 text-start text-md-start mb-3 mb-md-0">
          <small>{{ t('common.footer.bottom.copyright', { year: currentYear }) }}</small>
        </div>
        <div class="col-md-4 text-center">
          <small>{{ t('common.footer.bottom.kvk', { kvk: t('common.siteData.kvk') }) }}</small>
        </div>
        <div class="col-md-4 text-end">
          <small>
            <RouterLink to="/privacy" class="footer-link">{{ t('common.footer.bottom.privacyLink') }}</RouterLink>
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