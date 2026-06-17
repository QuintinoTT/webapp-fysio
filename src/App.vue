<script>
import {defineComponent} from "vue";
import NavBar from "@/pages/GeneralComponents/NavBar.vue";
import Footer from "@/pages/GeneralComponents/Footer.vue";

export default defineComponent({
  components: { Footer, NavBar }
})
</script>
<template>
  <NavBar></NavBar>
  <RouterView />
  <Footer></Footer>
</template>
