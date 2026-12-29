<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import { getKlachten, getTreatments, posts } from '@/content.js'
const { t, locale } = useI18n()

const RECENT_POSTS = 3
const route = useRoute()

const HOME_TREATMENTS = 6

const dropdowns = computed(() => [
  {
    name: 'behandelingen',
    label: t('behandelingen.meta.nav'),
    overview: { to: { name: 'behandelingen' }, label: t('behandelingen.navbar') },
    items: getTreatments(locale.value).slice(0, HOME_TREATMENTS).map((item) => ({
      key: item.slug,
      to: { name: 'behandeling', params: { slug: item.slug } },
      label: item.card.title
    }))
  },
  {
    name: 'klachten',
    label: t('klachten.meta.nav'),
    overview: { to: { name: 'klachten' }, label: t('klachten.navbar') },
    items: getKlachten(locale.value).map((item) => ({
      key: item.slug,
      to: { name: 'klacht', params: { slug: item.slug } },
      label: item.card.title
    }))
  }
])

const blogPosts = posts.slice(0, RECENT_POSTS).map(post => ({
  title: post.meta.nav ?? post.title,
  slug: post.slug
}))

const menuOpen = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 4
}
const activeDropdown = ref(null)

const canHover = () => window.matchMedia('(hover: hover) and (min-width: 992px)').matches

function toggleDropdown(name, e) {
  if (e?.detail && canHover()) {
    activeDropdown.value = name
    return
  }
  activeDropdown.value =
      activeDropdown.value === name ? null : name
}

function onDropdownEnter(name) {
  if (canHover()) activeDropdown.value = name
}

function onDropdownLeave(name) {
  if (canHover() && activeDropdown.value === name) closeDropdowns()
}

function closeDropdowns() {
  activeDropdown.value = null
}

function onDocumentClick(e) {
  if (!e.target.closest('.nav-dropdown')) {
    closeDropdowns()
  }
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    closeDropdowns()
    menuOpen.value = false
  }
}

function onNavClick(e) {
  if (e.target.closest('a')) {
    closeDropdowns()
    menuOpen.value = false
  }
}

watch(menuOpen, (open) => {
  document.documentElement.classList.toggle('menu-open', open)
})

