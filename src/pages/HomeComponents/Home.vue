<script>
import { defineComponent, ref } from "vue";
import { useFlyInAnimation } from "@/animations.js";
import Behandelingen from "@/pages/HomeComponents/Behandelingen.vue";
import Hero from "@/pages/HomeComponents/Hero.vue";
import Info from "@/pages/HomeComponents/Info.vue";
import FAQ from "@/pages/HomeComponents/FAQ.vue";
import Zorgkaart from "@/pages/HomeComponents/Zorgkaart.vue";
import Zorgverzekeraars from "@/pages/HomeComponents/Zorgverzekeraars.vue";
import Bereikbaarheid from "@/pages/HomeComponents/Bereikbaarheid.vue";

export default defineComponent({
  components: { Bereikbaarheid, Zorgverzekeraars, Zorgkaart, FAQ, Info, Hero, Behandelingen },
  setup() {
    const root = ref(null)
    useFlyInAnimation(root)
    return { root }
  }
})
</script>
<template>
  <div ref="root">
  <Hero></Hero>
  <behandelingen></behandelingen>
  <Info></Info>
  <Zorgkaart></Zorgkaart>
  <Zorgverzekeraars></Zorgverzekeraars>
  <Bereikbaarheid></Bereikbaarheid>
  <div style="width: 100%; height: 10px; background-color: var(--main);"></div>
  <FAQ></FAQ>
  </div>
</template>