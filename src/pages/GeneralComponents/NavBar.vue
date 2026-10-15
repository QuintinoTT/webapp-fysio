<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div class="top-bar d-none d-lg-block">
    <div class="container d-flex justify-content-between align-items-center">
      <div>
        <i class="bi bi-geo-alt-fill me-2 text-main"></i> {{ t('common.siteData.address.street') }}, {{ t('common.siteData.address.postalCode') }} {{ t('common.siteData.address.city') }}
      </div>
      <div class="d-flex gap-4">
        <a href="tel:0627500183"><i class="bi bi-telephone-fill me-2 text-main"></i>06 27500183</a>
        <a href="mailto:info@performancefysiotwente.com"><i class="bi bi-envelope-fill me-2 text-main"></i>info@performancefysiotwente.com</a>
      </div>
    </div>
  </div>

  <nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
      <RouterLink to="/"><img src="../../../unused%20images/logoPFT-trimmed.png" height="60" alt="logo"></RouterLink>
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <RouterLink class="nav-link" to="/#behandelingen">{{ t('common.navbar.links.behandelingen') }}</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink class="nav-link" to="/#tarieven">{{ t('common.navbar.links.tarieven') }}</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink class="nav-link" to="/informatie">{{ t('common.navbar.links.informatie') }}</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink class="nav-link" to="/overmij">{{ t('common.navbar.links.overMij') }}</RouterLink>
        </li>
      </ul>
      <RouterLink class="btn btn-brand" to="/contact">{{ t('common.navbar.cta') }}</RouterLink>
    </div>
  </nav>
</template>

<style>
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

.navbar {
  background-color: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  padding: 1rem 0;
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