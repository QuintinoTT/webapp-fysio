<script>
import { defineComponent, ref } from "vue";
import { useFlyInAnimation } from "@/animations.js";
import Behandelingen from "@/pages/HomeComponents/Behandelingen.vue";
import Hero from "@/pages/HomeComponents/Hero.vue";
import Info from "@/pages/HomeComponents/Info.vue";
import FAQ from "@/pages/HomeComponents/FAQ.vue";
import Zorgverzekeraars from "@/pages/HomeComponents/Zorgverzekeraars.vue";
import Bereikbaarheid from "@/pages/HomeComponents/Bereikbaarheid.vue";

export default defineComponent({
  components: { Bereikbaarheid, Zorgverzekeraars, FAQ, Info, Hero, Behandelingen },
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
  <Zorgverzekeraars></Zorgverzekeraars>
  <div style="width: 100%; height: 10px; background-color: var(--main);"></div>
  <Bereikbaarheid></Bereikbaarheid>
  <FAQ></FAQ>
  </div>
</template>