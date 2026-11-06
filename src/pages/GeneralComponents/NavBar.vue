<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { posts } from '@/index.js'
const { t, tm } = useI18n()
const route = useRoute()

const blogPosts = computed(() =>
    posts.map(post => ({
      title: post.title.replace(/\s+in Enschede$/i, ''),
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
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
<header class="site-header sticky-top">
  <div class="top-bar d-none d-lg-block ">
    <div class="container d-flex justify-content-between align-items-center">
      <div>
        <RouterLink to="/"><img src="../../assets/img/logoPFT-trimmed.webp" height="60" width="181" alt="logo"></RouterLink>

      </div>
      <div class="d-flex gap-4">
        <a href="https://www.google.com/maps/place/?q=place_id:ChIJCy7aEgK4uEcRzmmYsMHBjnM" class="topbar-link" target="_blank"><i class="bi bi-geo-alt-fill me-2 text-main"></i> {{ t('common.siteData.address.street') }}, {{ t('common.siteData.address.postalCode') }} {{ t('common.siteData.address.city') }}</a>
        <a href="tel:0627500183" class="topbar-link"><i class="bi bi-telephone-fill me-2 text-main"></i>06 27500183</a>
        <a href="mailto:info@performancefysiotwente.com" class="topbar-link"><i class="bi bi-envelope-fill me-2 text-main"></i>info@performancefysiotwente.com</a>
      </div>
    </div>
  </div>

  <nav class="navbar navbar-expand-lg ">
    <div class="container">
      <RouterLink to="/" class="nav-logo d-lg-none">
        <img
            src="../../assets/img/logoPFT-trimmed.webp"
            height="44"
            alt="Logo Performance Fysio Twente"
        >
      </RouterLink>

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
                aria-controls="netwerken-dropdown"
                :aria-expanded="activeDropdown === 'behandelingen'"
                @click="toggleDropdown('behandelingen')"
            >
              {{ t('treatments.name') }}

              <i class="bi bi-chevron-down nav-chevron" :class="{ open: activeDropdown === 'behandelingen' }"></i>
            </button>

            <ul id="netwerken-dropdown" class="nav-dropdown-menu" :class="{ show: activeDropdown === 'behandelingen' }">
              <li v-for="item in behandelingen" :key="item.behandeling">
                <RouterLink class="nav-dropdown-item"
                    :to="`/behandelingen/${item.slug}`">
                  {{ item.behandeling }}
                </RouterLink>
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
          <li class="nav-item">
            <RouterLink class="nav-link" to="/informatie">{{ t('common.navbar.links.informatie') }}</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/overmij">{{ t('common.navbar.links.overMij') }}</RouterLink>
          </li>
        </ul>
        <div class="nav-actions ms-lg-auto">
          <a
              class="btn btn-brand"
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
.top-bar {
  background-color: var(--brand-light);
  color: var(--brand-dark);
  padding: 0.5rem 0;
  position: relative;
  z-index: 1040;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.topbar-link {
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
  color: var(--brand-dark);
  text-decoration: none;
  transition: color 0.2s;
}
.topbar-link:hover {
  color: var(--main);
}
.navbar {
  background-color: var(--brand-light);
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

.nav-toggler {
  background: transparent;
  border: 1px solid var(--main);
  color: var(--main);
  font-size: 1.6rem;
  line-height: 1;
  padding: 0.3rem 0.6rem;
  border-radius: 0;
  cursor: pointer;
}

.nav-menu {
  display: none;
  flex-basis: 100%;
  width: 100%;
  padding-top: 1rem;
}
.nav-menu.open {
  display: block;
}
.nav-menu .nav-link {
  margin: 0;
  padding: 0.75rem 0;
  display: inline-block;
}
.nav-menu .nav-cta {
  display: block;
  text-align: center;
  margin-top: 0.5rem;
}

@media (min-width: 992px) {
  .nav-menu {
    display: flex;
    flex-basis: auto;
    width: auto;
    flex-grow: 1;
    align-items: center;
    padding-top: 0;
  }
  .nav-menu .nav-link {
    margin: 0 0.5rem;
    padding: 0.5rem 0;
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
    grid-auto-columns: 1fr;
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
  transition: transform 0.2s ease;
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
}
.nav-dropdown-menu.show {
  display: block;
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
.nav-dropdown-item:hover {
  color: var(--main);
  background-color: #faf9f7;
}

@media (max-width: 992px) {
  .nav-dropdown-menu {
    position: static;
    box-shadow: none;
    margin-top: 0;
  }
}

.nav-logo img {
  display: block;
  height: 44px;
  width: auto;
}

</style>