<template>
  <div class="position-fixed top-0 start-0 w-100" id="navTrigger"></div>

  <nav id="navbar" class="navbar navbar-expand-lg navbar-dark bg-dark position-fixed top-0 start-0 w-100">
    <div class="container-fluid">

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
        <span class="navbar-toggler-icon">button</span>
      </button>

      <div class="collapse navbar-collapse" id="navbarContent">
        <ul class="navbar-nav mx-auto">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/design-2">Design 1</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/design-2">Design 2</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/design-2">Design 3</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  <RouterView/>
</template>
<style>
  #navbar {
    transform: translateY(-100%);
    transition: transform .3s ease;
    z-index: 1051;
  }

  #navTrigger:hover + #navbar, #navbar:hover {
    transform: translateY(0);
  }

  #navTrigger {
    height: 20px;
    z-index: 1050;
  }
</style>
<script setup lang="ts">
</script>