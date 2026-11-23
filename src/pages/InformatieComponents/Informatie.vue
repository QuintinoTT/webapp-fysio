<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from "vue-i18n";
import site from '@/data/site.json'

const { t, tm } = useI18n()

const route = useRoute()
const activeTab = ref('klachten')

async function openFromHash(hash) {
  if (hash !== '#klachtenregeling' && hash !== '#huisregels') return
  activeTab.value = hash === '#huisregels' ? 'huisregels' : 'klachten'
  await nextTick()
  document.querySelector(hash)?.scrollIntoView()
}

onMounted(() => openFromHash(route.hash))
watch(() => route.hash, openFromHash)
const klachtenSections = ['doel', 'bespreek', 'formeel', 'extern', 'vertrouwelijk']
const huisregelsSections = ['algemeen', 'afspraken', 'hygiene', 'privacy', 'betaling', 'veiligheid']

</script>
<template>
  <section class="container my-5">
    <div class="text-center mb-5">
      <h1 class="heading-caps">{{ t('informatie.title') }}<span class="text-main">{{ t('informatie.highlight') }}</span></h1>
      <p class="text-muted">{{ t('informatie.subtitle') }}</p>
    </div>

    <ul class="nav nav-tabs" role="tablist">
      <li class="nav-item" role="presentation">
        <button
            class="nav-link"
            :class="{ active: activeTab === 'klachten' }"
            type="button"
            role="tab"
            id="tab-klachten"
            aria-controls="panel-klachten"
            :aria-selected="activeTab === 'klachten'"
            @click="activeTab = 'klachten'"
        >
          {{ t('informatie.tabs.klachten') }}
        </button>
      </li>
      <li class="nav-item" role="presentation">
        <button
            class="nav-link"
            :class="{ active: activeTab === 'huisregels' }"
            type="button"
            role="tab"
            id="tab-huisregels"
            aria-controls="panel-huisregels"
            :aria-selected="activeTab === 'huisregels'"
            @click="activeTab = 'huisregels'"
        >
          {{ t('informatie.tabs.huisregels') }}
        </button>
      </li>
    </ul>

    <div class="p-4 bg-white">
      <div v-if="activeTab === 'klachten'" id="panel-klachten" role="tabpanel" aria-labelledby="tab-klachten">
        <h2 id="klachtenregeling">{{ t('informatie.klachten.title') }}</h2>

        <template v-for="key in klachtenSections" :key="key">
          <h3 class="mt-4">{{ t(`informatie.klachten.sections.${key}.title`) }}</h3>
          <ul>
            <li v-if="key !== 'formeel'">
              {{ t(`informatie.klachten.sections.${key}.text`) }}
            </li>
            <template v-else>
              <li>{{ t('informatie.klachten.sections.formeel.text') }}</li>
              <li>
                {{ t('informatie.klachten.sections.formeel.email') }}
                <a class="text-main" :href="`mailto:${site.email}`">{{ site.email }}</a>
              </li>
              <li>
                {{ t('informatie.klachten.sections.formeel.post') }}
                {{ site.name }}, {{ site.address.street }}, {{ site.address.postalCode }} {{ site.address.city }}
              </li>
              <li>{{ t('informatie.klachten.sections.formeel.termijn') }}</li>
            </template>
          </ul>
        </template>
      </div>

      <div v-if="activeTab === 'huisregels'" id="panel-huisregels" role="tabpanel" aria-labelledby="tab-huisregels">
        <h2 id="huisregels">{{ t('informatie.huisregels.title') }}</h2>

        <template v-for="key in huisregelsSections" :key="key">
          <h3 class="mt-4">{{ t(`informatie.huisregels.sections.${key}.title`) }}</h3>
          <ul>
            <li v-for="(item, i) in tm(`informatie.huisregels.sections.${key}.items`)" :key="i">
              {{ item }}
            </li>
          </ul>
        </template>
      </div>
    </div>
  </section>
</template>
<style scoped>
.nav-tabs .nav-link {
  border: none;
  padding: 0.6rem 1.25rem;
}


.nav-link {
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  color: var(--brand-dark) !important;
  font-size: 0.9rem;
  margin: 0 0.5rem;
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 0; height: 2px;
  bottom: 0; left: 0;
  background-color: var(--main);
  transition: width 0.3s ease;
}

@media (hover: hover) {
  .nav-link:hover::after {
    width: 100%;
  }
}
.nav-link.active::after {
  width: 100%;
}

h3 {
  text-transform: uppercase;
  font-size: 1rem;
  letter-spacing: 0.1em;
  color: var(--main-ink);
}


ul {
  list-style: none;
  padding-left: 0;
  margin: 0.25rem 0 0.75rem;
}

ul li {
  font-size: 0.95rem;
  line-height: 1.7;
  color: #333;
  padding: 0.2rem 0 0.2rem 1.25rem;
  position: relative;
}
</style>