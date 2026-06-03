<script>
export default {
  name: 'Design5',
  mounted() {
    if (!document.getElementById('bootstrap-js-d5')) {
      const script = document.createElement('script');
      script.id = 'bootstrap-js-d5';
      script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js';
      document.body.appendChild(script);
    }

    // Scroll reveal
    const els = this.$el.querySelectorAll('[data-r]');
    this._obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          this._obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(el => this._obs.observe(el));

    // Trigger hero immediately
    this.$el.querySelectorAll('.d5-hero [data-r]').forEach(el => {
      setTimeout(() => el.classList.add('in'), 80);
    });
  },
  beforeUnmount() {
    if (this._obs) this._obs.disconnect();
  }
};
</script>

<template>
  <div>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:ital,wght@0,400;0,600;0,700;0,900;1,900&display=swap" rel="stylesheet" />

    <!-- topbar -->
    <div class="d5-topbar">
      <div class="container-xl">
        <div class="d-flex justify-content-between align-items-center">
          <div class="d-flex gap-4">
            <a href="tel:0534000000"><i class="bi bi-telephone-fill me-1"></i>053 400 0000</a>
            <a href="mailto:info@performancefysiotwente.nl"><i class="bi bi-envelope-fill me-1"></i>info@performancefysiotwente.nl</a>
          </div>
          <div class="d-none d-md-block">Enschede · Twente · Geen Verwijzing Nodig</div>
        </div>
      </div>
    </div>

    <!-- navbar -->
    <nav class="d5-navbar navbar navbar-expand-lg" id="mainNavD5">
      <div class="container-xl">
        <a class="d5-navbar-brand" href="#">
          <div class="d5-brand-slash"></div>
          PERFORMANCE FYSIO TWENTE
        </a>
        <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navMenuD5">
          <i class="bi bi-list fs-2 text-white"></i>
        </button>
        <div class="collapse navbar-collapse" id="navMenuD5">
          <ul class="navbar-nav mx-auto gap-1">
            <li class="nav-item"><a class="d5-nav-link active" href="#">Home</a></li>
            <li class="nav-item"><a class="d5-nav-link" href="#d5-diensten">Diensten</a></li>
            <li class="nav-item"><a class="d5-nav-link" href="#d5-over">Over ons</a></li>
            <li class="nav-item"><a class="d5-nav-link" href="#d5-team">Team</a></li>
            <li class="nav-item"><a class="d5-nav-link" href="#d5-reviews">Reviews</a></li>
            <li class="nav-item"><a class="d5-nav-link" href="#d5-contact">Contact</a></li>
          </ul>
          <a href="#d5-contact" class="d5-btn-nav ms-lg-3">Afspraak maken</a>
        </div>
      </div>
    </nav>

    <!-- HERO -->
    <section class="d5-hero">
      <div class="d5-hero-bg-num">93</div>
      <div class="container-xl position-relative">
        <div class="row align-items-center gy-5">
          <div class="col-lg-8" data-r>
            <div class="d5-hero-eyebrow">Fysiotherapie Enschede</div>
            <h1>
              BEWEEG<br>
              <span class="d5-stroke">ZONDER</span><br>
              <span class="d5-orange">PIJN.</span>
            </h1>
            <p class="d5-hero-sub">Prestatiegerichte fysiotherapie voor sporters en actieve mensen in Twente. Directe toegang. Geen verwijzing. Resultaat.</p>
            <div class="d-flex gap-3 flex-wrap">
              <a href="#d5-contact" class="d5-btn-hero">Maak afspraak</a>
              <a href="#d5-diensten" class="d5-btn-hero-outline">Onze diensten</a>
            </div>
          </div>
          <div class="col-lg-4 d-none d-lg-block" data-r data-d="2">
            <div class="d5-hero-panel">
              <div class="d5-hero-panel-item">
                <div class="d5-panel-label">Jaar ervaring</div>
                <div class="d5-panel-val">12<span>+</span></div>
              </div>
              <div class="d5-hero-panel-item">
                <div class="d5-panel-label">Tevreden patiënten</div>
                <div class="d5-panel-val">3.2<span>K</span></div>
              </div>
              <div class="d5-hero-panel-item">
                <div class="d5-panel-label">Gemiddeld cijfer</div>
                <div class="d5-panel-val">9<span>.</span>3</div>
              </div>
              <div class="d5-hero-panel-item" style="margin-bottom:0">
                <div class="d5-panel-label">Behandelingen</div>
                <div class="d5-panel-val">8<span>+</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ticker -->
    <div class="d5-ticker-wrap">
      <div class="d5-ticker-inner">
        <span class="d5-ticker-item"><span class="d5-dot"></span>SPORTFYSIOTHERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>MANUELE THERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>DRY NEEDLING</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>REVALIDATIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>GERIATRIEFYSIOTHERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>SHOCKWAVE THERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>GEEN VERWIJZING NODIG</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>ALLE VERZEKERAARS</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>SPORTFYSIOTHERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>MANUELE THERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>DRY NEEDLING</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>REVALIDATIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>GERIATRIEFYSIOTHERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>SHOCKWAVE THERAPIE</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>GEEN VERWIJZING NODIG</span>
        <span class="d5-ticker-item"><span class="d5-dot"></span>ALLE VERZEKERAARS</span>
      </div>
    </div>

    <!-- DIENSTEN -->
    <section id="d5-diensten" class="d5-diensten">
      <div class="container-xl">
        <div class="row mb-5" data-r>
          <div class="col-lg-8">
            <div class="d5-section-eyebrow">Behandelingen</div>
            <h2 class="d5-section-h">WAT WE<br>VOOR U DOEN</h2>
          </div>
          <div class="col-lg-4 d-flex align-items-end">
            <p style="color:#888880;font-size:.92rem;line-height:1.7">Gespecialiseerde behandelingen voor iedere klacht — van sporter tot senior.</p>
          </div>
        </div>
        <div class="row g-3">
          <div class="col-md-6 col-lg-4" data-r data-d="1">
            <div class="d5-dienst-tile">
              <div class="d5-tile-num">01</div>
              <div class="d5-tile-icon"><i class="bi bi-person-arms-up"></i></div>
              <div class="d5-tile-title">Sportfysiotherapie</div>
              <p class="d5-tile-desc">Blessurebehandeling en prestatieverbetering voor recreatieve en professionele sporters.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-4" data-r data-d="2">
            <div class="d5-dienst-tile d5-orange-tile">
              <div class="d5-tile-num">02</div>
              <div class="d5-tile-icon"><i class="bi bi-hand-index-thumb"></i></div>
              <div class="d5-tile-title">Manuele Therapie</div>
              <p class="d5-tile-desc">Hands-on behandeling van gewrichten en wervelkolom. Snel resultaat bij nek- en rugklachten.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-4" data-r data-d="3">
            <div class="d5-dienst-tile">
              <div class="d5-tile-num">03</div>
              <div class="d5-tile-icon"><i class="bi bi-lightning-charge"></i></div>
              <div class="d5-tile-title">Dry Needling</div>
              <p class="d5-tile-desc">Gericht triggerpoint-behandeling bij chronische spierspanning en pijn.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-4" data-r data-d="4">
            <div class="d5-dienst-tile d5-white-tile">
              <div class="d5-tile-num">04</div>
              <div class="d5-tile-icon"><i class="bi bi-heart-pulse" style="color:rgb(255,107,32)"></i></div>
              <div class="d5-tile-title">Revalidatie</div>
              <p class="d5-tile-desc">Begeleiding na operaties en blessures. Stap voor stap terug naar vol functioneren.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-4" data-r data-d="5">
            <div class="d5-dienst-tile d5-white-tile">
              <div class="d5-tile-num">05</div>
              <div class="d5-tile-icon"><i class="bi bi-person-wheelchair" style="color:rgb(255,107,32)"></i></div>
              <div class="d5-tile-title">Geriatriefysiotherapie</div>
              <p class="d5-tile-desc">Specialistische zorg voor ouderen: valpreventie, mobiliteit en zelfstandigheid.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-4" data-r data-d="6">
            <div class="d5-dienst-tile">
              <div class="d5-tile-num">06</div>
              <div class="d5-tile-icon"><i class="bi bi-graph-up-arrow"></i></div>
              <div class="d5-tile-title">Shockwave Therapie</div>
              <p class="d5-tile-desc">Geavanceerde behandeling voor hielspoor, peesblessures en tennisarm.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- OVER -->
    <section id="d5-over" class="d5-over">
      <div class="container-xl">
        <div class="row align-items-center gy-5">
          <div class="col-lg-5" data-r>
            <div class="d5-over-visual">
              <i class="bi bi-person-arms-up d5-big-icon"></i>
              <div class="d5-over-score-badge">
                <div class="d5-num">9.3</div>
                <div class="d5-lbl">Gemiddeld<br>patiëntcijfer</div>
              </div>
            </div>
          </div>
          <div class="col-lg-7 ps-lg-5" data-r data-d="1">
            <div class="d5-over-label">Over ons</div>
            <h2 class="d5-over-h">MEER DAN<br>FYSIOTHERAPIE.<br><span class="d5-stroke">RESULTAAT.</span></h2>
            <p class="d5-over-sub">Performance Fysio Twente staat voor fysiotherapie die werkt. We kijken verder dan de klacht en richten ons op duurzaam herstel en optimale prestaties — voor iedereen.</p>
            <div class="mt-4">
              <div class="d5-check-row"><i class="bi bi-check"></i> Directe toegankelijkheid — geen verwijzing nodig</div>
              <div class="d5-check-row"><i class="bi bi-check"></i> Gecontracteerd met alle grote zorgverzekeraars</div>
              <div class="d5-check-row"><i class="bi bi-check"></i> Online afspraken plannen, ook 's avonds en weekend</div>
              <div class="d5-check-row"><i class="bi bi-check"></i> KNGF-geregistreerde therapeuten</div>
              <div class="d5-check-row"><i class="bi bi-check"></i> Gratis parkeren, rolstoeltoegankelijk</div>
            </div>
            <a href="#d5-contact" class="d5-btn-hero d-inline-block mt-3" style="text-decoration:none">Maak een afspraak</a>
          </div>
        </div>
      </div>
    </section>

    <!-- TEAM -->
    <section id="d5-team" style="padding:5rem 0;">
      <div class="container-xl">
        <div class="row mb-4" data-r>
          <div class="col-lg-6">
            <div class="d5-section-eyebrow">Het team</div>
            <h2 class="d5-section-h">ONS TEAM</h2>
          </div>
        </div>
        <div class="row g-3">
          <div class="col-6 col-lg-3" data-r data-d="1">
            <div class="d5-team-tile">
              <div class="d5-team-photo-area">
                <span class="d5-silhouette"><i class="bi bi-person-fill"></i></span>
                <div class="d5-team-photo-overlay"></div>
              </div>
              <div class="d5-team-info-abs">
                <div class="d5-tm-name">Lars van den Berg</div>
                <div class="d5-tm-role">Eigenaar & Fysiotherapeut</div>
                <span class="d5-tm-spec">Sport</span><span class="d5-tm-spec">Manueel</span>
              </div>
            </div>
          </div>
          <div class="col-6 col-lg-3" data-r data-d="2">
            <div class="d5-team-tile">
              <div class="d5-team-photo-area" style="background:linear-gradient(145deg,#1c1c1c,#282828)">
                <span class="d5-silhouette"><i class="bi bi-person-fill"></i></span>
                <div class="d5-team-photo-overlay"></div>
              </div>
              <div class="d5-team-info-abs">
                <div class="d5-tm-name">Sophie Kleinjan</div>
                <div class="d5-tm-role">Fysiotherapeut</div>
                <span class="d5-tm-spec">Revalidatie</span>
              </div>
            </div>
          </div>
          <div class="col-6 col-lg-3" data-r data-d="3">
            <div class="d5-team-tile">
              <div class="d5-team-photo-area" style="background:linear-gradient(145deg,#181818,#242424)">
                <span class="d5-silhouette"><i class="bi bi-person-fill"></i></span>
                <div class="d5-team-photo-overlay"></div>
              </div>
              <div class="d5-team-info-abs">
                <div class="d5-tm-name">Tom Hesselink</div>
                <div class="d5-tm-role">Fysiotherapeut</div>
                <span class="d5-tm-spec">Geriatrie</span>
              </div>
            </div>
          </div>
          <div class="col-6 col-lg-3" data-r data-d="4">
            <div class="d5-team-tile">
              <div class="d5-team-photo-area" style="background:linear-gradient(145deg,#1f1f1f,#2a2a2a)">
                <span class="d5-silhouette"><i class="bi bi-person-fill"></i></span>
                <div class="d5-team-photo-overlay"></div>
              </div>
              <div class="d5-team-info-abs">
                <div class="d5-tm-name">Fleur Bosman</div>
                <div class="d5-tm-role">Fysiotherapeut</div>
                <span class="d5-tm-spec">Shockwave</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PROCESS -->
    <section id="d5-process" class="d5-process">
      <div class="container-xl">
        <div class="row gy-5 align-items-start">
          <div class="col-lg-4" data-r>
            <div class="d5-proc-label">Werkwijze</div>
            <h2 class="d5-proc-h">HOE WE WERKEN</h2>
            <p style="color:rgba(255,255,255,.6);font-size:.92rem;line-height:1.7;margin-top:1rem">Iedere behandeling volgt een bewezen aanpak — van analyse tot herstel.</p>
          </div>
          <div class="col-lg-7 offset-lg-1" data-r data-d="1">
            <div class="d5-step-line">
              <div class="d5-step-n">01</div>
              <div><div class="d5-step-title">Intake & analyse</div><p class="d5-step-desc">We luisteren naar uw klacht en voeren een grondige lichamelijke analyse uit.</p></div>
            </div>
            <div class="d5-step-line">
              <div class="d5-step-n">02</div>
              <div><div class="d5-step-title">Behandelplan</div><p class="d5-step-desc">Samen stellen we doelen op en bepalen de meest effectieve behandelmethode.</p></div>
            </div>
            <div class="d5-step-line">
              <div class="d5-step-n">03</div>
              <div><div class="d5-step-title">Behandeling</div><p class="d5-step-desc">Gerichte behandelingen gecombineerd met oefentherapie en educatie.</p></div>
            </div>
            <div class="d5-step-line">
              <div class="d5-step-n">04</div>
              <div><div class="d5-step-title">Nazorg & preventie</div><p class="d5-step-desc">We zorgen dat u zelfstandig verder kunt met oefenprogramma en advies.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- REVIEWS -->
    <section id="d5-reviews" class="d5-reviews">
      <div class="container-xl">
        <div class="row mb-5 align-items-end" data-r>
          <div class="col-lg-4">
            <div class="d5-section-eyebrow" style="color:rgba(255,255,255,.35)">Beoordelingen</div>
            <div class="d5-rev-score-big">9<span>.3</span></div>
            <div class="d5-rev-label-big">Gemiddeld patiëntcijfer · 214 beoordelingen</div>
            <div class="d5-rev-stars mt-2">★★★★★</div>
          </div>
          <div class="col-lg-8">
            <div class="row g-3">
              <div class="col-md-6" data-r data-d="1">
                <div class="d5-review-card-dark">
                  <p class="d5-rev-text">"Na mijn knieblessure begeleidde Lars mij perfect. Professioneel, betrokken en met resultaat."</p>
                  <div class="d5-rev-name">Martijn de Vries</div>
                  <div class="d5-rev-date">April 2026</div>
                </div>
              </div>
              <div class="col-md-6" data-r data-d="2">
                <div class="d5-review-card-dark">
                  <p class="d5-rev-text">"Jarenlange rugpijn eindelijk opgelost. Ze luistert goed en de behandelingen zijn effectief."</p>
                  <div class="d5-rev-name">Annelies Wolbers</div>
                  <div class="d5-rev-date">Maart 2026</div>
                </div>
              </div>
              <div class="col-md-6" data-r data-d="3">
                <div class="d5-review-card-dark">
                  <p class="d5-rev-text">"Vriendelijk team, fijne locatie. Dry needling gaf snel verlichting van mijn schouderklacht."</p>
                  <div class="d5-rev-name">Henk Schuurman</div>
                  <div class="d5-rev-date">Februari 2026</div>
                </div>
              </div>
              <div class="col-md-6" data-r data-d="4">
                <div class="d5-review-card-dark">
                  <p class="d5-rev-text">"Snel afspraak, deskundig en persoonlijk. Binnen 6 weken was ik terug op het sportveld."</p>
                  <div class="d5-rev-name">Kim Janssen</div>
                  <div class="d5-rev-date">Januari 2026</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="d5-contact" class="d5-contact">
      <div class="container-xl">
        <div class="row mb-5" data-r>
          <div class="col-lg-6">
            <div class="d5-section-eyebrow">Contact</div>
            <h2 class="d5-section-h">PLAN UW<br>AFSPRAAK</h2>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-lg-4" data-r>
            <div class="d5-info-row"><i class="bi bi-geo-alt-fill d5-info-icon"></i><div><div class="d5-info-lbl">Adres</div><div class="d5-info-val">Gronausestraat 123<br>7533 EG Enschede</div></div></div>
            <div class="d5-info-row"><i class="bi bi-telephone-fill d5-info-icon"></i><div><div class="d5-info-lbl">Telefoon</div><div class="d5-info-val"><a href="tel:0534000000">053 400 0000</a></div></div></div>
            <div class="d5-info-row"><i class="bi bi-envelope-fill d5-info-icon"></i><div><div class="d5-info-lbl">Email</div><div class="d5-info-val"><a href="mailto:info@performancefysiotwente.nl">info@performancefysiotwente.nl</a></div></div></div>
            <hr style="border-color:#e0e0d8"/>
            <p style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#888880;margin-bottom:.8rem">Openingstijden</p>
            <div class="d5-hours-line"><span class="d5-hl-day">Maandag</span><span class="d5-hl-time">08:00–20:00</span></div>
            <div class="d5-hours-line"><span class="d5-hl-day">Dinsdag</span><span class="d5-hl-time">08:00–20:00</span></div>
            <div class="d5-hours-line"><span class="d5-hl-day">Woensdag</span><span class="d5-hl-time">08:00–18:00</span></div>
            <div class="d5-hours-line"><span class="d5-hl-day">Donderdag</span><span class="d5-hl-time">08:00–20:00</span></div>
            <div class="d5-hours-line"><span class="d5-hl-day">Vrijdag</span><span class="d5-hl-time">08:00–17:00</span></div>
            <div class="d5-hours-line"><span class="d5-hl-day">Zaterdag</span><span class="d5-hl-time">09:00–13:00</span></div>
            <div class="d5-hours-line"><span class="d5-hl-day">Zondag</span><span class="d5-hl-time">Gesloten</span></div>
          </div>
          <div class="col-lg-8" data-r data-d="1">
            <div class="row g-3">
              <div class="col-md-6"><label class="d5-contact-label">Voornaam</label><input type="text" class="d5-contact-input" placeholder="Voornaam"/></div>
              <div class="col-md-6"><label class="d5-contact-label">Achternaam</label><input type="text" class="d5-contact-input" placeholder="Achternaam"/></div>
              <div class="col-md-6"><label class="d5-contact-label">Telefoon</label><input type="text" class="d5-contact-input" placeholder="06 12345678"/></div>
              <div class="col-md-6"><label class="d5-contact-label">E-mail</label><input type="email" class="d5-contact-input" placeholder="jan@mail.nl"/></div>
              <div class="col-12">
                <label class="d5-contact-label">Behandeling</label>
                <select class="d5-contact-input">
                  <option>Kies een behandeling…</option>
                  <option>Sportfysiotherapie</option>
                  <option>Manuele therapie</option>
                  <option>Dry Needling</option>
                  <option>Revalidatie</option>
                  <option>Geriatriefysiotherapie</option>
                  <option>Shockwave therapie</option>
                </select>
              </div>
              <div class="col-12"><label class="d5-contact-label">Klacht</label><textarea class="d5-contact-input" rows="4" placeholder="Beschrijf uw klacht…"></textarea></div>
              <div class="col-12">
                <div class="form-check mb-2">
                  <input class="form-check-input" type="checkbox" id="d5-privacy"/>
                  <label class="form-check-label" for="d5-privacy" style="font-size:.8rem;color:#888880">Akkoord met <a href="#" style="color:rgb(255,107,32)">privacyverklaring</a></label>
                </div>
                <button class="d5-btn-submit-blk">Afspraak aanvragen →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="d5-footer">
      <div class="container-xl">
        <div class="row gy-4 mb-4">
          <div class="col-lg-4">
            <div class="d5-foot-brand">PERFORMANCE FYSIO TWENTE</div>
            <p style="max-width:280px;line-height:1.7;margin-top:.6rem">Prestatiegerichte fysiotherapie voor sporters en actieve mensen in Enschede en de regio Twente.</p>
            <div class="d-flex gap-2 mt-3">
              <a href="#" class="d5-soc-btn"><i class="bi bi-facebook"></i></a>
              <a href="#" class="d5-soc-btn"><i class="bi bi-instagram"></i></a>
              <a href="#" class="d5-soc-btn"><i class="bi bi-linkedin"></i></a>
              <a href="#" class="d5-soc-btn"><i class="bi bi-whatsapp"></i></a>
            </div>
          </div>
          <div class="col-6 col-lg-2">
            <h6>Menu</h6>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#d5-diensten">Diensten</a></li>
              <li><a href="#d5-over">Over ons</a></li>
              <li><a href="#d5-team">Team</a></li>
              <li><a href="#d5-reviews">Reviews</a></li>
              <li><a href="#d5-contact">Contact</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-3">
            <h6>Behandelingen</h6>
            <ul>
              <li><a href="#">Sportfysiotherapie</a></li>
              <li><a href="#">Manuele therapie</a></li>
              <li><a href="#">Dry Needling</a></li>
              <li><a href="#">Revalidatie</a></li>
              <li><a href="#">Geriatriefysiotherapie</a></li>
              <li><a href="#">Shockwave therapie</a></li>
            </ul>
          </div>
          <div class="col-lg-3">
            <h6>Contact</h6>
            <ul>
              <li>Gronausestraat 123, Enschede</li>
              <li><a href="tel:0534000000">053 400 0000</a></li>
              <li><a href="mailto:info@performancefysiotwente.nl">info@performancefysiotwente.nl</a></li>
            </ul>
          </div>
        </div>
        <hr/>
        <div class="d-flex flex-wrap justify-content-between gap-2 d5-foot-bottom">
          <span>© 2026 Performance Fysio Twente. Alle rechten voorbehouden.</span>
          <div class="d-flex gap-3">
            <a href="#" style="color:rgba(255,255,255,.2);text-decoration:none;font-size:.75rem">Privacybeleid</a>
            <a href="#" style="color:rgba(255,255,255,.2);text-decoration:none;font-size:.75rem">Klachtenregeling</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ── TOPBAR ── */
