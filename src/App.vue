<script>
import {defineComponent} from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import LanguageSwitcher from "@/pages/LanguageSwitcher.vue";
import WhatsAppWidget from "@/pages/WhatsAppWidget.vue";
import InstagramWidget from "@/pages/InstagramWidget.vue";
import FacebookWidget from "@/pages/FacebookWidget.vue";

export default defineComponent({
  components: {FacebookWidget, InstagramWidget, WhatsAppWidget, LanguageSwitcher, Footer, NavBar }
})
</script>
<template>
  <NavBar></NavBar>
  <RouterView />
  <LanguageSwitcher></LanguageSwitcher>
  <WhatsAppWidget></WhatsAppWidget>
<!--  <InstagramWidget></InstagramWidget>-->
<!--  <FacebookWidget></FacebookWidget>-->
  <Footer></Footer>
</template>
