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
        { number: '5.0★', label: 'gemiddelde beoordeling' },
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
    <section class="overmij-hero">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-5 mb-lg-0">
            <p class="overmij-eyebrow">Manueel Therapeut, MSc.</p>
            <h1 class="overmij-hero-title anim-fly-left">
              HALLO, IK BEN<br><span class="text-main">WOUTER SMOORS</span>
            </h1>
          </div>
          <div class="col-lg-5 offset-lg-1">
            <div class="image-frame">
              <img class="img-fluid" src="../assets/fysio_1_trimmed.jpeg" alt="Portrait of Wouter Smoors, physiotherapist">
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
              <p class="verhaal-quote">"Vooruitgang vraagt geen perfect plan, maar wel de discipline om te blijven bouwen."</p>
              <span class="verhaal-quote-attr">— Wouter Smoors, MSc Fysiotherapie</span>
            </div>
          </div>
          <div class="col-lg-6 offset-lg-1">
            <h2 class="section-title">Mijn<span>Verhaal</span></h2>
            <p class="verhaal-body">
              Na mijn studie Fysiotherapie aan de Saxion Hogeschool in Enschede heb ik mijn kennis verder verdiept met de master Manuele Therapie aan SOMT University in Amersfoort.
              Daar heb ik geleerd om verder te kijken dan alleen de plek waar iemand pijn heeft, en vooral te zoeken naar de oorzaak achter de klacht.
            </p>
            <p class="verhaal-body">
              Daarnaast heb ik jarenlang op hoogniveau geturnd bij Borne' 28. Die sportieve achtergrond heeft mijn kijk op bewegen, belasting en herstel sterk gevormd.
              Ik weer hoe belangrijk vertrouwen in je lichaam is, zeker wanneer pijn of blessures je beperken.
            </p>
          </div>
        </div>
      </div>
    </section>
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

.check-item i {
  color: var(--main);
  font-size: 1.4rem;
  margin-right: 0.9rem;
  flex-shrink: 0;
}
</style>