.d5-topbar {
  background: rgb(255,107,32);
  color: white;
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: .78rem;
  letter-spacing: .08em;
  text-transform: uppercase;
  padding: .42rem 0;
}
.d5-topbar a { color: white; text-decoration: none; }

/* ── NAVBAR ── */
.d5-navbar {
  background: #0a0a0a;
  padding: 1rem 0;
  position: sticky; top: 0; z-index: 1030;
}
.d5-navbar-brand {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.4rem;
  letter-spacing: .08em;
  color: white !important;
  text-decoration: none;
  display: flex; align-items: center; gap: .5rem;
}
.d5-brand-slash {
  width: 10px; height: 34px;
  background: rgb(255,107,32);
  transform: skewX(-12deg);
  flex-shrink: 0;
}
.d5-nav-link {
  font-family: 'Barlow', sans-serif !important;
  font-weight: 700 !important;
  font-size: .82rem !important;
  color: rgba(255,255,255,.6) !important;
  letter-spacing: .1em;
  text-transform: uppercase;
  padding: .45rem .85rem !important;
  transition: color .15s;
  text-decoration: none;
  display: inline-block;
}
.d5-nav-link:hover, .d5-nav-link.active { color: rgb(255,107,32) !important; }

.d5-btn-nav {
  background: rgb(255,107,32);
  color: white !important;
  font-family: 'Barlow', sans-serif;
  font-weight: 900;
  font-size: .78rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  border: none;
  padding: .55rem 1.5rem !important;
  clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  text-decoration: none;
  display: inline-block;
  transition: background .15s;
}
.d5-btn-nav:hover { background: rgb(174,69,6); }

