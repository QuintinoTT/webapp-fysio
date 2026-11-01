<script>
import { defineComponent, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import LanguageSwitcher from "@/Widgets/LanguageSwitcher.vue";
import SocialsWidget from "@/Widgets/SocialsWidget.vue";
import { useRouteSeo } from "@/seo.js";

export default defineComponent({
  components: {
    SocialsWidget, LanguageSwitcher, Footer, NavBar },
  setup() {
    useRouteSeo()

    const { locale } = useI18n()
    onMounted(() => {
      const saved = localStorage.getItem('locale')
      if (saved && saved !== locale.value) locale.value = saved
    })
  }
})
</script>
<template>
  <NavBar></NavBar>
  <main>
    <RouterView />
  </main>
  <LanguageSwitcher></LanguageSwitcher>
  <SocialsWidget></SocialsWidget>
  <Footer></Footer>
</template>