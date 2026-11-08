<script>
import { defineComponent } from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";
import SocialsWidget from "@/Widgets/SocialsWidget.vue";
import FloatingDock from "@/Widgets/FloatingDock.vue";
import { useRouteSeo } from "@/seo.js";

export default defineComponent({
  components: {
    SocialsWidget, FloatingDock, Footer, NavBar },
  setup() {
    useRouteSeo()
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