/* ── HERO ── */
.d5-hero {
  background: #0a0a0a;
  min-height: 92vh;
  position: relative;
  overflow: hidden;
  display: flex; align-items: center;
}
.d5-hero::before {
  content: '';
  position: absolute; inset: 0;
  background-image: repeating-linear-gradient(
      -55deg,
      transparent,
      transparent 60px,
      rgba(255,255,255,.025) 60px,
      rgba(255,255,255,.025) 61px
  );
  pointer-events: none;
}
.d5-hero-bg-num {
  position: absolute;
  right: -40px; bottom: -60px;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(14rem, 28vw, 28rem);
  color: rgba(255,255,255,.025);
  line-height: 1;
  pointer-events: none;
  user-select: none;
}
.d5-hero-eyebrow {
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: .78rem;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgb(255,107,32);
  margin-bottom: 1rem;
  display: flex; align-items: center; gap: .8rem;
}
.d5-hero-eyebrow::before {
  content: '';
  display: inline-block;
  width: 32px; height: 2px;
  background: rgb(255,107,32);
}
.d5-hero h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(4rem, 10vw, 9rem);
  color: white;
  line-height: .9;
  letter-spacing: .02em;
}
.d5-stroke { -webkit-text-stroke: 2px white; color: transparent; }
.d5-orange { color: rgb(255,107,32); }

