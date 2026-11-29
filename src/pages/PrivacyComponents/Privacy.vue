<script setup>
import { useI18n } from "vue-i18n";
import site from '@/data/site.json'
import { openConsent } from '@/consent.js'

const { t, tm } = useI18n();
</script>
<template>
  <div class="pf-wrap">
    <h1 class="heading-caps">{{ t("privacy.title") }}</h1>
    <p class="pf-updated">{{ t("privacy.updated") }}</p>
    <div class="pf-hero-bar"></div>

    <div class="pf-intro">
      <p>{{ t("privacy.intro.p1") }}</p>
      <p>{{ t("privacy.intro.p2") }}</p>
      <p style="margin-bottom:0;">
        {{ t("privacy.intro.controller", { name: site.name, kvk: site.kvk }) }}
      </p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.personalData.title") }}</h2>

      <p>{{ t("privacy.personalData.intro") }}</p>

      <ul>
        <li
            v-for="item in tm('privacy.personalData.items')"
            :key="item"
        >
          {{ item }}
        </li>
      </ul>

      <p>{{ t("privacy.personalData.footer") }}</p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.sensitiveData.title") }}</h2>
      <p>{{ t("privacy.sensitiveData.text") }}</p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.processing.title") }}</h2>

      <div
          class="pf-card"
          v-for="card in tm('privacy.processing.cards')"
          :key="card.title"
          style="margin-bottom:1rem;"
      >
        <h3>{{ card.title }}</h3>

        <p style="margin-bottom:0.4rem;">
          {{ card.description }}
        </p>

        <span class="pf-grondslag">
          {{ card.basis }}
        </span>
      </div>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.automated.title") }}</h2>
      <p>{{ t("privacy.automated.text") }}</p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.retention.title") }}</h2>

      <p>{{ t("privacy.retention.intro") }}</p>

      <ul>
        <li
            v-for="item in tm('privacy.retention.items')"
            :key="item"
        >
          {{ item }}
        </li>
      </ul>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.thirdParties.title") }}</h2>
      <p>{{ t("privacy.thirdParties.text") }}</p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.cameras.title") }}</h2>
      <p>{{ t("privacy.cameras.text") }}</p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.cookies.title") }}</h2>
      <p>{{ t("privacy.cookies.text") }}</p>
      <ul>
        <li v-for="item in tm('privacy.cookies.items')" :key="item">{{ item }}</li>
      </ul>
      <p>
        {{ t("privacy.cookies.change") }}
        <button type="button" class="btn btn-brand mt-2 d-block" @click="openConsent">{{ t("common.cookies.footerLink") }}</button>
      </p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.rights.title") }}</h2>
      <p>{{ t("privacy.rights.text") }}</p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.security.title") }}</h2>
      <p>{{ t("privacy.security.text") }}</p>
    </div>

    <div class="pf-section">
      <h2>{{ t("privacy.contact.title") }}</h2>

      <p>{{ t("privacy.contact.intro") }}</p>

      <div class="pf-contact-block">
        <p>
          <strong>{{ site.name }}</strong>
        </p>
        <hr/>
        <p>
          {{ site.address.street }}<br>
          {{ site.address.postalCode }} {{ site.address.city }}<br>
          {{ site.email }}<br>
          {{ t("privacy.contact.kvk", { kvk: site.kvk }) }}
        </p>
      </div>
    </div>
  </div>
</template>
<style>

.pf-wrap {
  font-family: 'Roboto', sans-serif;
  color: var(--brand-dark);
  background: var(--brand-light);
  max-width: 720px;
  margin: 0 auto;
  padding: 2.5rem 2rem 3rem;
}

.pf-wrap h1 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 2rem;
  letter-spacing: 0.04em;
  margin: 0 0 0.25rem;
  color: var(--brand-dark);
}

.pf-wrap .pf-updated {
  font-size: 0.85rem;
  color: #666;
  margin: 0 0 0.75rem;
}

.pf-hero-bar {
  width: 48px;
  height: 4px;
  background: var(--main);
  margin-bottom: 1.75rem;
}

.pf-intro {
  font-size: 1rem;
  line-height: 1.75;
  color: #444;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e8e0d8;
}

.pf-section {
  margin-bottom: 2rem;
}

.pf-wrap h2 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  color: var(--main-ink);
  margin: 0 0 0.6rem;
}

.pf-wrap h3 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--brand-dark);
  margin: 1rem 0 0.3rem;
}

.pf-wrap p {
  font-size: 0.95rem;
  line-height: 1.75;
  margin: 0 0 0.75rem;
  color: #333;
}

.pf-wrap ul {
  margin: 0.5rem 0 0.75rem 0;
  padding-left: 0;
  list-style: none;
}

.pf-wrap ul li {
  font-size: 0.95rem;
  line-height: 1.7;
  color: #333;
  padding: 0.2rem 0 0.2rem 1.25rem;
  position: relative;
}

.pf-wrap ul li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.65rem;
  width: 6px;
  height: 6px;
  background: var(--main);
}

.pf-card {
  background: white;
  border: 1px solid #e8e0d8;
  border-radius: 0;
  padding: 1.5rem;
  position: relative;
  overflow: hidden;
}

.pf-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 4px; height: 100%;
  background: var(--main);
}

.pf-contact-block {
  background: #faf8f5;
  border-left: 4px solid var(--main);
  padding: 1.25rem 1.5rem;
  margin-top: 0.5rem;
}

.pf-contact-block p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.8;
}

.pf-grondslag {
  display: inline-block;
  background: #f5f0ea;
  color: #8a6f54;
  font-size: 0.78rem;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.6rem;
  margin-top: 0.25rem;
}
</style>