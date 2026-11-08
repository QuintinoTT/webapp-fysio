<script>
import { defineComponent, ref } from "vue";
import { useFlyInAnimation } from "@/scripts.js";
import Behandelingen from "@/pages/HomeComponents/Behandelingen.vue";
import Hero from "@/pages/HomeComponents/Hero.vue";
import Info from "@/pages/HomeComponents/Info.vue";
import Tarieven from "@/pages/HomeComponents/Tarieven.vue";
import FAQ from "@/pages/HomeComponents/FAQ.vue";
import Zorgverzekeraars from "@/pages/HomeComponents/Zorgverzekeraars.vue";

export default defineComponent({
  components: { Zorgverzekeraars, FAQ, Info, Hero, Behandelingen, Tarieven },
  setup() {
    // One observer for the whole home page, scoped to its own root.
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
  <Tarieven></Tarieven>
  <FAQ></FAQ>
  </div>
</template>