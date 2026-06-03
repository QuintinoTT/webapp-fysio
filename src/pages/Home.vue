<script setup>
const behandelingen = [
  { icon: 'person-walking',   title: 'Fysiotherapie',          desc: 'Behandeling van bewegings- en houdingsklachten door middel van gerichte oefentherapie en manuele technieken.' },
  { icon: 'lightning-charge', title: 'Manuele Therapie',       desc: 'Gespecialiseerde behandeling van gewrichten en wervels met precieze handgrepen voor pijn en beweeglijkheid.' },
  { icon: 'trophy',           title: 'Sportfysiotherapie',     desc: 'Herstel en preventie van sportblessures, terugkeer naar sport op het gewenste niveau.' },
  { icon: 'heart-pulse',      title: 'Dry Needling',           desc: 'Effectieve behandeling van spierpijn en triggerpoints met dunne naalden voor snel herstel.' },
  { icon: 'person-arms-up',   title: 'Bekkenfysiotherapie',    desc: 'Gespecialiseerde zorg voor bekkenbodem- en bekkenproblemen bij zowel vrouwen als mannen.' },
  { icon: 'activity',         title: 'Shockwave Therapie',     desc: 'Behandeling van chronische pees- en botproblemen met gerichte geluidsgolven.' },
];
</script>

<template>
  <div class="home">
  <section class="hero">
    <div class="row align-items-center gy-5">
      <div class="hero-blob col-lg-6">
        <h1 class="hero-title">Performance Fysio Twente</h1>
        <p>
          Performance Fysio Twente biedt professionele fysiotherapie op maat. Van sportblessures tot chronische klachten — wij begeleiden je stap voor stap naar herstel
        </p>
        <div class="d-flex flex-wrap gap-3 mb-5">
          <button class="btn-hero-primary">
            Afspraak maken
          </button>
          <button class="btn-hero-ghost">
            Onze Behandelingen
          </button>
        </div>
      </div>
      <div class="col lg-6">
        <card class="">
          Wouter Smoors
        </card>
      </div>
    </div>
  </section>

  <section class="behandelingen-base">
    <div class="container">
      <div class="row justify-content-center text-center mb-5">
        <div class="col-lg-6">
          <span class="section-eyebrow">Wat wij doen</span>
          <h2 class="section-title">Onze Behandelingen</h2>
          <div class="divider-line mx-auto"></div>
          <p class="section-lead mx-auto">
            Van acute klachten tot preventieve zorg — onze specialisten staan voor je klaar met een breed behandelaanbod.
          </p>
        </div>
      </div>
      <div class="row g-4">
        <div class="col-md-6 col-lg-4" v-for="t in behandelingen" :key="t.title">
          <div class="treatment-card">
            <div class="treatment-icon">
              <i :class="'bi bi-' + t.icon"></i>
            </div>
            <h5>{{ t.title }}</h5>
            <p>{{ t.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="temp">

  </section>
  </div>
</template>
<style scoped>
.temp {
  padding: 0 100px 15%;
  color: #e7f2f2;
}

.home {
  padding: 0 15%
}
/* HERO SECTION */
.hero-blob {
  padding-top: 100px;
  padding-bottom: 100px;
}

.hero-title {
  color: black;
}

.btn-hero-primary {
  padding: 0.6rem 1.2rem;
  border: 2px solid #187e7e;
  border-radius: 12px;
  background-color: #187e7e;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.btn-hero-primary:hover {
  background: rgb(24, 126, 126, 0.1);
  color: #187e7e;
  border-color: #187e7e;
}

.btn-hero-primary:active {
  transform: scale(0.98);
}

.btn-hero-ghost {
  padding: 0.6rem 1.2rem;
  border: 2px solid #187e7e;
  border-radius: 12px;
  background-color: white;
  color: #187e7e;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.btn-hero-ghost:hover {
  background-color: #187e7e;
  color: white;
}

.btn-hero-ghost:active {
  transform: scale(0.98);
}

/* BEHANDELINGEN BASE SECTION */

.behandelingen-base {
  background-color: #187e7e;
  padding-top: 50px;
  padding-bottom: 50px ;
  border: 2px solid #187e7e;
  border-radius: 12px;
}

.treatment-card {
  background: #d4eeed;
  border-radius: 16px;
  padding: 2rem 1.75rem;
  height: 100%;
  border: 1px solid rgba(13,79,79,.07);
  transition: transform .25s, box-shadow .25s;
  cursor: default;
}
.treatment-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(13,79,79,.10);
}
.treatment-icon {
  width: 52px;
  height: 52px;
  background: #d4eeed;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.2rem;
}
.treatment-icon i {
  font-size: 1.4rem;
  color: #187e7e;
}
.treatment-card h5 {
  font-family: 'DM Serif Display', serif;
  font-size: 1.15rem;
  margin-bottom: .6rem;
}
.treatment-card p {
  font-size: .875rem;
  line-height: 1.65;
  margin: 0;
}
</style>