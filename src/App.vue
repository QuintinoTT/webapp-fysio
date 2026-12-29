<script>
import { defineComponent, onMounted } from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import FloatingDock from "@/Widgets/FloatingDock.vue";
import CookieBanner from "@/pages/GeneralComponents/CookieBanner.vue";
import { initConsent } from "@/consent.js";
import { useRouteSeo } from "@/seo.js";

export default defineComponent({
  components: {
    CookieBanner, FloatingDock, Footer, NavBar
  },
  setup() {
    useRouteSeo()
    onMounted(() => {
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