.d5-hero-sub {
  font-size: 1.1rem;
  font-weight: 400;
  color: rgba(255,255,255,.5);
  line-height: 1.65;
  max-width: 380px;
  margin-top: 1.5rem;
}
.d5-btn-hero {
  background: rgb(255,107,32);
  color: white;
  font-family: 'Barlow', sans-serif;
  font-weight: 900;
  font-size: .9rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  border: none;
  padding: 1rem 2.2rem;
  clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
  text-decoration: none;
  display: inline-block;
  transition: background .15s, transform .15s;
  margin-top: 2rem;
}
.d5-btn-hero:hover { background: rgb(174,69,6); color: white; transform: scale(1.03); }

.d5-btn-hero-outline {
  color: white;
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: .9rem;
  letter-spacing: .1em;
  text-transform: uppercase;
  border: 1.5px solid rgba(255,255,255,.3);
  padding: .97rem 2.2rem;
  text-decoration: none;
  display: inline-block;
  transition: border-color .15s;
  margin-top: 2rem;
}
.d5-btn-hero-outline:hover { border-color: white; color: white; }

.d5-hero-panel { border-left: 2px solid rgba(255,255,255,.1); padding-left: 2rem; }
.d5-hero-panel-item { margin-bottom: 2rem; }
.d5-panel-label {
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: .72rem;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: rgba(255,255,255,.35);
  margin-bottom: .2rem;
}
.d5-panel-val {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.5rem;
  color: white;
  line-height: 1;
}
.d5-panel-val span { color: rgb(255,107,32); }

