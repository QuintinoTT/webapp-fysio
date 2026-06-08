<script>
import { defineComponent } from "vue";
import Behandelingen from "@/components/Behandelingen.vue";
import NavBar from "@/components/NavBar.vue";
import Hero from "@/components/Hero.vue";
import Info from "@/components/Info.vue";
import Tarieven from "@/components/Tarieven.vue";
import Footer from "@/components/Footer.vue";

export default defineComponent({
  components: { Info, Hero, NavBar, Behandelingen, Footer, Tarieven }
})
</script>
<template>
  <Hero></Hero>
  <behandelingen></behandelingen>
  <Info></Info>
  <Tarieven></Tarieven>
  <Footer></Footer>
</template>