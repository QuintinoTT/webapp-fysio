<script>
import { defineComponent } from "vue";
import Behandelingen from "@/pages/HomeComponents/Behandelingen.vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Hero from "@/pages/HomeComponents/Hero.vue";
import Info from "@/pages/HomeComponents/Info.vue";
import Tarieven from "@/pages/HomeComponents/Tarieven.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";

export default defineComponent({
  components: { Info, Hero, NavBar, Behandelingen, Footer, Tarieven }
})
</script>
<template>
  <Hero></Hero>
  <behandelingen></behandelingen>
  <Info></Info>
  <Tarieven></Tarieven>
</template>