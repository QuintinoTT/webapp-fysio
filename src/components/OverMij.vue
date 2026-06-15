<script>
import { behandelingen } from "@/data/behandelingen.js";
import { useFlyInAnimation } from "@/data/scripts.js";
export default {
  setup() {
    useFlyInAnimation();
  },
  name: 'OverMij',
  data() {
    return {
      behandelingen,
      stats: [
        { number: '5+', label: 'jaar ervaring' },
        { number: '800+', label: 'behandelde patiënten' },
        { number: '4.9★', label: 'gemiddelde beoordeling' },
        { number: '100%', label: 'zorgverzekeraars' },
      ],
      opleidingen: [
        { jaar: '2020', titel: 'Bachelor Fysiotherapie', instelling: 'Saxion Hogeschool Enschede' },
        { jaar: '2026', titel: 'Manueel Therapeut (MSc)', instelling: 'SOMT University of Physiotherapy' },
      ],
      werkwijze: [
        {
          icon: 'bi bi-clipboard2-pulse',
          titel: 'Intake & Analyse',
          omschrijving: 'Een uitgebreide intake waarbij ik niet alleen de klacht, maar ook de oorzaak in kaart breng.',
        },
        {
          icon: 'bi bi-map',
          titel: 'Behandelplan',
          omschrijving: 'Een helder, persoonlijk plan met concrete doelen en een realistisch tijdpad.',
        },
        {
          icon: 'bi bi-activity',
          titel: 'Actief Herstel',
          omschrijving: 'Gerichte behandelingen in onze oefenzaal, afgestemd op jouw situatie.',
        },
        {
          icon: 'bi bi-shield-check',
          titel: 'Terugvalpreventie',
          omschrijving: 'Ik zorg dat je niet alleen herstelt, maar ook weet hoe je klachten voorkomt.',
        },
      ],
    };
  },
};
</script>
<template>
  <main>
    <section class="overmij-hero">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-5 mb-lg-0">
            <p class="overmij-eyebrow">Fysiotherapeut, MSc.</p>
            <h1 class="overmij-hero-title anim-fly-left">
              HALLO, IK BEN<br><span class="text-main">WOUTER SMOORS</span>
            </h1>
            <p class="overmij-hero-lead">
              Gespecialiseerd in sportrevalidatie en chronische klachten. Met meer dan {{stats[0].number}} jaar ervaring help ik
              patiënten niet alleen van hun klacht af, maar ook sterker terug in het leven.
            </p>
          </div>
          <div class="col-lg-5 offset-lg-1">
            <div class="image-frame">
              <img class="img-fluid" src="@/assets/fysio_1_trimmed.jpeg" alt="Portrait of Wouter Smoors, physiotherapist">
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
        <div class="row align-items-center g-5">
          <div class="col-lg-5">
            <div class="verhaal-quote-block anim-fly-left">
              <p class="verhaal-quote">"I am a great believer in luck, and I find the harder I work, the more I have of it."</p>
              <span class="verhaal-quote-attr">— Wouter Smoors, MSc Fysiotherapie</span>
            </div>
          </div>
          <div class="col-lg-6 offset-lg-1">
            <h2 class="section-title">Mijn<span>Verhaal</span></h2>
            <p class="verhaal-body">
              Na mijn studie Fysiotherapie aan de Saxion Hogeschool in Enschede werkte ik jarenlang in een grote
              groepspraktijk. Wat ik daar merkte: veel behandelingen waren gericht op symptoombestrijding in plaats
              van oorzaak. Massages, warmte, en rust — maar geen echt plan.
            </p>
            <p class="verhaal-body">
              Dat wilde ik anders doen. In 2026 richtte ik Performance Fysio Twente op met één missie: een
              praktijk die patiënten serieus neemt, diepgaand analyseert en resultaatgericht werkt. Geen
              eindeloze behandelreeksen, maar een helder traject naar herstel.
            </p>
            <p class="verhaal-body">
              Zelf heb ik jaren op hoog niveau turnen beoefend bij Borne28. Die ervaring heeft mijn kijk op
              bewegen en herstel fundamenteel gevormd. Ik weet wat het betekent om je lichaam tot het uiterste
              te pushen — en wat er nodig is om blessures écht te overwinnen. Daarom begeleid ik met veel
              plezier turners en sporters die hetzelfde vuur kennen.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="dark-info-section">
      <div class="container">
        <div class="row mb-5">
          <div class="col-lg-8">
            <h2 class="section-title mb-2">Opleiding &amp;<span> Specialisaties</span></h2>
            <p style="color: #cbd5e1; font-size: 1.05rem;">Kennis die ik dagelijks inzet voor jouw herstel.</p>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-lg-6">
            <h5 class="spec-group-title"><i class="bi bi-mortarboard-fill me-2"></i>Opleiding</h5>
            <div v-for="item in opleidingen" class="timeline-item">
              <div class="timeline-year">{{ item.jaar }}</div>
              <div>
                <div class="timeline-title">{{ item.titel }}</div>
                <div class="timeline-sub">{{ item.instelling }}</div>
              </div>
            </div>
          </div>
          <div class="col-lg-5 offset-lg-1">
            <h5 class="spec-group-title"><i class="bi bi-award-fill me-2"></i>Specialisaties</h5>
            <div v-for="(item, i) in behandelingen" :key="i"
                 class="check-item anim-fly-right"
                 :style="{ '--delay': `${i * 0.25}s` }">
              <i v-if="i <= 3" class="bi bi-check2-square"></i>
              <span v-if="i <= 3">{{item.behandeling}}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="werkwijze-section py-5 my-4">
      <div class="container">
        <div class="row mb-5">
          <div class="col-lg-8">
            <h2 class="section-title">Mijn<span>Werkwijze</span></h2>
            <p class="section-sub-title">Elke behandeling volgt hetzelfde heldere proces van klacht tot resultaat.</p>
          </div>
        </div>
        <div class="row g-4">
          <div v-for="(stap, i) in werkwijze" :key="i" class="col-md-6 col-lg-3 anim-fly-right"
               :style="{ '--delay': `${i * 0.25}s` }">
            <div class="werkwijze-card">
              <div class="werkwijze-step-num">{{ String(i + 1).padStart(2, '0') }}</div>
              <i :class="stap.icon + ' werkwijze-icon'"></i>
              <h5>{{ stap.titel }}</h5>
              <p>{{ stap.omschrijving }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>

.overmij-hero {
  padding: 5rem 0 4rem;
  background-color: #f8fafc;
}

.overmij-eyebrow {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--main);
  margin-bottom: 1rem;
}

