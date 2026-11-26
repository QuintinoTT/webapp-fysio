<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import { openConsent } from '@/consent.js'

const { t } = useI18n()

const pages = useRouter().options.routes.filter((route) => route.meta?.footer)
</script>

<template>
  <footer id="footer">
    <div class="container">
      <div class="row gy-4">
        <div class="col-lg-3">
          <h2 class="heading-caps">{{ t('common.footer.pages.title') }}</h2>
          <RouterLink v-for="page in pages" :key="page.name" class="footer-link" :to="{ name: page.name }">
            {{ t(`${page.name}.meta.nav`) }}
          </RouterLink>
        </div>

        <div class="col-lg-3">
          <h2 class="heading-caps">{{ t('common.netwerken.title') }}</h2>
          <RouterLink class="footer-link" :to="{ name: 'netwerken' }">
            {{ t('common.netwerken.more') }}
          </RouterLink>
          <div v-for="netwerk in site.networks" :key="netwerk.url">
            <a
                class="footer-link"
                :href="netwerk.url"
                target="_blank"
                rel="noopener noreferrer"
            >
              {{ netwerk.name }}
            </a>
          </div>
        </div>

        <div class="col-lg-3">
          <h2 class="heading-caps">{{ t('common.openingstijden.title') }}</h2>
          <div v-for="tijd in site.openingHours" :key="tijd.day">
            <p class="footer-link">
              {{ t(`common.openingstijden.days.${tijd.day}`) }}: {{ tijd.opens }} - {{ tijd.closes }}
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
            {{ site.address.street }}, {{ site.address.postalCode }} {{ site.address.city }}
          </p>
          <p class="mb-2">
            <i class="bi bi-telephone-fill text-main me-2" aria-hidden="true"></i>
            <a class="footer-inline-link" :href="`tel:${site.phoneIntl}`">{{ site.phone }}</a>
          </p>
          <p class="mb-2">
            <i class="bi bi-envelope-fill text-main me-2" aria-hidden="true"></i>
            <a class="footer-inline-link" :href="`mailto:${site.email}`">{{ site.email }}</a>
          </p>
        </div>
      </div>

      <hr />

      <div class="footer-bottom-row">
        <div class="footer-bottom-left">
          {{ t('common.footer.bottom.copyright') }}
        </div>

        <div class="footer-bottom-center">
          KVK: {{ site.kvk }}
        </div>

        <div class="footer-bottom-right">
          <RouterLink :to="{ name: 'privacy' }">
            {{ t('privacy.meta.nav') }}
          </RouterLink>
          <button type="button" class="footer-cookie-link" @click="openConsent">
            {{ t('common.cookies.footerLink') }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-cookie-link {
  margin-left: 1rem;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}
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