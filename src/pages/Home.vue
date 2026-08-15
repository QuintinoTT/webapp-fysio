<script>
import { defineComponent } from "vue";
import Behandelingen from "@/pages/HomeComponents/Behandelingen.vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Hero from "@/pages/HomeComponents/Hero.vue";
import Info from "@/pages/HomeComponents/Info.vue";
import Tarieven from "@/pages/HomeComponents/Tarieven.vue";
import FAQ from "@/pages/HomeComponents/FAQ.vue";
import Zorgverzekeraars from "@/pages/HomeComponents/Zorgverzekeraars.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";

export default defineComponent({
  components: { Zorgverzekeraars, FAQ, Info, Hero, NavBar, Behandelingen, Footer, Tarieven }
})
</script>
<template>
  <Hero></Hero>
  <behandelingen></behandelingen>
  <Info></Info>
  <Zorgverzekeraars></Zorgverzekeraars>
  <div style="width: 100%; height: 10px; background-color: var(--main);"></div>
  <Tarieven></Tarieven>
  <FAQ></FAQ>
</template>