<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NotFound from '@/pages/GeneralComponents/NotFound.vue'
import AuthorCard from '@/pages/GeneralComponents/AuthorCard.vue'
import RichText from '@/pages/BlogComponents/RichText.vue'
import site from '@/data/site.json'
import { posts, getPost, getTreatment } from '@/content.js'

const route = useRoute()
const { t, locale } = useI18n()

const post = computed(() => getPost(route.params.slug))
const others = computed(() => posts.filter((p) => p.slug !== route.params.slug).slice(0, 3))
const treatment = computed(() => getTreatment(post.value?.treatmentSlug, locale.value))

const date = computed(() =>
    post.value
        ? new Intl.DateTimeFormat(locale.value === 'en' ? 'en-GB' : 'nl-NL', {
          dateStyle: 'long',
          timeZone: 'UTC'
        }).format(new Date(post.value.datePublished))
        : ''
)
</script>

<template>
  <div v-if="post">
    <header class="blog-hero">
      <div class="container py-5">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><RouterLink :to="{ name: 'home' }">Home</RouterLink></li>
            <li class="breadcrumb-item"><RouterLink :to="{ name: 'blog' }">{{ t('blog.name') }}</RouterLink></li>
            <li class="breadcrumb-item active" aria-current="page">{{ post.meta.nav ?? post.title }}</li>
          </ol>
        </nav>
        <h1 lang="nl">{{ post.title }}</h1>
        <p class="blog-date">{{ t('common.author.by') }} <RouterLink :to="{ name: 'overmij' }">{{ site.owner }}</RouterLink> · {{ t('blog.published') }} <time :datetime="post.datePublished">{{ date }}</time></p>
      </div>
    </header>

    <article class="py-5" lang="nl">
      <div class="container">
        <div style="max-width: 800px;">
          <figure v-if="post.image" class="blog-figure blog-figure-hero">
            <img :src="post.image" :alt="post.imageAlt" fetchpriority="high" />
          </figure>

          <p class="fs-5" v-for="(text, i) in post.intro" :key="`intro-${i}`">
            <RichText :text="text" />
          </p>

          <section v-for="(section, i) in post.sections" :key="i" class="mt-5">
            <h2 class="blog-h2">{{ section.heading }}</h2>
            <figure v-if="section.image" class="blog-figure">
              <img :src="section.image" :alt="section.imageAlt" loading="lazy" />
              <figcaption v-if="section.imageCaption">{{ section.imageCaption }}</figcaption>
            </figure>
            <template v-for="(block, j) in section.body" :key="j">
              <ul v-if="Array.isArray(block)" class="blog-list fs-5">
                <li v-for="(item, k) in block" :key="k"><RichText :text="item" /></li>
              </ul>
              <p v-else class="fs-5"><RichText :text="block" /></p>
            </template>
          </section>

          <AuthorCard class="mt-5" />

          <div v-if="treatment" class="blog-callout">
            <RouterLink :to="{ name: 'behandeling', params: { slug: treatment.slug } }">
              {{ t('blog.relatedTreatment') }}: {{ treatment.hero.title }}
              <i class="bi bi-arrow-right"></i>
            </RouterLink>
          </div>
        </div>
      </div>
    </article>

    <section class="py-5">
      <div class="container">
        <h2 class="blog-h2 mb-4">{{ t('blog.moreArticles') }}</h2>
        <ul class="list-unstyled d-flex flex-wrap gap-2 gap-md-3 mb-0">
          <li v-for="p in others" :key="p.slug">
            <RouterLink :to="{ name: 'blogpost', params: { slug: p.slug } }" class="blog-link" lang="nl">{{ p.title }}</RouterLink>
          </li>
        </ul>
      </div>
    </section>
  </div>

  <NotFound v-else />
</template>

<style scoped>
.blog-hero { background-color: var(--brand-dark); color: white; }
.blog-hero h1 { color: white; }
.blog-hero .breadcrumb { --bs-breadcrumb-divider-color: #64748b; margin-bottom: 1.5rem; }
.blog-hero .breadcrumb-item a { color: #cbd5e1; text-decoration: none; }
.blog-hero .breadcrumb-item a:hover { color: var(--main-ink); }
.blog-hero .breadcrumb-item.active { color: var(--main-ink); }
.blog-date { color: #94a3b8; font-size: 0.85rem; margin: 1rem 0 0; }
.blog-date a { color: #cbd5e1; }

.blog-h2 { font-size: 1.6rem; }

.blog-figure { margin: 0 0 1.5rem; }
.blog-figure-hero { margin-bottom: 2rem; }
.blog-figure img {
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 480px;
}
.blog-figure figcaption { font-size: 0.85rem; color: #64748b; margin-top: 0.5rem; }

.blog-list { padding-left: 1.25rem; margin-bottom: 1rem; }
.blog-list li { margin-bottom: 0.35rem; }

.blog-callout {
  margin-top: 3rem;
  padding: 1.25rem 1.5rem;
  border-left: 4px solid var(--main);
  background-color: #faf9f7;
}
.blog-callout a { color: var(--brand-dark); font-weight: 700; text-decoration: none; }
.blog-callout a:hover { color: var(--main-ink); }

.blog-cta { background-color: #f8f8f7; }

.blog-link {
  display: inline-block;
  padding: 0.4rem 1rem;
  border: 1px solid #e2e8f0;
  color: var(--brand-dark);
  text-decoration: none;
  font-size: 0.9rem;
  transition: border-color 0.2s, color 0.2s;
}
.blog-link:hover { border-color: var(--main); color: var(--main-ink); }
</style>