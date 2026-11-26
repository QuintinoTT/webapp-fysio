<script>
import { defineComponent, onMounted } from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import FloatingDock from "@/Widgets/FloatingDock.vue";
import CookieBanner from "@/pages/GeneralComponents/CookieBanner.vue";
import { initConsent } from "@/consent.js";
import { useRouteSeo } from "@/seo.js";
import { useI18n } from "vue-i18n";

export default defineComponent({
  components: {
    CookieBanner, FloatingDock, Footer, NavBar
  },
  setup() {
    useRouteSeo()
    const { locale } = useI18n()
    onMounted(() => {
      try {
        const saved = localStorage.getItem('locale')
        if (saved === 'nl' || saved === 'en') locale.value = saved
      } catch {}
      initConsent()
    })
  }
})
</script>
<template>
  <NavBar></NavBar>
  <main>
    <RouterView />
  </main>
  <FloatingDock></FloatingDock>
  <Footer></Footer>
  <CookieBanner></CookieBanner>
</template>