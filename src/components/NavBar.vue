<template>
  <div class="top-bar d-none d-lg-block">
    <div class="container d-flex justify-content-between align-items-center">
      <div>
        <i class="bi bi-geo-alt-fill me-2 text-orange"></i> Rigtersbleek-Aalten 35, 7521 RA Enschede
      </div>
      <div class="d-flex gap-4">
        <a href="tel:0531234567"><i class="bi bi-telephone-fill me-2 text-orange"></i> 06 616156827</a>
        <a href="mailto:info@performancefysiotwente.nl"><i class="bi bi-envelope-fill me-2 text-orange"></i>woutersmoors1010@gmail.com</a>
      </div>
    </div>
  </div>

  <nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
      <RouterLink class="navbar-brand" to="/home">PERFORMANCE<span style="color: var(--main)">FYSIO</span>TWENTE</RouterLink>
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <RouterLink class="nav-link" to="/home">Home</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink class="nav-link" to="/behandelingen">Behandelingen</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink class="nav-link" to="/tarieven">Tarieven</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink class="nav-link" to="/contact">Contact</RouterLink>
        </li>
      </ul>
      <RouterLink class="btn btn-brand" to="/contact">Maak Afspraak</RouterLink>
    </div>
  </nav>
</template>