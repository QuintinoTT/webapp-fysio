<script>
import {defineComponent} from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import LanguageSwitcher from "@/pages/LanguageSwitcher.vue";
import WhatsAppWidget from "@/Widgets/WhatsAppWidget.vue";
import InstagramWidget from "@/Widgets/InstagramWidget.vue";
import FacebookWidget from "@/Widgets/FacebookWidget.vue";
import SocialsWidget from "@/Widgets/SocialsWidget.vue";

export default defineComponent({
  components: {
    SocialsWidget,
    FacebookWidget, InstagramWidget, WhatsAppWidget, LanguageSwitcher, Footer, NavBar }
})
</script>
<template>
  <NavBar></NavBar>
  <RouterView />
  <LanguageSwitcher></LanguageSwitcher>
<!--  <WhatsAppWidget></WhatsAppWidget>-->
<!--  <InstagramWidget></InstagramWidget>-->
<!--  <FacebookWidget></FacebookWidget>-->
  <SocialsWidget></SocialsWidget>
  <Footer></Footer>
</template>
