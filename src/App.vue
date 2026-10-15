<script>
import { defineComponent, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import LanguageSwitcher from "@/pages/LanguageSwitcher.vue";
import WhatsAppWidget from "@/Widgets/WhatsAppWidget.vue";
import InstagramWidget from "@/Widgets/InstagramWidget.vue";
import FacebookWidget from "@/Widgets/FacebookWidget.vue";
import {useRouteSeo} from "@/seo.js";

export default defineComponent({
  components: {
    FacebookWidget, InstagramWidget, WhatsAppWidget, LanguageSwitcher, Footer, NavBar },
  setup() {
    useRouteSeo()

    // The prerendered HTML is Dutch. Restore the visitor's saved language only after
    // hydration has finished, otherwise the page would not match the server HTML.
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
  <RouterView />
  <LanguageSwitcher></LanguageSwitcher>
  <WhatsAppWidget></WhatsAppWidget>
  <InstagramWidget></InstagramWidget>
  <FacebookWidget></FacebookWidget>
  <Footer></Footer>
</template>