.overmij-hero-title {
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--brand-dark);
  margin-bottom: 1.5rem;
}

.overmij-hero-lead {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #475569;
  margin-bottom: 2rem;
  max-width: 520px;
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
  background-color: var(--main);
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
  color: var(--main);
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

.verhaal-quote-icon {
  font-size: 3.5rem;
  color: var(--main);
  display: block;
  line-height: 1;
  margin-bottom: 1rem;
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

.dark-info-section {
  background-color: var(--brand-dark);
  color: white;
  padding: 5rem 0;
}

.dark-info-section .section-title {
  color: white;
}

.spec-group-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--main);
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.timeline-item {
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.07);
}

.timeline-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.timeline-year {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--main);
  background-color: rgba(255,255,255,0.06);
  padding: 0.3rem 0.6rem;
  min-width: 52px;
  text-align: center;
  flex-shrink: 0;
}

.timeline-title {
  font-weight: 600;
  color: white;
  font-size: 0.95rem;
  margin-bottom: 0.15rem;
}

.timeline-sub {
  font-size: 0.82rem;
  color: #94a3b8;
}

.check-item {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1rem;
  color: #cbd5e1;
}

.check-item i {
  color: var(--main);
  font-size: 1.4rem;
  margin-right: 0.9rem;
  flex-shrink: 0;
}

.werkwijze-section {
  background-color: #f8fafc;
}

.werkwijze-card {
  background: white;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  border-radius: 0;
  height: 100%;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
}

.werkwijze-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 4px;
  background-color: var(--main);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.werkwijze-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 25px -5px rgba(0,0,0,0.08);
}

.werkwijze-card:hover::before {
  transform: scaleX(1);
}

.werkwijze-step-num {
  font-family: 'Montserrat', sans-serif;
  font-size: 3rem;
  font-weight: 800;
  color: #f1f5f9;
  line-height: 1;
  margin-bottom: 0.5rem;
}
.werkwijze-icon {
  font-size: 2rem;
  color: var(--main);
  margin-bottom: 1rem;
  display: block;
}
.werkwijze-card h5 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  color: var(--brand-dark);
  margin-bottom: 0.75rem;
}
.werkwijze-card p {
  font-size: 0.9rem;
  color: #64748b;
  line-height: 1.7;
  margin: 0;
}
</style>