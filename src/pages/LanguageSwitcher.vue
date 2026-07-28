<script setup>
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

function setLocale(lang) {
  locale.value = lang
  localStorage.setItem('locale', lang)
}

</script>

<template>
  <div class="dropdown lang-switcher">
    <button
        class="btn btn-outline-secondary dropdown-toggle shadow"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
    >
      {{ locale === 'nl' ? '🇳🇱 NL' : '🇬🇧 EN' }}
    </button>
    <ul class="dropdown-menu dropdown-menu-end">
      <li>
        <button
            class="dropdown-item"
            :class="{ active: locale === 'nl' }"
            type="button"
            @click="setLocale('nl')"
        >
          🇳🇱 Nederlands
        </button>
      </li>
      <li>
        <button
            class="dropdown-item"
            :class="{ active: locale === 'en' }"
            type="button"
            @click="setLocale('en')"
        >
          🇬🇧 English
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.lang-switcher {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 1050;
}
</style>