watch(() => route.fullPath, () => {
  closeDropdowns()
  menuOpen.value = false
})

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.documentElement.classList.remove('menu-open')
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
<header class="site-header sticky-top" :class="{ scrolled }">
  <div class="top-bar">
    <div class="container d-flex justify-content-between align-items-center">
      <RouterLink :to="{ name: 'home' }" class="topbar-logo">
        <img src="../../assets/img/logo_vector.svg" width="240" height="72" alt="Logo Performance Fysio Twente">
      </RouterLink>
      <div class="d-none d-lg-flex gap-4">
        <a :href="site.maps" class="topbar-link" target="_blank" rel="noopener noreferrer"><i class="bi bi-geo-alt-fill me-2 text-main"></i> {{ site.address.street }}, {{ site.address.postalCode }} {{ site.address.city }}</a>
        <a :href="`tel:${site.phoneIntl}`" class="topbar-link"><i class="bi bi-telephone-fill me-2 text-main"></i>{{ site.phone }}</a>
        <a :href="`mailto:${site.email}`" class="topbar-link"><i class="bi bi-envelope-fill me-2 text-main"></i>{{ site.email }}</a>
      </div>

      <button
          class="nav-toggler d-lg-none"
          type="button"
          aria-label="Menu"
          aria-controls="main-nav"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
      >
        <i class="bi" :class="menuOpen ? 'bi-x' : 'bi-list'" aria-hidden="true"></i>
      </button>
    </div>
  </div>

  <nav class="navbar navbar-expand-lg" :class="{ 'menu-open': menuOpen }">
    <div class="container">
      <div id="main-nav" class="nav-menu" :class="{ open: menuOpen }" @click="onNavClick">
        <ul class="navbar-nav mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{ name: 'home' }">{{ t('home.meta.nav') }}</RouterLink>
          </li>
          <li
              v-for="dropdown in dropdowns"
              :key="dropdown.name"
              class="nav-item nav-dropdown"
              @mouseenter="onDropdownEnter(dropdown.name)"
              @mouseleave="onDropdownLeave(dropdown.name)"
          >
            <button
                type="button"
                class="nav-link nav-dropdown-toggle"
                aria-haspopup="true"
                :aria-controls="`${dropdown.name}-dropdown`"
                :aria-expanded="activeDropdown === dropdown.name"
                @click="toggleDropdown(dropdown.name, $event)"
            >
              {{ dropdown.label }}

              <i class="bi bi-chevron-down nav-chevron" :class="{ open: activeDropdown === dropdown.name }"></i>
            </button>

            <ul :id="`${dropdown.name}-dropdown`" class="nav-dropdown-menu" :class="{ show: activeDropdown === dropdown.name }">
              <li>
                <RouterLink class="nav-dropdown-item" :to="dropdown.overview.to">
                  {{ dropdown.overview.label }}
                </RouterLink>
              </li>
              <li v-for="item in dropdown.items" :key="item.key">
                <RouterLink class="nav-dropdown-item" :to="item.to">
                  {{ item.label }}
                </RouterLink>
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{ name: 'vergoedingen' }">{{ t('vergoedingen.meta.nav') }}</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{ name: 'vergoedingen', hash: '#tarieven' }">{{ t('vergoedingen.tarieven.nav') }}</RouterLink>
          </li>
          <li class="nav-item nav-dropdown" @mouseenter="onDropdownEnter('blog')" @mouseleave="onDropdownLeave('blog')">
            <button
                type="button"
                class="nav-link nav-dropdown-toggle"
                aria-haspopup="true"
                aria-controls="blog-dropdown"
                :aria-expanded="activeDropdown === 'blog'"
                @click="toggleDropdown('blog', $event)"
            >
              {{ t('blog.name') }}

              <i class="bi bi-chevron-down nav-chevron" :class="{ open: activeDropdown === 'blog' }"></i>
            </button>

            <ul id="blog-dropdown" class="nav-dropdown-menu" :class="{ show: activeDropdown === 'blog' }">
              <li>
                <RouterLink class="nav-dropdown-item" :to="{ name: 'blog' }">
                  {{ t('blog.navbar') }}
                </RouterLink>
              </li>
              <li v-for="item in blogPosts" :key="item.slug">
                <RouterLink class="nav-dropdown-item" :to="{ name: 'blogpost', params: { slug: item.slug } }">
                  {{ item.title }}
                </RouterLink>
              </li>
            </ul>
          </li>
          <li class="nav-item nav-dropdown" @mouseenter="onDropdownEnter('netwerken')" @mouseleave="onDropdownLeave('netwerken')">
            <button
                type="button"
                class="nav-link nav-dropdown-toggle"
                aria-haspopup="true"
                aria-controls="netwerken-dropdown"
                :aria-expanded="activeDropdown === 'netwerken'"
                @click="toggleDropdown('netwerken', $event)"
            >
              {{ t('netwerken.meta.nav') }}

              <i class="bi bi-chevron-down nav-chevron" :class="{ open: activeDropdown === 'netwerken' }"></i>
            </button>

            <ul id="netwerken-dropdown" class="nav-dropdown-menu" :class="{ show: activeDropdown === 'netwerken' }">
              <li>
                <RouterLink class="nav-dropdown-item" :to="{ name: 'netwerken' }">
                  {{ t('netwerken.back') }}
                </RouterLink>
              </li>
              <li v-for="network in site.networks" :key="network.id">
                <RouterLink class="nav-dropdown-item" :to="{ name: 'netwerk', params: { slug: network.id } }">
                  {{ network.name }}
                </RouterLink>
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{ name: 'overmij' }">{{ t('overmij.meta.nav') }}</RouterLink>
          </li>
        </ul>
        <div class="nav-actions ms-lg-auto">
          <a
              class="btn btn-outline-brand nav-route"
              :href="site.route"
              target="_blank"
              rel="noopener noreferrer"
          >
            {{ t('common.navbar.route') }}
          </a>
          <RouterLink class="btn btn-brand" :to="{ name: 'contact' }">
            {{ t('common.navbar.cta') }}
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</header>
</template>


