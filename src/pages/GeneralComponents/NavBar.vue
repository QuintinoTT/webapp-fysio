<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { posts } from '@/index.js'
import LanguageSwitcher from '@/Widgets/LanguageSwitcher.vue'
const { t, tm } = useI18n()

const RECENT_POSTS = 3
const route = useRoute()

// Keep the nav short: "Overview" plus the most recent posts.
const blogPosts = computed(() =>
    [...posts]
        .sort((a, b) => String(b.datePublished).localeCompare(String(a.datePublished)))
        .slice(0, RECENT_POSTS)
        .map(post => ({
          title: post.navTitle ?? post.title,
          slug: post.slug
        }))
)

const netwerken = computed(() =>
    tm('common.netwerken.netwerken').map(item => ({
      netwerk: item.netwerk,
      link: item.link
    }))
)

const behandelingen = computed(() =>
    tm('treatments.behandelingen').map(item => ({
      icon: item.icon,
      behandeling: item.behandeling,
      omschrijving: item.omschrijving,
      slug: item.slug
    }))
)

const menuOpen = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 4
}
const activeDropdown = ref(null)

function toggleDropdown(name) {
  activeDropdown.value =
      activeDropdown.value === name ? null : name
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
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
<header class="site-header sticky-top" :class="{ scrolled }">
  <!-- On mobile the top bar holds only the logo; the contact links show from lg up. -->
  <div class="top-bar">
    <div class="container d-flex justify-content-between align-items-center">
      <RouterLink to="/" class="topbar-logo">
        <img src="../../assets/img/logo_vector.svg" height="60" alt="Logo Performance Fysio Twente">
      </RouterLink>
      <div class="d-none d-lg-flex gap-4">
        <a href="https://www.google.com/maps/place/?q=place_id:ChIJCy7aEgK4uEcRzmmYsMHBjnM" class="topbar-link" target="_blank"><i class="bi bi-geo-alt-fill me-2 text-main"></i> {{ t('common.siteData.address.street') }}, {{ t('common.siteData.address.postalCode') }} {{ t('common.siteData.address.city') }}</a>
        <a href="tel:0627500183" class="topbar-link"><i class="bi bi-telephone-fill me-2 text-main"></i>06 27500183</a>
        <a href="mailto:info@performancefysiotwente.com" class="topbar-link"><i class="bi bi-envelope-fill me-2 text-main"></i>info@performancefysiotwente.com</a>
      </div>
    </div>
  </div>

  <nav class="navbar navbar-expand-lg ">
    <div class="container">
      <LanguageSwitcher class="d-lg-none" />

      <button
          class="nav-toggler d-lg-none ms-auto"
          type="button"
          aria-label="Menu"
          aria-controls="main-nav"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
      >
        <i class="bi" :class="menuOpen ? 'bi-x' : 'bi-list'"></i>
      </button>

      <div id="main-nav" class="nav-menu" :class="{ open: menuOpen }">
        <ul class="navbar-nav mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">Home</RouterLink>
          </li>
          <li class="nav-item nav-dropdown">
            <button
                type="button"
                class="nav-link nav-dropdown-toggle"
                aria-haspopup="true"
                aria-controls="behandelingen-dropdown"
                :aria-expanded="activeDropdown === 'behandelingen'"
                @click="toggleDropdown('behandelingen')"
            >
              {{ t('common.navbar.links.behandelingen') }}

              <i class="bi bi-chevron-down nav-chevron" :class="{ open: activeDropdown === 'behandelingen' }"></i>
            </button>

            <ul id="behandelingen-dropdown" class="nav-dropdown-menu" :class="{ show: activeDropdown === 'behandelingen' }">
              <li v-for="item in behandelingen" :key="item.behandeling">
                <RouterLink class="nav-dropdown-item"
                    :to="`/behandelingen/${item.slug}`">
                  {{ item.behandeling }}
                </RouterLink>
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/#tarieven">{{ t('common.navbar.links.tarieven') }}</RouterLink>
          </li>
          <li class="nav-item nav-dropdown">
            <button
                type="button"
                class="nav-link nav-dropdown-toggle"
                aria-haspopup="true"
                aria-controls="netwerken-dropdown"
                :aria-expanded="activeDropdown === 'netwerken'"
                @click="toggleDropdown('netwerken')"
            >
              {{ t('common.netwerken.title') }}

              <i class="bi bi-chevron-down nav-chevron" :class="{ open: activeDropdown === 'netwerken' }"></i>
            </button>

            <ul id="netwerken-dropdown" class="nav-dropdown-menu" :class="{ show: activeDropdown === 'netwerken' }">
              <li v-for="item in netwerken" :key="item.link">
                <a
                    class="nav-dropdown-item"
                    :href="item.link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                  {{ item.netwerk }}
                </a>
              </li>
            </ul>
          </li>
          <li class="nav-item nav-dropdown">
            <button
                type="button"
                class="nav-link nav-dropdown-toggle"
                aria-haspopup="true"
                aria-controls="blog-dropdown"
                :aria-expanded="activeDropdown === 'blog'"
                @click="toggleDropdown('blog')"
            >
              {{ t('blog.name') }}

              <i class="bi bi-chevron-down nav-chevron" :class="{ open: activeDropdown === 'blog' }"></i>
            </button>

            <ul id="blog-dropdown" class="nav-dropdown-menu" :class="{ show: activeDropdown === 'blog' }">
              <li>
                <RouterLink class="nav-dropdown-item" to="/blog">
                  {{ t('blog.navbar') }}
                </RouterLink>
              </li>
              <li v-for="item in blogPosts" :key="item.slug">
                <RouterLink class="nav-dropdown-item" :to="`/blog/${item.slug}`">
                  {{ item.title }}
                </RouterLink>
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/overmij">{{ t('common.navbar.links.overMij') }}</RouterLink>
          </li>
        </ul>
        <div class="nav-actions ms-lg-auto">
          <LanguageSwitcher class="d-none d-lg-inline-flex nav-lang" />
          <a
              class="btn btn-outline-brand"
              href="https://www.google.com/maps/dir/?api=1&destination=Performance+Fysiotherapie+Twente,+Enschede&travelmode=driving"
              target="_blank"
              rel="noopener noreferrer"
          >
            {{ t('common.navbar.route') }}
          </a>
          <RouterLink class="btn btn-brand" to="/contact">
            {{ t('common.navbar.cta') }}
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</header>
</template>


<style scoped>
/* Translucent material: content blurs underneath; the shadow only appears once content scrolls under it. */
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
  padding: 0.5rem 0;
}

.topbar-link {
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
  color: var(--brand-dark);
  text-decoration: none;
  transition: color 0.2s;
}

.navbar {
  background-color: transparent;
  padding: 1rem 0;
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

/* Mobile menu: same short fade + 4px slide on open and on close. */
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
    padding: 0.7rem 1.1rem;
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

.nav-lang {
  align-self: center;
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

/* Dropdowns grow from their trigger: 150ms fade + 4px slide, same motion on close. */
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
  height: 60px;
  width: auto;
}

@media (max-width: 991.98px) {
  .top-bar {
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  }
  .topbar-logo img {
    height: 44px;
  }
  .navbar {
    padding: 0.5rem 0;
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
