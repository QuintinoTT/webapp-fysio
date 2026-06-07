<template>
  <div class="top-bar d-none d-lg-block">
    <div class="container d-flex justify-content-between align-items-center">
      <div>
        <i class="bi bi-geo-alt-fill me-2 text-main"></i> Rigtersbleek-Aalten 35, 7521 RA Enschede
      </div>
      <div class="d-flex gap-4">
        <a href="tel:0531234567"><i class="bi bi-telephone-fill me-2 text-main"></i> 06 616156827</a>
        <a href="mailto:info@performancefysiotwente.nl"><i class="bi bi-envelope-fill me-2 text-main"></i>woutersmoors1010@gmail.com</a>
      </div>
    </div>
  </div>

  <nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
      <RouterLink class="navbar-brand" to="/">PERFORMANCE<span style="color: var(--main)">FYSIO</span>TWENTE</RouterLink>
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <RouterLink class="nav-link" to="/">Home</RouterLink>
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
<style>
/* --- Topbar ---*/
.top-bar {
  background-color: var(--brand-dark);
  color: #cbd5e1;
  font-size: 0.85rem;
  padding: 0.5rem 0;
}
.top-bar a {
  color: #cbd5e1;
  text-decoration: none;
  transition: color 0.2s;
}
.top-bar a:hover {
  color: var(--main);
}

/* --- Navbar --- */
.navbar-brand {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  color: var(--brand-dark);
  text-transform: uppercase;
}
.navbar {
  background-color: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  padding: 1rem 0;
}
.navbar-brand {
  font-size: 1.5rem;
  letter-spacing: -0.5px;
}

.nav-link {
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  color: var(--brand-dark) !important;
  font-size: 0.9rem;
  margin: 0 0.5rem;
  position: relative;
}
.nav-link::after {
  content: '';
  position: absolute;
  width: 0; height: 2px;
  bottom: 0; left: 0;
  background-color: var(--main);
  transition: width 0.3s ease;
}
.nav-link:hover::after {
  width: 100%;
}
</style>