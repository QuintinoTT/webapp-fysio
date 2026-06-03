<template>
  <div class="navbar-base">
    <nav>
      <a><RouterLink to="/1">Design 2</RouterLink></a>
      <a><RouterLink to="/2">Design 3</RouterLink></a>
      <a><RouterLink to="/3">Design 5</RouterLink></a>
    </nav>
  </div>
  <RouterView/>
</template>
<style>
.navbar-base {
  background-color: #0a0a0a;
  padding: 0 20px;
}

nav {
  padding: 15px 10px;
  text-align: center;
}
a {
  padding: 0 10px;
}
</style>