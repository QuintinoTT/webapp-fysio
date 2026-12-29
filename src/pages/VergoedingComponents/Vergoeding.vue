<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import data from '@/data/zorgverzekeraars.json'
import site from '@/data/site.json'
import Tarieven from '@/pages/VergoedingComponents/Tarieven.vue'

const { t, tm, locale } = useI18n()

const statuses = ['bevestigd', 'referentie', 'controleren']
    .filter((s) => data.insurers.some((ins) => ins.status === s))

const query = ref('')
const status = ref('alle')

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '')

const insurers = computed(() => {
  const q = norm(query.value)
  return data.insurers.filter((ins) =>
      (status.value === 'alle' || ins.status === status.value) &&
      (!q || norm(ins.name).includes(q) || ins.packages.some((p) => norm(p.name).includes(q)))
  )
})

const note = (ins) => ins.note?.[locale.value] ?? ins.note?.nl

const checkedOn = computed(() =>
    new Intl.DateTimeFormat(locale.value === 'en' ? 'en-GB' : 'nl-NL', {
      dateStyle: 'long',
      timeZone: 'UTC'
    }).format(new Date(data.checkedOn))
)

function reset() {
  query.value = ''
  status.value = 'alle'
}
</script>

<template>
  <div>
    <section class="vg-hero">
      <div class="container py-5">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><RouterLink :to="{ name: 'home' }">Home</RouterLink></li>
            <li class="breadcrumb-item active" aria-current="page">{{ t('vergoedingen.breadcrumb') }}</li>
          </ol>
        </nav>
        <h1>{{ t('vergoedingen.hero.title') }}</h1>
        <p class="lead">{{ t('vergoedingen.hero.subtitle') }}</p>
        <div class="d-flex flex-wrap gap-3 mt-4">
          <RouterLink to="#verzekeraars" class="btn btn-brand">{{ t('vergoedingen.hero.ctaInsurers') }}</RouterLink>
          <RouterLink to="#tarieven" class="btn btn-outline-brand vg-btn-light">{{ t('vergoedingen.rules.pricingLink') }}</RouterLink>

        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="row gy-4 gx-lg-5">
          <div class="col-lg-7">
            <h2 class="section-title mb-3">{{ t('vergoedingen.summary.title') }}</h2>
            <p class="fs-5 mb-0 vg-measure">{{ t('vergoedingen.summary.text') }}</p>
          </div>
          <div class="col-lg-5">
            <dl class="vg-figures mb-0">
              <div v-for="(f, i) in tm('vergoedingen.figures')" :key="i" class="vg-figure">
                <dt>{{ f.value }}</dt>
                <dd>{{ f.label }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 vg-muted">
      <div class="container">
        <h2 class="section-title mb-3">{{ t('vergoedingen.cases.title') }}</h2>
        <p class="mb-4 vg-measure">{{ t('vergoedingen.cases.intro') }}</p>
        <div class="row g-4">
          <div v-for="(item, i) in tm('vergoedingen.cases.items')" :key="i" class="col-md-4">
            <div class="vg-case h-100">
              <h3>{{ item.title }}</h3>
              <p class="mb-0">{{ item.text }}</p>
            </div>
          </div>
        </div>
        <div class="vg-callout mt-4">
          <p class="mb-0">{{ t('vergoedingen.cases.note') }}</p>
        </div>
      </div>
    </section>

    <section id="basisverzekering" class="py-5">
      <div class="container">
        <h2 class="section-title mb-3">{{ t('vergoedingen.basis.title') }}</h2>
        <p class="mb-4 vg-measure">{{ t('vergoedingen.basis.intro') }}</p>
        <div class="table-responsive">
          <table class="table vg-table">
            <caption>{{ t('vergoedingen.basis.caption') }}</caption>
            <thead>
            <tr>
              <th scope="col">{{ t('vergoedingen.basis.headers.indication') }}</th>
              <th scope="col">{{ t('vergoedingen.basis.headers.cover') }}</th>
              <th scope="col">{{ t('vergoedingen.basis.headers.condition') }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(row, i) in tm('vergoedingen.basis.rows')" :key="i">
              <th scope="row">{{ row.indication }}</th>
              <td class="vg-cover">{{ row.cover }}</td>
              <td>{{ row.condition }}</td>
            </tr>
            </tbody>
          </table>
        </div>
        <div class="vg-callout mt-4">
          <h3 class="vg-callout-title">{{ t('vergoedingen.basis.eigenRisico.title') }}</h3>
          <p class="mb-0">{{ t('vergoedingen.basis.eigenRisico.text') }}</p>
        </div>
      </div>
    </section>

    <section id="verzekeraars" class="py-5 vg-muted">
      <div class="container">
        <h2 class="section-title mb-3">{{ t('vergoedingen.insurers.title') }}</h2>
        <p class="mb-3 vg-measure">{{ t('vergoedingen.insurers.intro') }}</p>
        <p class="vg-notice vg-measure" role="note">
          <i class="bi bi-info-circle me-2" aria-hidden="true"></i>{{ t('vergoedingen.insurers.notice') }}
        </p>

        <div class="vg-controls">
          <div class="vg-search">
            <label for="vg-search" class="vg-label">{{ t('vergoedingen.insurers.searchLabel') }}</label>
            <input
                id="vg-search"
                v-model="query"
                type="search"
                class="form-control vg-input"
                autocomplete="off"
                :placeholder="t('vergoedingen.insurers.searchPlaceholder')"
            />
          </div>
          <div role="group" :aria-label="t('vergoedingen.insurers.filterLabel')" class="vg-chips">
            <button
                type="button"
                class="vg-chip"
                :aria-pressed="status === 'alle'"
                @click="status = 'alle'"
            >{{ t('vergoedingen.insurers.all') }}</button>
            <button
                v-for="s in statuses"
                :key="s"
                type="button"
                class="vg-chip"
                :aria-pressed="status === s"
                @click="status = s"
            >{{ t(`vergoedingen.insurers.status.${s}`) }}</button>
          </div>
        </div>

        <p class="vg-count" aria-live="polite">{{ t('vergoedingen.insurers.count', insurers.length) }}</p>

        <div v-if="insurers.length" class="row g-3">
          <div v-for="ins in insurers" :key="ins.name" class="col-md-6 col-xl-4">
            <article class="vg-insurer h-100">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
                <h3 class="vg-insurer-name">{{ ins.name }}</h3>
                <span :class="['vg-status', `vg-status-${ins.status}`]">
                  {{ t(`vergoedingen.insurers.status.${ins.status}`) }}
                </span>
              </div>

              <ul v-if="ins.packages.length" class="vg-packages">
                <li v-for="p in ins.packages" :key="p.name">
                  <span>{{ p.name }}</span>
                  <span class="vg-package-count">
                    {{ t('vergoedingen.insurers.treatments', p.count) }}
                    <small v-if="p.manual" class="d-block">{{ t('vergoedingen.insurers.manual', { n: p.manual }) }}</small>
                  </span>
                </li>
              </ul>
              <p v-else class="vg-insurer-note">{{ t('vergoedingen.insurers.noNumbers') }}</p>

              <p v-if="note(ins)" class="vg-insurer-note">{{ note(ins) }}</p>

              <a :href="ins.url" class="vg-insurer-link" target="_blank" rel="noopener noreferrer">
                {{ t('vergoedingen.insurers.policyLink', { name: ins.name }) }}
                <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>
              </a>
            </article>
          </div>
        </div>

        <div v-else class="vg-empty">
          <p class="mb-3">{{ t('vergoedingen.insurers.empty') }}</p>
          <button type="button" class="btn btn-outline-brand" @click="reset">{{ t('vergoedingen.insurers.reset') }}</button>
        </div>

        <p class="vg-footnote mt-4 mb-0">{{ t('vergoedingen.insurers.footnote', { date: checkedOn }) }}</p>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <h2 class="section-title mb-4">{{ t('vergoedingen.rules.title') }}</h2>
        <div class="row g-4">
          <div v-for="(item, i) in tm('vergoedingen.rules.items')" :key="i" class="col-md-6 col-lg-4">
            <div class="vg-rule">
              <i :class="['bi', item.icon]" aria-hidden="true"></i>
              <div>
                <h3>{{ item.title }}</h3>
                <p class="mb-0">{{ item.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Tarieven />

    <section class="vg-dark">
      <div class="container">
        <h2 class="section-title mb-4">{{ t('vergoedingen.steps.title') }}</h2>
        <ol class="vg-steps row g-4">
          <li v-for="(step, i) in tm('vergoedingen.steps.items')" :key="i" class="col-md-4">
            <h3>{{ step.title }}</h3>
            <p class="mb-0">{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <h2 class="section-title mb-4">{{ t('vergoedingen.faq.title') }}</h2>
        <div class="vg-faq">
          <details v-for="(item, i) in tm('vergoedingen.faq.questions')" :key="i">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="py-5 text-center vg-muted">
      <div class="container">
        <h2>{{ t('vergoedingen.cta.title') }}</h2>
        <p class="mx-auto mb-4" style="max-width: 560px;">{{ t('vergoedingen.cta.text') }}</p>
        <div class="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3">
          <RouterLink :to="{ name: 'contact' }" class="btn btn-brand py-3">{{ t('vergoedingen.cta.button') }}</RouterLink>
          <span class="fw-bold text-uppercase">-- {{ t('vergoedingen.cta.or') }} --</span>
          <a :href="`tel:${site.phoneIntl}`" class="btn btn-brand py-3">
            <i class="bi bi-telephone-fill me-2" aria-hidden="true"></i>
            {{ t('vergoedingen.cta.call') }} {{ site.phone }}
          </a>
        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container vg-sources">
        <h2 class="h5">{{ t('vergoedingen.sources.title') }}</h2>
        <p>{{ t('vergoedingen.sources.intro') }}</p>
        <ul>
          <li v-for="(s, i) in tm('vergoedingen.sources.items')" :key="i">
            <a :href="s.url" target="_blank" rel="noopener noreferrer">{{ s.label }}</a>
          </li>
        </ul>
        <p class="mb-0 vg-footnote">{{ t('vergoedingen.sources.disclaimer') }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vg-measure {
  max-width: 68ch;
}

.vg-hero {
  --main-ink: var(--main);
  background-color: var(--brand-dark);
  color: white;
}
.vg-hero h1 {
  color: white;
}
.vg-hero .lead {
  color: #cbd5e1;
  max-width: 640px;
}
.vg-hero .breadcrumb {
  --bs-breadcrumb-divider-color: #64748b;
  margin-bottom: 1.5rem;
}
.vg-hero .breadcrumb-item a {
  color: #cbd5e1;
  text-decoration: none;
}
.vg-hero .breadcrumb-item.active {
  color: var(--main);
}
.vg-btn-light {
  border-color: white;
  color: white;
}
@media (hover: hover) {
  .vg-hero .breadcrumb-item a:hover {
    color: var(--main);
  }
  .vg-btn-light:hover {
    background-color: white;
    border-color: white;
    color: var(--brand-dark);
  }
}

.section-title {
  font-size: 2rem;
}

.vg-muted {
  background-color: #faf9f7;
}

.vg-figures {
  border-left: 4px solid var(--main);
  padding-left: 1.5rem;
}
.vg-figure + .vg-figure {
  margin-top: 1.25rem;
}
.vg-figure dt {
  font-family: 'Montserrat', sans-serif;
  font-weight: 900;
  font-size: 2rem;
  line-height: 1;
  color: var(--main-ink);
}
.vg-figure dd {
  margin: 0.35rem 0 0;
  color: #475569;
}

.vg-case {
  background: white;
  border: 1px solid var(--line);
  border-top: 3px solid var(--main);
  padding: 1.75rem;
}
.vg-case h3,
.vg-rule h3,
.vg-steps h3 {
  font-size: 1.1rem;
  margin-bottom: 0.6rem;
}

.vg-callout {
  max-width: 760px;
  padding: 1.5rem 2rem;
  border-left: 4px solid var(--main);
  background-color: var(--main-tint);
}
.vg-callout-title {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.vg-table {
  margin-bottom: 0;
  caption-side: bottom;
}
.vg-table caption {
  color: #64748b;
  font-size: 0.9rem;
}
.vg-table thead th {
  background: var(--main);
  color: var(--brand-dark);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.85rem;
  padding: 0.9rem 1.2rem;
  white-space: nowrap;
}
.vg-table tbody th,
.vg-table tbody td {
  padding: 0.9rem 1.2rem;
  vertical-align: top;
}
.vg-table tbody th {
  font-weight: 600;
  min-width: 14rem;
}
.vg-table tbody tr:nth-child(even) > * {
  background: var(--main-tint);
}
.vg-cover {
  font-weight: 700;
  min-width: 12rem;
}

.vg-notice {
  background: white;
  border: 1px solid var(--line);
  padding: 1rem 1.25rem;
  font-size: 0.95rem;
}
.vg-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem 1.5rem;
  margin: 1.5rem 0 1rem;
}
.vg-search {
  flex: 1 1 280px;
  max-width: 420px;
}
.vg-label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.4rem;
}
.vg-input {
  border-radius: 0;
  border: 1px solid #cbd5e1;
  padding: 0.7rem 1rem;
}
.vg-input:focus {
  border-color: var(--main-ink);
  box-shadow: var(--focus-ring);
}
.vg-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.vg-chip {
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  font-size: 0.85rem;
  padding: 0.55rem 1rem;
  min-height: 44px;
  background: white;
  border: 1px solid #cbd5e1;
  color: var(--brand-dark);
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s;
}
.vg-chip[aria-pressed='true'] {
  background: var(--main);
  border-color: var(--main);
}
@media (hover: hover) {
  .vg-chip:hover {
    border-color: var(--main-ink);
  }
}
.vg-count {
  color: #64748b;
  font-size: 0.9rem;
}

.vg-insurer {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid var(--line);
  padding: 1.5rem;
}
.vg-insurer-name {
  font-size: 1.2rem;
  margin: 0;
}
.vg-status {
  flex-shrink: 0;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  white-space: nowrap;
}
.vg-status-bevestigd {
  background: var(--success-bg);
  color: var(--success);
}
.vg-status-referentie {
  background: var(--main-tint);
  color: var(--brand-dark);
}
.vg-status-controleren {
  border: 1px solid #cbd5e1;
  color: #475569;
}
.vg-packages {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
}
.vg-packages li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--line);
}
.vg-packages li:last-child {
  border-bottom: none;
}
.vg-package-count {
  font-weight: 700;
  text-align: right;
}
.vg-package-count small {
  font-weight: 400;
  color: #64748b;
}
.vg-insurer-note {
  font-size: 0.9rem;
  color: #475569;
}
.vg-insurer-link {
  margin-top: auto;
  color: var(--brand-dark);
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration-color: var(--main);
  text-underline-offset: 3px;
}
.vg-empty {
  background: white;
  border: 1px dashed #cbd5e1;
  padding: 2rem;
  text-align: center;
}
.vg-footnote {
  font-size: 0.85rem;
  color: #64748b;
}

/* Rules */
.vg-rule {
  display: flex;
  gap: 1rem;
}
.vg-rule > i {
  font-size: 1.6rem;
  color: var(--main-ink);
  line-height: 1;
}

.vg-dark {
  --main-ink: var(--main);
  background-color: var(--brand-dark);
  color: #cbd5e1;
  padding: 5rem 0;
}
.vg-dark h2,
.vg-dark h3 {
  color: white;
}
.vg-steps {
  list-style: none;
  padding: 0;
  margin: 0;
  counter-reset: step;
}
.vg-steps li {
  counter-increment: step;
}
.vg-steps li::before {
  content: counter(step);
  display: block;
  font-family: 'Montserrat', sans-serif;
  font-weight: 900;
  font-size: 2.5rem;
  line-height: 1;
  color: var(--main);
  margin-bottom: 0.75rem;
}

.vg-faq {
  max-width: 820px;
  border-top: 1px solid var(--line);
}
.vg-faq details {
  border-bottom: 1px solid var(--line);
}
.vg-faq summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 0;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
}
.vg-faq summary::-webkit-details-marker {
  display: none;
}
.vg-faq summary::after {
  content: '+';
  color: var(--main-ink);
  font-size: 1.4rem;
  line-height: 1;
}
.vg-faq details[open] summary::after {
  content: '−';
}
.vg-faq details p {
  padding-bottom: 1.1rem;
  margin: 0;
  color: #333;
  max-width: 68ch;
}

.vg-sources ul {
  padding-left: 1.1rem;
}
.vg-sources a {
  color: var(--brand-dark);
  text-decoration-color: var(--main);
  text-underline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .vg-chip {
    transition: none;
  }
}
</style>