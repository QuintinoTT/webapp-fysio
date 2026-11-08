<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const open = ref(false)
const root = ref(null)

const whatsappLink = computed(() => {
  const clean = t('common.siteData.phone').replace(/[^0-9]/g, '')
  const international = clean.startsWith('31') ? clean : '31' + clean.replace(/^0/, '')
  return `https://wa.me/${international}`
})

const links = computed(() => [
  {
    key: 'whatsapp',
    href: whatsappLink.value,
    icon: 'bi-whatsapp',
    label: t('common.socials.whatsapp'),
  },
  {
    key: 'instagram',
    href: t('common.siteData.instagram'),
    icon: 'bi-instagram',
    label: t('common.socials.instagram'),
  },
  {
    key: 'facebook',
    href: t('common.siteData.facebook'),
    icon: 'bi-facebook',
    label: t('common.socials.facebook'),
  },
])

function onDocumentClick(e) {
  if (root.value && !root.value.contains(e.target)) open.value = false
}
function onKeydown(e) {
  if (e.key === 'Escape') open.value = false
}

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
  <div ref="root" class="social-widget" :class="{ open }">
    <ul class="social-list" id="social-list" :inert="!open">
      <li
          v-for="(link, i) in links"
          :key="link.key"
          :style="{ '--i': i }"
      >
        <a
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="social-icon"
            :class="link.key"
            :aria-label="link.label"
        >
          <i class="bi" :class="link.icon" aria-hidden="true"></i>
        </a>
      </li>
    </ul>

    <button
        type="button"
        class="social-icon social-toggle"
        :aria-label="open ? t('common.socials.close') : t('common.socials.toggle')"
        aria-controls="social-list"
        :aria-expanded="open"
        @click="open = !open"
    >
      <i class="bi" :class="open ? 'bi-x-lg' : 'bi-chat-dots-fill'" aria-hidden="true"></i>
    </button>
  </div>
</template>

<style scoped>
.social-widget {
  position: fixed;
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  left: 24px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.social-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-icon {
  width: 55px;
  height: 55px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.6rem;
  border: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.1s ease-out, background-color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}
.social-icon:active {
  transform: scale(0.94);
}

.social-toggle {
  background-color: var(--main);
}

.social-list li {
  opacity: 0;
  visibility: hidden;
  transform: translateY(20px) scale(0.6);
  transition:
      opacity 0.25s ease,
      transform 0.25s ease,
      visibility 0s linear 0.25s;
  transition-delay: calc((2 - var(--i)) * 0.04s), calc((2 - var(--i)) * 0.04s), 0.25s;
}
.social-widget.open .social-list li {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-delay: calc(var(--i) * 0.05s), calc(var(--i) * 0.05s), 0s;
}

.whatsapp  { background-color: #25d366; }

.instagram {
  background: radial-gradient(
      circle at 30% 107%,
      #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%
  );
}

.facebook  { background-color: #1877f2; }

@media (hover: hover) {
  .social-icon:hover {
    transform: scale(1.08);
    color: white;
  }
  .social-icon:active {
    transform: scale(0.94);
  }
  .whatsapp:hover { background-color: #1ebe5b; }
  .facebook:hover { background-color: #0a5ecb; }
}

@media (max-width: 576px) {
  .social-widget { bottom: calc(16px + env(safe-area-inset-bottom, 0px)); left: 16px; }
  .social-icon {
    width: 48px;
    height: 48px;
    font-size: 1.4rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .social-list li,
  .social-icon { transition: none; }
  .social-icon:hover,
  .social-icon:active { transform: none; }
}
</style>