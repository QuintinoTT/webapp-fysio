<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({ text: { type: String, required: true } })
const { locale } = useI18n()

const parts = computed(() =>
    props.text
        .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
        .filter(Boolean)
        .map((s) => {
          let m
          if ((m = s.match(/^\*\*([^*]+)\*\*$/))) return { type: 'bold', text: m[1] }
          if ((m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/))) return { type: 'link', text: m[1], to: m[2] }
          return { type: 'text', text: s }
        })
)
</script>

<template>
  <template v-for="(p, i) in parts" :key="i">
    <strong v-if="p.type === 'bold'">{{ p.text }}</strong>
    <a v-else-if="p.type === 'link' && /^https?:/.test(p.to)" :href="p.to" class="rich-link" target="_blank" rel="noopener">{{ p.text }}</a>
    <RouterLink v-else-if="p.type === 'link'" :to="`/${locale}${p.to === '/' ? '' : p.to}`" class="rich-link">{{ p.text }}</RouterLink>
    <template v-else>{{ p.text }}</template>
  </template>
</template>

<style scoped>
.rich-link {
  color: var(--brand-dark);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--main);
  text-underline-offset: 3px;
  transition: color 0.2s;
}
.rich-link:hover { color: var(--main-ink); }
</style>