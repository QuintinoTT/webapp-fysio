<script setup>
import { onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { consent } from '@/consent.js'
import site from '@/data/site.json'

const { t } = useI18n()
const { id, url } = site.zorgkaart
const holder = ref(null)
let requested = false

function loadWidget() {
  if (requested || !consent.media || !holder.value) return
  requested = true
  const script = document.createElement('script')
  script.src = `https://www.zorgkaartnederland.nl/zkn/widget/score/t/3/v/2/organisatie/${id}`
  script.async = true
  holder.value.appendChild(script)
}

onMounted(loadWidget)
watch(() => consent.media, loadWidget, { flush: 'post' })
</script>

<template>
  <section id="waarderingen" class="zorgkaart-section">
    <div class="container">
      <div class="row align-items-center g-4">
        <div class="col-lg-7">
          <h2 class="section-title">{{ t('home.zorgkaart.title') }}</h2>
          <p class="fs-5 mb-0">{{ t('home.zorgkaart.text') }}</p>
        </div>
        <div class="col-lg-5">
          <div ref="holder" class="zorgkaart-holder">
            <div v-show="consent.media" :id="`zkn-score-widget-${id}`"></div>
            <a v-if="!consent.media" :href="url" target="_blank" rel="noopener" class="btn btn-brand">
              {{ t('home.zorgkaart.link') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.zorgkaart-section {
  padding: 4rem 0;
}
.zorgkaart-holder {
  max-width: 336px;
  min-height: 216px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
@media (min-width: 992px) {
  .zorgkaart-holder {
    margin-left: auto;
  }
}
</style>