/* ── TICKER ── */
.d5-ticker-wrap { background: rgb(255,107,32); overflow: hidden; padding: .7rem 0; white-space: nowrap; }
.d5-ticker-inner {
  display: inline-flex;
  animation: d5ticker 20s linear infinite;
}
.d5-ticker-item {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.2rem;
  letter-spacing: .06em;
  color: white;
  padding: 0 1.5rem;
  display: flex; align-items: center; gap: .8rem;
}
.d5-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,.5); }
@keyframes d5ticker {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ── DIENSTEN ── */
.d5-diensten { padding: 5rem 0; background: #f5f5f0; }

.d5-section-eyebrow {
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: .78rem;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: rgb(255,107,32);
  display: flex; align-items: center; gap: .7rem;
  margin-bottom: .6rem;
}
.d5-section-eyebrow::before { content: ''; display: inline-block; width: 24px; height: 2px; background: rgb(255,107,32); }
.d5-section-h { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.5rem, 5vw, 4rem); color: #0a0a0a; line-height: .95; }

.d5-dienst-tile {
  background: #0a0a0a;
  color: white;
  padding: 2rem 1.8rem;
  height: 100%;
  position: relative;
  overflow: hidden;
  transition: transform .2s;
  cursor: default;
}
.d5-dienst-tile:hover { transform: translateY(-4px); }
.d5-dienst-tile::after {
  content: '';
  position: absolute; bottom: 0; left: 0;
  height: 3px; width: 0;
  background: rgb(255,107,32);
  transition: width .3s;
}
.d5-dienst-tile:hover::after { width: 100%; }

.d5-tile-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 3.5rem;
  color: rgba(255,255,255,.07);
  line-height: 1;
  position: absolute;
  top: .8rem; right: 1.2rem;
}
.d5-tile-icon { color: rgb(255,107,32); font-size: 1.5rem; margin-bottom: .8rem; }
.d5-tile-title { font-family: 'Bebas Neue', sans-serif; font-size: 1.4rem; letter-spacing: .04em; margin-bottom: .5rem; color: white; }
.d5-tile-desc { font-size: .85rem; color: rgba(255,255,255,.55); line-height: 1.6; margin: 0; }

.d5-white-tile { background: #f5f5f0; border: 1.5px solid #e0e0d8; color: #0a0a0a; }
.d5-white-tile .d5-tile-title { color: #0a0a0a; }
.d5-white-tile .d5-tile-desc { color: #888880; }
.d5-white-tile .d5-tile-num { color: rgba(0,0,0,.05); }

.d5-orange-tile { background: rgb(255,107,32); }
.d5-orange-tile .d5-tile-icon { color: white; }
.d5-orange-tile .d5-tile-num { color: rgba(255,255,255,.15); }
.d5-orange-tile .d5-tile-desc { color: rgba(255,255,255,.7); }
.d5-orange-tile::after { background: white; }

/* ── OVER ── */
.d5-over { padding: 5rem 0; background: #0a0a0a; }
.d5-over-label {
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: .75rem;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: rgb(255,107,32);
  margin-bottom: 1rem;
  display: flex; align-items: center; gap: .7rem;
}
.d5-over-label::before { content: ''; width: 24px; height: 2px; background: rgb(255,107,32); display: inline-block; }
.d5-over-h { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.8rem, 6vw, 5rem); color: white; line-height: .95; }
.d5-over-sub { font-size: .97rem; color: rgba(255,255,255,.5); line-height: 1.7; max-width: 440px; margin-top: 1.2rem; }

.d5-check-row {
  display: flex; align-items: flex-start; gap: .9rem;
  padding: .7rem 0;
  border-bottom: 1px solid rgba(255,255,255,.08);
  font-size: .92rem;
  color: rgba(255,255,255,.75);
}
.d5-check-row:last-child { border-bottom: none; }
.d5-check-row .bi-check { color: rgb(255,107,32); font-size: 1.2rem; flex-shrink: 0; }

.d5-over-visual {
  background: #1a1a1a;
  border: 1px solid rgba(255,255,255,.08);
  aspect-ratio: 4/5;
  display: flex; align-items: center; justify-content: center;
  position: relative;
  overflow: hidden;
}
.d5-big-icon { font-size: 10rem; color: rgba(255,255,255,.05); }
.d5-over-score-badge {
  position: absolute;
  bottom: 2rem; left: -1rem;
  background: rgb(255,107,32);
  padding: 1.2rem 1.5rem;
  font-family: 'Bebas Neue', sans-serif;
}
.d5-num { font-size: 2.8rem; color: white; line-height: 1; }
.d5-lbl { font-size: .75rem; color: rgba(255,255,255,.7); font-family: 'Barlow', sans-serif; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }

/* ── TEAM ── */
.d5-team-tile { background: #0a0a0a; position: relative; overflow: hidden; transition: transform .2s; }
.d5-team-tile:hover { transform: scale(1.02); }
.d5-team-photo-area {
  aspect-ratio: 3/4;
  background: linear-gradient(145deg, #1a1a1a, #2e2e2e);
  display: flex; align-items: flex-end; justify-content: center;
  overflow: hidden; position: relative;
}
.d5-silhouette { font-size: 8rem; color: rgba(255,255,255,.1); margin-bottom: .5rem; }
.d5-team-photo-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.8) 0%, transparent 55%); }
.d5-team-info-abs { position: absolute; bottom: 0; left: 0; right: 0; padding: 1.2rem; }
.d5-tm-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; color: white; letter-spacing: .04em; }
.d5-tm-role { font-size: .75rem; font-weight: 700; color: rgb(255,107,32); letter-spacing: .08em; text-transform: uppercase; margin-top: .1rem; }
.d5-tm-spec {
  display: inline-block;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.15);
  color: rgba(255,255,255,.6);
  font-size: .7rem; font-weight: 700;
  letter-spacing: .05em; text-transform: uppercase;
  padding: .2rem .6rem; margin-top: .5rem; margin-right: .25rem;
}

/* ── PROCESS ── */
.d5-process { padding: 5rem 0; background: rgb(255,107,32); }
.d5-proc-label { font-size: .75rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: rgba(255,255,255,.6); display: flex; align-items: center; gap: .7rem; margin-bottom: .6rem; font-family: 'Barlow', sans-serif; }
.d5-proc-label::before { content: ''; width: 24px; height: 2px; background: rgba(255,255,255,.6); display: inline-block; }
.d5-proc-h { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.5rem, 5vw, 4rem); color: white; }