<style scoped>
.site-header {
  background-color: rgba(255, 255, 255, 0.8);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  backdrop-filter: blur(20px) saturate(180%);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0);
  transition: box-shadow 0.2s ease-out;
}
.site-header.scrolled {
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06), 0 6px 16px rgba(0, 0, 0, 0.06);
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .site-header { background-color: var(--brand-light); }
}

@media (prefers-reduced-transparency: reduce) {
  .site-header {
    background-color: var(--brand-light);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

.top-bar {
  color: var(--brand-dark);
  padding: 0.35rem 0;
}

.topbar-link {
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
  color: var(--brand-dark);
  text-decoration: none;
  transition: color 0.2s;
  white-space: nowrap;
}

@media (min-width: 992px) and (max-width: 1199.98px) {
  .topbar-link {
    font-size: 0.875rem;
  }
}

.navbar {
  background-color: transparent;
  padding: 0.5rem 0;
}

.nav-link {
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  color: var(--brand-dark) !important;
  font-size: 0.9rem;
  margin: 0 0.5rem;
  position: relative;
  white-space: nowrap;
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 0; height: 2px;
  bottom: 0; left: 0;
  background-color: var(--main);
  transition: width 0.3s ease;
}

@media (hover: hover) {
  .topbar-link:hover {
    color: var(--main-ink);
  }
  .nav-link:hover::after {
    width: 100%;
  }
  .nav-dropdown-item:hover {
    color: var(--main-ink);
    background-color: #faf9f7;
  }
}

.nav-toggler {
  background: transparent;
  border: 1px solid var(--main);
  color: var(--main-ink);
  font-size: 1.6rem;
  line-height: 1;
  padding: 0.3rem 0.6rem;
  border-radius: 0;
  cursor: pointer;
  transition: transform 0.1s ease-out;
}
.nav-toggler:active {
  transform: scale(0.94);
}

.nav-menu {
  display: none;
  flex-basis: 100%;
  width: 100%;
  padding-top: 1rem;
  opacity: 0;
  transform: translateY(-4px);
  transform-origin: top right;
  transition:
      opacity 0.15s ease-out,
      transform 0.15s ease-out,
      display 0.15s allow-discrete;
}
.nav-menu.open {
  display: block;
  opacity: 1;
  transform: none;
}
@starting-style {
  .nav-menu.open {
    opacity: 0;
    transform: translateY(-4px);
  }
}

.nav-menu .nav-link {
  margin: 0;
  padding: 0.75rem 0;
  display: inline-block;
}

@media (min-width: 992px) {
  .nav-menu {
    display: flex;
    flex-basis: auto;
    width: auto;
    flex-grow: 1;
    align-items: center;
    padding-top: 0;
    opacity: 1;
    transform: none;
    transition: none;
  }
  .nav-menu .nav-link {
    margin: 0 0.4rem;
    padding: 0.5rem 0;
  }
}

@media (min-width: 992px) and (max-width: 1399.98px) {
  .nav-menu .nav-link {
    margin: 0 0.3rem;
  }
  .nav-actions .btn {
    padding: 0.7rem 1rem;
    font-size: 0.85rem;
  }
}

@media (min-width: 992px) and (max-width: 1199.98px) {
  .nav-menu .nav-link {
    margin: 0 0.2rem;
    font-size: 0.82rem;
  }
  .nav-actions {
    gap: 0.5rem;
    margin-left: 0.5rem;
  }
  .nav-actions .btn {
    padding: 0.6rem 0.75rem;
    font-size: 0.75rem;
    letter-spacing: 0.5px;
  }
}

.nav-actions {
  display: grid;
  grid-auto-flow: row;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.nav-actions .btn {
  text-align: center;
  white-space: nowrap;
  margin: 0;
}

@media (min-width: 992px) {
  .nav-actions {
    grid-auto-flow: column;
    grid-auto-columns: auto;
    gap: 0.75rem;
    margin-top: 0;
    margin-left: 1rem;
  }
}

@media (min-width: 992px) and (max-width: 1279.98px) {
  .nav-route {
    display: none;
  }
}

.nav-dropdown {
  position: relative;
}

.nav-dropdown-toggle {
  background: none;
  border: 0;
  cursor: pointer;
}

.nav-chevron {
  font-size: 0.7rem;
  margin-left: 0.25rem;
  display: inline-block;
  transition: transform 0.15s ease-out;
}
.nav-chevron.open {
  transform: rotate(180deg);
}

.nav-dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 260px;
  margin: 0.5rem 0 0;
  padding: 0.5rem 0;
  list-style: none;
  background: white;
  border-top: 3px solid var(--main);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
  z-index: 1030;
  opacity: 0;
  transform: translateY(-4px);
  transform-origin: top left;
  transition:
      opacity 0.15s ease-out,
      transform 0.15s ease-out,
      display 0.15s allow-discrete;
}
.nav-dropdown-menu.show {
  display: block;
  opacity: 1;
  transform: none;
}
@starting-style {
  .nav-dropdown-menu.show {
    opacity: 0;
    transform: translateY(-4px);
  }
}

.nav-dropdown-item {
  display: block;
  padding: 0.6rem 1.25rem;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  font-size: 0.9rem;
  color: var(--brand-dark);
  text-decoration: none;
  transition: color 0.2s, background-color 0.2s;
}
.nav-dropdown-item:active {
  background-color: var(--main-tint);
}

@media (min-width: 992px) {
  .nav-dropdown-menu::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 100%;
    height: calc(0.5rem + 3px);
  }
  .nav-dropdown-menu:has(> :nth-child(13)) {
    width: 540px;
    columns: 2;
    column-gap: 0;
  }
  .nav-dropdown-menu > li {
    break-inside: avoid;
  }
}

@media (max-width: 991.98px) {
  .nav-dropdown-menu {
    position: static;
    box-shadow: none;
    margin-top: 0;
  }
}

.topbar-logo {
  display: block;
}
.topbar-logo img {
  display: block;
  height: 58px;
  width: auto;
  max-width: 100%;
}

@media (max-width: 991.98px) {
  .topbar-logo {
    min-width: 0;
    margin-right: 12px;
  }
  .topbar-logo img {
    height: 46px;
    max-width: calc(100vw - 32px - 44px - 12px);
  }
  .navbar {
    padding: 0;
  }
  .navbar.menu-open {
    padding: 0 0 0.75rem;
  }
  /* header is sticky, so the open menu must scroll itself; 46px logo + 0.7rem top-bar padding + 0.75rem navbar padding */
  .nav-menu.open {
    max-height: calc(100vh - 46px - 1.45rem);
    max-height: calc(100dvh - 46px - 1.45rem);
    overflow-y: auto;
  }
  .nav-toggler {
    width: 44px;
    height: 44px;
    padding: 0;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-header,
  .nav-menu,
  .nav-dropdown-menu,
  .nav-chevron,
  .nav-toggler,
  .nav-link::after {
    transition: none;
  }
  .nav-menu,
  .nav-dropdown-menu {
    transform: none;
  }
  .nav-toggler:active {
    transform: none;
  }
}
</style>
