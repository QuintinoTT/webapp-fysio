<script>
import {defineComponent} from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import LanguageSwitcher from "@/pages/LanguageSwitcher.vue";

export default defineComponent({
  components: { LanguageSwitcher, Footer, NavBar }
})
</script>
<template>
  <NavBar></NavBar>
  <RouterView />
  <LanguageSwitcher></LanguageSwitcher>
  <Footer></Footer>
</template>
