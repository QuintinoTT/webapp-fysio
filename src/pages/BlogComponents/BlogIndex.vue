<script setup>
import { useI18n } from 'vue-i18n'
import { posts } from '@/content.js'
const { t } = useI18n()
</script>

<template>
  <section class="py-5">
    <div class="container">
      <h1 class="mb-3 heading-caps">{{ t('blog.title') }}</h1>
      <p class="mb-5 fs-5" style="max-width: 700px;">{{ t('blog.subtitle') }}</p>

      <div class="row g-4">
        <div class="col-md-6 col-lg-4" v-for="post in posts" :key="post.slug">
          <RouterLink :to="{ name: 'blogpost', params: { slug: post.slug } }" style="text-decoration: none;">
            <article class="blog-card h-100" lang="nl">
              <img v-if="post.image" :src="post.image" :alt="post.imageAlt" class="blog-card-img" loading="lazy" />
              <h2 class="blog-card-title">{{ post.title }}</h2>
              <p class="mb-3">{{ post.meta.description }}</p>
              <span class="read-more">{{ t('blog.readMore') }} <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
            </article>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.blog-card {
  background: white;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  color: var(--brand-dark);
  position: relative;
  overflow: hidden;
  transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
}
.blog-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 4px; height: 100%;
  background-color: var(--main);
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.3s ease;
}
@media (hover: hover) {
  .blog-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
  .blog-card:hover::before { transform: scaleY(1); }
  .blog-card:hover:active { transform: translateY(-5px) scale(0.97); }
}
@media (prefers-reduced-motion: reduce) {
  .blog-card, .blog-card::before { transition: none; }
  .blog-card:hover, .blog-card:hover:active, .blog-card:active { transform: none; }
}
.blog-card-img {
  display: block;
  width: calc(100% + 4rem);
  max-width: none;
  height: 240px;
  object-fit: contain;
  background-color: #f1efec;
  margin: -2rem -2rem 1.5rem;
}
.blog-card-title { font-size: 1.2rem; }
.read-more {
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--main-ink);
}
</style>