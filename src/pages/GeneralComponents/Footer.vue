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

const behandelingen = computed(() =>
    tm('treatments.behandelingen').map(item => ({
      behandeling: item.behandeling,
      slug: item.slug
    }))
)
</script>
<template>
  <footer id="footer">
    <div class="container">
      <div class="row gy-4">

        <div class="col-lg-3">
          <h2>{{ t('common.footer.behandelingen.title') }}</h2>
          <div v-for="(item, i) in behandelingen" :key="i">
            <RouterLink :to="`/behandelingen/${item.slug}`" class="footer-link">{{ item.behandeling }}</RouterLink>
          </div>
        </div>

        <div class="col-lg-3">
          <h2>{{ t('common.openingstijden.title') }}</h2>
          <div v-for="(tijd, i) in openingstijden" :key="i">
            <p class="footer-link">{{ tijd.dag }}: {{ tijd.openingstijd }}</p>
          </div>
        </div>

        <div class="col-lg-3">
          <h2>{{ t('common.netwerken.title') }}</h2>
          <div v-for="item in netwerken" :key="item">
            <a
                class="footer-link"
               :href="item.link"
               target="_blank"
            >
              {{ item.netwerk }}
            </a>
          </div>
        </div>

        <div class="col-lg-3">
          <h2>{{ t('common.footer.contactFooter.title') }}</h2>
          <p class="mb-2"><i class="bi bi-geo-alt-fill text-main me-2"></i>Rigtersbleek-Aalten 35<br><span class="ms-4">7521 RA Enschede </span></p>
          <p class="mb-2"><i class="bi bi-telephone-fill text-main me-2"></i>06 27500183</p>
          <p class="mb-4"><i class="bi bi-envelope-fill text-main me-2"></i> info@performancefysiotwente.com</p>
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
</style>