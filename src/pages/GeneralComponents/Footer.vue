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

const netwerken = computed(() =>
    tm('common.netwerken.netwerken').map(item => ({
      netwerk: item.netwerk,
      link: item.link
    }))
)
</script>

<template>
  <footer id="footer">
    <div class="container">
      <div class="row gy-4">
        <div class="col-lg-3">
          <h2 class="heading-caps">{{ t('common.footer.pages.title') }}</h2>
          <RouterLink class="footer-link" to="/">Home</RouterLink>
          <RouterLink class="footer-link" to="/#behandelingen">
            {{ t('common.navbar.links.behandelingen') }}
          </RouterLink>
          <RouterLink class="footer-link" to="/informatie">
            {{ t('common.navbar.links.informatie') }}
          </RouterLink>
          <RouterLink class="footer-link" to="/overmij">
            {{ t('common.navbar.links.overMij') }}
          </RouterLink>
          <RouterLink class="footer-link" to="/blog">
            {{ t('common.navbar.links.blog') }}
          </RouterLink>
          <RouterLink class="footer-link" to="/vergoeding-fysiotherapie-2027">
            {{ t('common.navbar.links.vergoedingen') }}
          </RouterLink>
          <RouterLink class="footer-link" to="/Contact">
            {{ t('common.navbar.links.contact') }}
          </RouterLink>
        </div>

        <div class="col-lg-3">
          <h2 class="heading-caps">{{ t('common.netwerken.title') }}</h2>
          <div v-for="netwerk in netwerken" :key="netwerk.link">
            <a
                class="footer-link"
                :href="netwerk.link"
                target="_blank"
                rel="noopener noreferrer"
            >
              {{ netwerk.netwerk}}
            </a>
          </div>
        </div>

        <div class="col-lg-3">
          <h2 class="heading-caps">{{ t('common.openingstijden.title') }}</h2>
          <div v-for="(tijd, i) in openingstijden" :key="i">
            <p class="footer-link">
              {{ tijd.dag }}: {{ tijd.openingstijd }}
            </p>
          </div>
        </div>


        <div class="col-lg-3">
          <h2 class="heading-caps">{{ t('common.footer.contactFooter.title') }}</h2>
          <p class="mb-2">
            <i class="bi bi-clock-history text-main me-2" aria-hidden="true"></i>
            {{ t('common.footer.appointment') }}
          </p>
          <p class="mb-2">
            <i class="bi bi-geo-alt-fill text-main me-2" aria-hidden="true"></i>
            {{ t('common.siteData.address.street') }}, {{ t('common.siteData.address.postalCode') }} {{ t('common.siteData.address.city') }}
          </p>
          <p class="mb-2">
            <i class="bi bi-telephone-fill text-main me-2" aria-hidden="true"></i>
            <a class="footer-inline-link" href="tel:+31627500183">{{ t('common.siteData.phone') }}</a>
          </p>
          <p class="mb-2">
            <i class="bi bi-envelope-fill text-main me-2" aria-hidden="true"></i>
            <a class="footer-inline-link" href="mailto:info@performancefysiotwente.com">{{ t('common.siteData.email') }}</a>
          </p>
        </div>
      </div>

      <hr />

      <div class="footer-bottom-row">
        <div class="footer-bottom-left">
          {{ t('common.footer.bottom.copyright') }}
        </div>

        <div class="footer-bottom-center">
          KVK: {{ t('common.siteData.kvk') }}
        </div>

        <div class="footer-bottom-right">
          <RouterLink to="/privacy">
            {{ t('common.footer.bottom.privacyLink') }}
          </RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background-color: #020617;
  color: #94a3b8;
  padding: 4rem 4rem 6rem;
}

footer h2 {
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

.footer-inline-link {
  color: inherit;
  text-decoration: none;
}

@media (hover: hover) {
  a.footer-link:hover,
  .footer-inline-link:hover,
  .footer-bottom-right a:hover {
    color: white;
  }
}

.footer-bottom-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  padding: 1rem 0;
  opacity: 0.5;
  color: #94a3b8;
  font-size: 0.9rem;
}

.footer-bottom-left {
  text-align: left;
}

.footer-bottom-center {
  text-align: center;
}

.footer-bottom-right {
  text-align: right;
}

.footer-bottom-right a {
  color: #94a3b8;
  text-decoration: none;
}

@media (max-width: 767px) {
  footer {
    padding: 3rem 1.5rem 0;
  }

  footer {
    padding-bottom: 5.5rem;
  }

  .footer-bottom-row {
    grid-template-columns: 1fr;
    gap: 0.75rem;
    text-align: center;
  }

  .footer-bottom-left,
  .footer-bottom-center,
  .footer-bottom-right {
    text-align: center;
  }
}
</style>