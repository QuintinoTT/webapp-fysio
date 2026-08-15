<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const currentYear = new Date().getFullYear()

const openingstijden = computed(() =>
    tm('common.openingstijden.items').map(item => ({
      dag: item.dag,
      openingstijd: item.tijd,
    }))
)

const behandelingen = computed(() =>
    tm('treatments.behandelingen').map(item => ({
      behandeling: item.behandeling
    }))
)

const whatsappLink = computed(() => {
  const raw = t('common.siteData.whatsapp')
  const clean = raw.replace(/[^0-9]/g, '')
  const international = clean.startsWith('31') ? clean : '31' + clean.replace(/^0/, '')
  return `https://wa.me/${international}`
})

const instagramLink = computed(() => t('common.siteData.instagram'))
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
          <h5>{{ t('common.openingstijden.title') }}</h5>
          <div v-for="(tijd, i) in openingstijden" :key="i">
            <p class="footer-link">{{ tijd.dag }}: {{ tijd.openingstijd }}</p>
          </div>
        </div>

        <div class="col-lg-4">
          <h5>{{ t('common.footer.contactFooter.title') }}</h5>
          <p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i>Rigtersbleek-Aalten 35<br><span class="ms-4">7521 RA Enschede </span></p>
          <p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i>06 27500183</p>
          <p class="mb-4"><i class="bi bi-envelope-fill text-main me-2"></i> info@performancefysiotwente.com</p>
          <hr>
          <div class="social-links">

            <a :href="whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            class="social-icon"
            >
            <i class="bi bi-whatsapp"></i>
            </a>

            <a :href="instagramLink"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            class="social-icon"
            >
            <i class="bi bi-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- ... rest unchanged ... -->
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
.social-links {
  display: flex;
  gap: 1rem;
}

.social-icon {
  color: var(--footer-main);
  font-size: 1.5rem;
  transition: color 0.2s;
}

.social-icon:hover {
  color: white;
}
</style>