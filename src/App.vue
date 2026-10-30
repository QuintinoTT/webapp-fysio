<script>
import { defineComponent, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import LanguageSwitcher from "@/pages/LanguageSwitcher.vue";
import WhatsAppWidget from "@/Widgets/WhatsAppWidget.vue";
import InstagramWidget from "@/Widgets/InstagramWidget.vue";
import FacebookWidget from "@/Widgets/FacebookWidget.vue";
import { useRouteSeo } from "@/seo.js";

export default defineComponent({
  components: {
    FacebookWidget, InstagramWidget, WhatsAppWidget, LanguageSwitcher, Footer, NavBar },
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
<!--  <LanguageSwitcher></LanguageSwitcher>-->
  <WhatsAppWidget></WhatsAppWidget>
  <InstagramWidget></InstagramWidget>
  <FacebookWidget></FacebookWidget>
  <Footer></Footer>
</template>