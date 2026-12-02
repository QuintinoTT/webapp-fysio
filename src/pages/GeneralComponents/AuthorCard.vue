<script setup>
import { useI18n } from 'vue-i18n'
import site from '@/data/site.json'
import avatar from '@/assets/img/wouter-avatar.webp'

const { t } = useI18n()
</script>

<template>
  <aside class="author-card">
    <img :src="avatar" width="72" height="72" :alt="t('common.author.imageAlt')" loading="lazy" class="author-avatar" />
    <div>
      <p class="author-label mb-1">{{ t('common.author.writtenBy') }}</p>
      <p class="author-name mb-1">{{ site.owner }}, MSc</p>
      <p class="author-role mb-2">{{ t('common.author.role') }} · <span class="text-nowrap">{{ t('common.author.big', { big: site.big }) }}</span></p>
      <RouterLink :to="{ name: 'overmij' }" class="author-link">
        {{ t('common.author.more') }} <i class="bi bi-arrow-right" aria-hidden="true"></i>
      </RouterLink>
    </div>
  </aside>
</template>

<style scoped>
.author-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border: 1px solid #e2e8f0;
  background-color: #fff;
}
.author-avatar { flex-shrink: 0; border-radius: 50%; object-fit: cover; }
.author-label { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; }
.author-name { font-weight: 700; color: var(--brand-dark); }
.author-role { font-size: 0.9rem; color: #475569; }
.author-link { font-weight: 700; color: var(--brand-dark); text-decoration: none; font-size: 0.9rem; }
.author-link:hover { color: var(--main-ink); }
</style>
