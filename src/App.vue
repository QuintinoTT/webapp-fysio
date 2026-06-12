<script>
import {defineComponent} from "vue";
import NavBar from "@/components/NavBar.vue";
import Footer from "@/components/Footer.vue";

export default defineComponent({
  components: { Footer, NavBar }
})
</script>
<template>
  <NavBar></NavBar>
  <RouterView />
  <Footer></Footer>
</template>