.d5-step-line { display: flex; gap: 1.5rem; padding: 1.5rem 0; border-bottom: 1px solid rgba(255,255,255,.2); align-items: flex-start; }
.d5-step-line:last-child { border-bottom: none; }
.d5-step-n { font-family: 'Bebas Neue', sans-serif; font-size: 3rem; color: rgba(255,255,255,.25); line-height: 1; flex-shrink: 0; width: 48px; }
.d5-step-title { font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; color: white; letter-spacing: .04em; }
.d5-step-desc { font-size: .87rem; color: rgba(255,255,255,.7); line-height: 1.6; margin-top: .25rem; }

/* ── REVIEWS ── */
.d5-reviews { padding: 5rem 0; background: #0a0a0a; }
.d5-rev-score-big { font-family: 'Bebas Neue', sans-serif; font-size: 7rem; color: white; line-height: 1; }
.d5-rev-score-big span { color: rgb(255,107,32); }
.d5-rev-label-big { font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.4); font-family: 'Barlow', sans-serif; }
.d5-rev-stars { color: rgb(255,107,32); font-size: 1rem; letter-spacing: .1rem; }

.d5-review-card-dark { border: 1px solid rgba(255,255,255,.1); padding: 2rem; height: 100%; position: relative; }
.d5-review-card-dark::before {
  content: '"';
  font-family: 'Bebas Neue', sans-serif;
  font-size: 6rem; color: rgb(255,107,32); opacity: .3;
  position: absolute; top: .5rem; left: 1.2rem; line-height: 1;
}
.d5-rev-text { font-size: .9rem; color: rgba(255,255,255,.65); line-height: 1.7; padding-top: 2rem; font-style: italic; }
.d5-rev-name { font-family: 'Bebas Neue', sans-serif; font-size: 1rem; color: white; letter-spacing: .05em; margin-top: .8rem; }
.d5-rev-date { font-size: .73rem; color: rgba(255,255,255,.3); font-weight: 700; letter-spacing: .06em; text-transform: uppercase; font-family: 'Barlow', sans-serif; }

