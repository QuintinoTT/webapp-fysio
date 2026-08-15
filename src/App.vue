<script>
import {defineComponent} from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import LanguageSwitcher from "@/pages/LanguageSwitcher.vue";
import WhatsAppWidget from "@/pages/WhatsAppWidget.vue";

export default defineComponent({
  components: {WhatsAppWidget, LanguageSwitcher, Footer, NavBar }
})
</script>
<template>
  <NavBar></NavBar>
  <RouterView />
  <LanguageSwitcher></LanguageSwitcher>
<!--  <WhatsAppWidget></WhatsAppWidget>-->
  <Footer></Footer>
</template>
