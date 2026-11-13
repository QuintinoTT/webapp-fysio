<script>
import { defineComponent, onMounted } from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import SocialsWidget from "@/Widgets/SocialsWidget.vue";
import FloatingDock from "@/Widgets/FloatingDock.vue";
import { useRouteSeo } from "@/seo.js";
import { useI18n } from "vue-i18n";

export default defineComponent({
  components: {
    SocialsWidget, FloatingDock, Footer, NavBar },
  setup() {
    useRouteSeo()
    const { locale } = useI18n()
    onMounted(() => {
      try {
        const saved = localStorage.getItem('locale')
        if (saved === 'nl' || saved === 'en') locale.value = saved
      } catch {}
    })
  }
})
</script>
<template>
  <NavBar></NavBar>
  <main>
    <RouterView />
  </main>
  <SocialsWidget></SocialsWidget>
  <FloatingDock></FloatingDock>
  <Footer></Footer>
</template>