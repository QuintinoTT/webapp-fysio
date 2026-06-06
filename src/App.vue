<script>
import { defineComponent } from "vue";
import Behandelingen from "@/components/Behandelingen.vue";
import NavBar from "@/components/NavBar.vue";
import Hero from "@/components/Hero.vue";
import Info from "@/components/Info.vue";
import Afspraak from "@/components/Afspraak.vue";
import Footer from "@/components/Footer.vue";

export default defineComponent({
  components: { Afspraak, Info, Home: Hero, NavBar, Behandelingen, Footer }
})
</script>
<template>
  <NavBar></NavBar>
  <Home></Home>
  <behandelingen></behandelingen>
  <Info></Info>
  <Afspraak></Afspraak>
  <Footer></Footer>
</template>
