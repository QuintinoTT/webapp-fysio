<script setup>
import { ref } from 'vue'
import WhatsAppWidget from './WhatsAppWidget.vue'
import InstagramWidget from './InstagramWidget.vue'
import FacebookWidget from './FacebookWidget.vue'

const isOpen = ref(false)

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function closeMenu() {
  isOpen.value = false
}
</script>

<template>
  <div class="social-fab-wrapper" @mouseleave="closeMenu">
    <transition-group name="pop" tag="div" class="fab-items">
      <FacebookWidget v-if="isOpen" key="facebook" style="--i: 3" />
      <InstagramWidget v-if="isOpen" key="instagram" style="--i: 2" />
      <WhatsAppWidget v-if="isOpen" key="whatsapp" style="--i: 1" />
    </transition-group>

    <button
        class="fab-toggle glass-btn"
        :class="{ open: isOpen }"
        @click="toggleMenu"
        aria-label="Sociale media"
    >
      <i class="bi" :class="isOpen ? 'bi-arrow-down-circle' : 'bi-share-fill'"></i>
    </button>
  </div>
</template>

<style scoped>
.social-fab-wrapper {
  position: fixed;
  bottom: 24px;
  left: 24px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.fab-items {
  display: flex;
  flex-direction: column-reverse;
  gap: 12px;
  margin-bottom: 12px;
}

/* liquid glass — only applied to the toggle button */
.glass-btn {
  position: relative;
  width: 55px;
  height: 55px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  color: #1a1a1a;
  background: transparent;
  box-shadow:
      0 4px 16px rgba(0, 0, 0, 0.12),
      inset 0 1px 1px rgba(255, 255, 255, 0.6),
      inset 0 -1px 1px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.25s ease, transform 0.25s ease;
  cursor: pointer;
  isolation: isolate;
}

.glass-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.55) 0%,
      rgba(255, 255, 255, 0.25) 100%
  );
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  z-index: -2;
}

.glass-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.5), transparent 60%);
  opacity: 0.6;
  transition: opacity 0.3s ease;
  z-index: -1;
}

.glass-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow:
      0 6px 20px rgba(0, 0, 0, 0.15),
      inset 0 1px 1px rgba(255, 255, 255, 0.7),
      inset 0 -1px 1px rgba(0, 0, 0, 0.05);
}

.glass-btn:hover::before {
  background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.65) 0%,
      rgba(255, 255, 255, 0.3) 100%
  );
}

.glass-btn:hover::after {
  opacity: 0.9;
}

.glass-btn:active {
  transform: translateY(0) scale(0.97);
}

.fab-toggle i {
  position: relative;
  z-index: 1;
}

/* staggered pop-in, app-folder style */
.pop-enter-active {
  transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
  transition-delay: calc(0.05s * var(--i));
}
.pop-leave-active {
  transition: all 0.18s ease;
}
.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: scale(0.4) translateY(10px);
}

@media (max-width: 576px) {
  .social-fab-wrapper {
    bottom: 16px;
    left: 16px;
  }
  .fab-toggle {
    width: 48px;
    height: 48px;
    font-size: 1.4rem;
  }
}
</style>