/* ── CONTACT ── */
.d5-contact { padding: 5rem 0; background: #f5f5f0; }

.d5-contact .d5-section-eyebrow { color: rgb(255,107,32); }
.d5-contact .d5-section-h { color: #0a0a0a; }

.d5-contact-input {
  background: white;
  border: 1.5px solid #e0e0d8;
  border-radius: 0;
  padding: .75rem .9rem;
  font-size: .9rem;
  font-family: 'Barlow', sans-serif;
  width: 100%;
  color: #0a0a0a;
  transition: border-color .2s;
  display: block;
}
.d5-contact-input:focus { outline: none; border-color: rgb(255,107,32); }
.d5-contact-label { font-size: .72rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #888880; margin-bottom: .3rem; display: block; font-family: 'Barlow', sans-serif; }

.d5-btn-submit-blk {
  background: #0a0a0a;
  color: white;
  font-family: 'Barlow', sans-serif;
  font-weight: 900;
  font-size: .85rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  border: none;
  padding: .95rem 2rem;
  width: 100%;
  clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
  transition: background .15s;
  cursor: pointer;
}
.d5-btn-submit-blk:hover { background: rgb(255,107,32); }

.d5-info-row { display: flex; gap: .9rem; margin-bottom: 1.1rem; align-items: flex-start; }
.d5-info-icon { font-size: 1.1rem; color: rgb(255,107,32); flex-shrink: 0; margin-top: .1rem; }
.d5-info-lbl { font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #888880; font-family: 'Barlow', sans-serif; }
.d5-info-val { font-size: .9rem; font-weight: 700; color: #0a0a0a; font-family: 'Barlow', sans-serif; }
.d5-info-val a { color: #0a0a0a; text-decoration: none; }
.d5-info-val a:hover { color: rgb(255,107,32); }

.d5-hours-line { display: flex; justify-content: space-between; padding: .4rem 0; border-bottom: 1px solid #e0e0d8; font-size: .85rem; font-family: 'Barlow', sans-serif; }
.d5-hours-line:last-child { border-bottom: none; }
.d5-hl-day { font-weight: 700; color: #0a0a0a; }
.d5-hl-time { color: #888880; }

/* ── FOOTER ── */
.d5-footer { background: #0a0a0a; color: rgba(255,255,255,.4); padding: 3rem 0 1.8rem; font-size: .85rem; font-family: 'Barlow', sans-serif; }
.d5-foot-brand { font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; color: white; letter-spacing: .06em; }
.d5-footer h6 { font-family: 'Barlow', sans-serif; font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.25); margin-bottom: .8rem; }
.d5-footer ul { list-style: none; padding: 0; margin: 0; }
.d5-footer ul li { margin-bottom: .45rem; }
.d5-footer ul li a { color: rgba(255,255,255,.5); text-decoration: none; transition: color .2s; }
.d5-footer ul li a:hover { color: rgb(255,107,32); }
.d5-footer hr { border-color: rgba(255,255,255,.08); }
.d5-foot-bottom { font-size: .75rem; color: rgba(255,255,255,.2); }
.d5-soc-btn { display: inline-grid; place-items: center; width: 34px; height: 34px; background: rgba(255,255,255,.07); color: rgba(255,255,255,.5); text-decoration: none; font-size: .95rem; transition: background .2s, color .2s; }
.d5-soc-btn:hover { background: rgb(255,107,32); color: white; }

/* ── REVEAL ── */
[data-r] { opacity: 0; transform: translateY(20px); transition: opacity .5s, transform .5s; }
[data-r].in { opacity: 1; transform: none; }
[data-r][data-d="1"] { transition-delay: .07s; }
[data-r][data-d="2"] { transition-delay: .14s; }
[data-r][data-d="3"] { transition-delay: .21s; }
[data-r][data-d="4"] { transition-delay: .28s; }
[data-r][data-d="5"] { transition-delay: .35s; }
[data-r][data-d="6"] { transition-delay: .42s; }

@media (max-width: 767px) {
  .d5-hero { min-height: auto; padding: 4rem 0 2rem; }
  .d5-hero h1 { font-size: 4.5rem; }
}
</style>