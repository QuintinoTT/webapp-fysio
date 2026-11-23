<script setup>
import { useI18n } from "vue-i18n";
import { useFlyInAnimation } from "@/animations.js";
import {computed} from "vue";
import site from "@/data/site.json";

useFlyInAnimation()

const { t, tm } = useI18n();
const stats = computed(() => tm("overmij.stats"))
const credentials = computed(() => tm("overmij.credentials.items"))
</script>
<template>
    <section class="overmij-hero">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-5 mb-lg-0">
            <p class="overmij-eyebrow">{{ t('overmij.eyebrow') }}</p>
            <h1 class="overmij-hero-title anim-fly-left">
              {{ t('overmij.title') }}
              <br>
              <span class="text-main">{{ t('overmij.name') }}</span>
            </h1>
          </div>
          <div class="col-lg-5 offset-lg-1">
            <div class="image-frame">
              <img class="img-fluid" src="../../assets/img/fysio_3.webp" width="1200" height="1200" :alt="t('overmij.imageAlt')">
              <div class="hero-stat-badge">
                <span class="hero-stat-number">{{stats[0].number}}</span>
                <span class="hero-stat-label">{{stats[0].label}}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="stat-bar">
      <div class="container">
        <div class="row text-center g-0">
          <div v-for="(stat, i) in stats" :key="i" class="col-6 col-md-3 stat-item">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <section id="verhaal" class="verhaal-section py-5 my-4">
      <div class="container">
        <div class="row align-items-center gy-5 gx-lg-5">
          <div class="col-lg-5">
            <div class="verhaal-quote-block anim-fly-left">
              <p class="verhaal-quote">"{{ t('overmij.quote') }}"</p>
              <span class="verhaal-quote-attr">{{ t('overmij.quoteAuthor') }}</span>
            </div>
          </div>
          <div class="col-lg-6 offset-lg-1">
            <h2 class="section-title">{{ t('overmij.story.title') }} <span class="text-main">{{ t('overmij.story.highlight') }}</span></h2>
            <p class="verhaal-body">
              {{ t('overmij.story.paragraph1') }}
            </p>

            <p class="verhaal-body">
              {{ t('overmij.story.paragraph2') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="credentials-section py-5">
      <div class="container">
        <h2 class="section-title mb-4">{{ t('overmij.credentials.title') }} <span class="text-main">{{ t('overmij.credentials.highlight') }}</span></h2>
        <div class="row g-4">
          <div v-for="(item, i) in credentials" :key="i" class="col-md-6 col-lg-4">
            <a class="credential-card h-100" :href="site.credentialLinks[i]" target="_blank" rel="noopener">
              <i class="bi credential-icon" :class="item.icon"></i>
              <h3 class="credential-title">{{ t(`overmij.credentials.items.${i}.title`) }}</h3>
              <p class="credential-text mb-0">{{ t(`overmij.credentials.items.${i}.text`, { big: site.big }) }}</p>
              <i class="bi bi-box-arrow-up-right credential-arrow"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>
.overmij-hero {
  padding: 5rem 0 4rem;
  background-color: #f8fafc;
  overflow: clip;
}

.overmij-eyebrow {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--main-ink);
  margin-bottom: 1rem;
}

.overmij-hero-title {
  text-transform: uppercase;
  letter-spacing: -0.01em;
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--brand-dark);
  margin-bottom: 1.5rem;
}

.image-frame {
  position: relative;
}
.image-frame img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
}

.image-frame::before {
  content: '';
  position: absolute;
  top: -12px; right: -12px;
  width: 80px; height: 80px;
  border-top: 3px solid var(--main);
  border-right: 3px solid var(--main);
  z-index: 2;
}
.image-frame::after {
  content: '';
  position: absolute;
  bottom: -12px; left: -12px;
  width: 80px; height: 80px;
  border-bottom: 3px solid var(--main);
  border-left: 3px solid var(--main);
  z-index: 2;
}

.hero-stat-badge {
  position: absolute;
  bottom: -1.5rem;
  right: -1rem;
  background-color: var(--main-deep);
  color: white;
  padding: 1rem 1.4rem;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.1;
}

.hero-stat-number {
  font-family: 'Montserrat', sans-serif;
  font-size: 2rem;
  font-weight: 800;
}

.hero-stat-label {
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.stat-bar {
  background-color: var(--brand-dark);
  padding: 2.5rem 0;
}

.stat-item {
  padding: 1rem;
  border-right: 1px solid rgba(255,255,255,0.08);
}

.stat-item:last-child {
  border-right: none;
}

.stat-number {
  font-family: 'Montserrat', sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--main-ink);
  line-height: 1;
  margin-bottom: 0.3rem;
}

.stat-label {
  font-size: 0.8rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.verhaal-section {
  background-color: white;
}

.verhaal-quote-block {
  background-color: var(--brand-dark);
  padding: 2.5rem 2rem;
  position: relative;
}

.verhaal-quote {
  font-size: 1.2rem;
  line-height: 1.7;
  color: #e2e8f0;
  font-style: italic;
  margin-bottom: 1.2rem;
}

.verhaal-quote-attr {
  font-size: 0.8rem;
  color: #64748b;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.verhaal-body {
  color: #475569;
  font-size: 1rem;
  line-height: 1.8;
  margin-bottom: 1.2rem;
}

.credentials-section {
  background-color: #f8fafc;
}

.credential-card {
  display: block;
  position: relative;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
  background-color: white;
  border-top: 3px solid var(--main);
  padding: 1.75rem 1.5rem;
}

.credential-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}

.credential-arrow {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  color: #94a3b8;
}

.credential-icon {
  font-size: 1.8rem;
  color: var(--main-ink);
}

.credential-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--brand-dark);
  margin: 0.75rem 0 0.5rem;
}

.credential-text {
  color: #475569;
  font-size: 0.95rem;
  line-height: 1.7;
}
</style>