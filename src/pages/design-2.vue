<style>
    /* ── Design Tokens ──────────────────────────────── */
    :root {
      --pft-navy:    #0d1f3c;
      --pft-blue:    #1461b0;
      --pft-sky:     #3a8fe8;
      --pft-lime:    #b8f03a;
      --pft-light:   #f4f7fb;
      --pft-white:   #ffffff;
      --pft-gray:    #6b7a93;
      --pft-border:  #dde5f0;
      --radius-lg:   1.25rem;
      --radius-pill: 50rem;
    }

    /* ── Base ───────────────────────────────────────── */
    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }

    body {
      font-family: 'DM Sans', sans-serif;
      font-weight: 400;
      color: var(--pft-navy);
      background: var(--pft-white);
      overflow-x: hidden;
    }

    h1, h2, h3, h4, h5, .navbar-brand {
      font-family: 'Syne', sans-serif;
    }

    /* ── TOP BAR ────────────────────────────────────── */
    .topbar {
      background: var(--pft-navy);
      color: rgba(255,255,255,.75);
      font-size: .82rem;
      letter-spacing: .02em;
      padding: .4rem 0;
    }
    .topbar a { color: rgba(255,255,255,.75); text-decoration: none; }
    .topbar a:hover { color: var(--pft-lime); }
    .topbar .bi { font-size: .9rem; }

    /* ── NAVBAR ─────────────────────────────────────── */
    #mainNav {
      background: var(--pft-white);
      border-bottom: 2px solid var(--pft-border);
      transition: box-shadow .3s;
      padding: .85rem 0;
    }
    #mainNav.scrolled {
      box-shadow: 0 4px 24px rgba(13,31,60,.12);
    }

    .navbar-brand {
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--pft-navy);
      letter-spacing: -.01em;
      display: flex;
      align-items: center;
      gap: .55rem;
      text-decoration: none;
    }
    .brand-icon {
      width: 38px; height: 38px;
      background: var(--pft-blue);
      border-radius: 10px;
      display: grid; place-items: center;
    }
    .brand-icon .bi { color: var(--pft-lime); font-size: 1.3rem; }
    .brand-name span { color: var(--pft-blue); }

    .navbar-nav .nav-link {
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      font-size: .9rem;
      color: var(--pft-navy) !important;
      padding: .5rem .85rem !important;
      border-radius: 8px;
      transition: background .2s, color .2s;
      letter-spacing: .01em;
    }
    .navbar-nav .nav-link:hover,
    .navbar-nav .nav-link.active { background: var(--pft-light); color: var(--pft-blue) !important; }

    .btn-afspraak {
      background: var(--pft-blue);
      color: var(--pft-white) !important;
      border-radius: var(--radius-pill);
      padding: .5rem 1.4rem !important;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .88rem;
      border: none;
      transition: background .2s, transform .15s;
    }
    .btn-afspraak:hover { background: var(--pft-navy); transform: translateY(-1px); }

    /* ── HERO ───────────────────────────────────────── */
    .hero {
      min-height: 88vh;
      background: var(--pft-navy);
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
    }

    /* diagonal lime accent */
    .hero::before {
      content: '';
      position: absolute;
      top: -120px; right: -200px;
      width: 700px; height: 700px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(184,240,58,.18) 0%, transparent 70%);
      pointer-events: none;
    }
    .hero::after {
      content: '';
      position: absolute;
      bottom: -80px; left: -100px;
      width: 450px; height: 450px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(58,143,232,.15) 0%, transparent 70%);
      pointer-events: none;
    }

    .hero-badge {
      display: inline-flex; align-items: center; gap: .45rem;
      background: rgba(184,240,58,.15);
      border: 1px solid rgba(184,240,58,.35);
      color: var(--pft-lime);
      border-radius: var(--radius-pill);
      padding: .35rem 1rem;
      font-size: .8rem;
      font-weight: 600;
      letter-spacing: .05em;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }

    .hero h1 {
      font-size: clamp(2.4rem, 5.5vw, 4.2rem);
      font-weight: 800;
      color: var(--pft-white);
      line-height: 1.1;
      letter-spacing: -.02em;
    }
    .hero h1 .accent { color: var(--pft-lime); }

    .hero .lead {
      color: rgba(255,255,255,.65);
      font-size: 1.1rem;
      font-weight: 300;
      line-height: 1.7;
      max-width: 480px;
    }

    .hero-cta { display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 2.2rem; }

    .btn-hero-primary {
      background: var(--pft-lime);
      color: var(--pft-navy) !important;
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      border-radius: var(--radius-pill);
      padding: .9rem 2rem;
      font-size: 1rem;
      border: none;
      text-decoration: none;
      transition: transform .2s, box-shadow .2s;
      box-shadow: 0 4px 20px rgba(184,240,58,.35);
    }
    .btn-hero-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(184,240,58,.45); }

    .btn-hero-ghost {
      background: transparent;
      color: var(--pft-white) !important;
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      border-radius: var(--radius-pill);
      padding: .88rem 2rem;
      font-size: 1rem;
      border: 2px solid rgba(255,255,255,.3);
      text-decoration: none;
      transition: border-color .2s, background .2s;
    }
    .btn-hero-ghost:hover { border-color: var(--pft-white); background: rgba(255,255,255,.07); }

    /* hero stats */
    .hero-stats {
      display: flex; gap: 2.5rem; margin-top: 3rem; flex-wrap: wrap;
    }
    .hero-stat-val {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 2rem;
      color: var(--pft-white);
      line-height: 1;
    }
    .hero-stat-val sup { font-size: 1rem; color: var(--pft-lime); }
    .hero-stat-lbl {
      font-size: .8rem;
      color: rgba(255,255,255,.5);
      margin-top: .2rem;
    }

    /* hero image card */
    .hero-image-wrap {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .hero-img-main {
      width: 100%;
      max-width: 520px;
      border-radius: var(--radius-lg);
      object-fit: cover;
      aspect-ratio: 4/5;
      background: linear-gradient(160deg, #1461b0 0%, #0d1f3c 100%);
      /* placeholder – replace src with real photo */
      display: flex; align-items: center; justify-content: center;
      overflow: hidden;
    }
    .hero-img-main svg { opacity: .12; }

    .hero-float-card {
      position: absolute;
      bottom: 2rem; left: -1.5rem;
      background: var(--pft-white);
      border-radius: var(--radius-lg);
      padding: 1rem 1.4rem;
      box-shadow: 0 12px 40px rgba(13,31,60,.22);
      display: flex; align-items: center; gap: 1rem;
    }
    .hero-float-icon {
      width: 44px; height: 44px;
      background: var(--pft-lime);
      border-radius: 12px;
      display: grid; place-items: center;
      flex-shrink: 0;
    }
    .hero-float-icon .bi { color: var(--pft-navy); font-size: 1.3rem; }
    .hero-float-label {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .9rem;
      color: var(--pft-navy);
    }
    .hero-float-sub { font-size: .75rem; color: var(--pft-gray); }

    /* ── SECTION HELPERS ────────────────────────────── */
    section { padding: 5rem 0; }
    .section-label {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .78rem;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--pft-blue);
      margin-bottom: .6rem;
    }
    .section-title {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: clamp(1.7rem, 3.2vw, 2.5rem);
      color: var(--pft-navy);
      letter-spacing: -.02em;
      line-height: 1.15;
    }
    .section-title .accent { color: var(--pft-blue); }
    .section-sub {
      color: var(--pft-gray);
      font-size: 1rem;
      font-weight: 300;
      line-height: 1.7;
      max-width: 560px;
    }
    .divider-lime {
      width: 48px; height: 4px;
      background: var(--pft-lime);
      border-radius: 4px;
      margin-bottom: 1.4rem;
    }

    /* ── BEHANDELINGEN ──────────────────────────────── */
    #behandelingen { background: var(--pft-light); }

    .behandeling-card {
      background: var(--pft-white);
      border-radius: var(--radius-lg);
      padding: 1.8rem 1.6rem;
      border: 1px solid var(--pft-border);
      height: 100%;
      transition: transform .25s, box-shadow .25s, border-color .25s;
      position: relative;
      overflow: hidden;
    }
    .behandeling-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--pft-blue), var(--pft-sky));
      opacity: 0;
      transition: opacity .25s;
    }
    .behandeling-card:hover { transform: translateY(-5px); box-shadow: 0 16px 40px rgba(13,31,60,.1); border-color: var(--pft-sky); }
    .behandeling-card:hover::before { opacity: 1; }

    .behandeling-icon {
      width: 52px; height: 52px;
      border-radius: 14px;
      background: var(--pft-light);
      display: grid; place-items: center;
      margin-bottom: 1.1rem;
      transition: background .25s;
    }
    .behandeling-card:hover .behandeling-icon { background: var(--pft-blue); }
    .behandeling-icon .bi { font-size: 1.4rem; color: var(--pft-blue); transition: color .25s; }
    .behandeling-card:hover .behandeling-icon .bi { color: var(--pft-white); }

    .behandeling-card h5 {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 1rem;
      color: var(--pft-navy);
      margin-bottom: .5rem;
    }
    .behandeling-card p {
      font-size: .875rem;
      color: var(--pft-gray);
      line-height: 1.65;
      margin: 0;
    }

    /* ── OVER ONS ───────────────────────────────────── */
    .over-img-wrap {
      position: relative;
    }
    .over-img-main {
      border-radius: var(--radius-lg);
      width: 100%;
      aspect-ratio: 5/6;
      object-fit: cover;
      background: linear-gradient(145deg, #1461b0 0%, #0d3775 100%);
      overflow: hidden;
      display: flex; align-items: center; justify-content: center;
    }
    .over-img-main svg { opacity: .1; }
    .over-float-badge {
      position: absolute;
      top: 2rem; right: -1.5rem;
      background: var(--pft-lime);
      border-radius: var(--radius-lg);
      padding: 1.2rem 1.5rem;
      box-shadow: 0 10px 30px rgba(184,240,58,.3);
      text-align: center;
    }
    .over-float-badge .num {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 2rem;
      color: var(--pft-navy);
      line-height: 1;
    }
    .over-float-badge .lbl {
      font-size: .75rem;
      font-weight: 600;
      color: var(--pft-navy);
      opacity: .7;
    }

    .check-list { list-style: none; padding: 0; margin: 0; }
    .check-list li {
      display: flex; align-items: flex-start; gap: .75rem;
      font-size: .95rem;
      color: var(--pft-navy);
      margin-bottom: .9rem;
      font-weight: 400;
    }
    .check-list .bi-check-circle-fill { color: var(--pft-blue); font-size: 1.1rem; flex-shrink: 0; margin-top: .1rem; }

    /* ── TEAM ───────────────────────────────────────── */
    #team { background: var(--pft-light); }

    .team-card {
      background: var(--pft-white);
      border-radius: var(--radius-lg);
      border: 1px solid var(--pft-border);
      overflow: hidden;
      transition: box-shadow .25s, transform .25s;
    }
    .team-card:hover { box-shadow: 0 14px 40px rgba(13,31,60,.1); transform: translateY(-4px); }

    .team-photo {
      aspect-ratio: 4/3;
      background: linear-gradient(135deg, #1e3f72 0%, #1461b0 100%);
      display: flex; align-items: flex-end; justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .team-photo .silhouette { font-size: 6rem; color: rgba(255,255,255,.18); padding-bottom: .5rem; }
    .team-photo-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(13,31,60,.6) 0%, transparent 50%);
    }
    .team-info { padding: 1.2rem 1.4rem; }
    .team-info h5 {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 1rem;
      margin-bottom: .2rem;
      color: var(--pft-navy);
    }
    .team-info .role { font-size: .82rem; color: var(--pft-blue); font-weight: 500; margin-bottom: .6rem; }
    .team-info .spec-tag {
      display: inline-block;
      background: var(--pft-light);
      border: 1px solid var(--pft-border);
      border-radius: var(--radius-pill);
      padding: .2rem .7rem;
      font-size: .75rem;
      color: var(--pft-navy);
      margin: .15rem .1rem;
    }

    /* ── REVIEWS ────────────────────────────────────── */
    #reviews { background: var(--pft-navy); }
    #reviews .section-label { color: var(--pft-lime); }
    #reviews .section-title { color: var(--pft-white); }
    #reviews .section-sub { color: rgba(255,255,255,.55); }
    #reviews .divider-lime { background: var(--pft-lime); }

    .review-card {
      background: rgba(255,255,255,.06);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: var(--radius-lg);
      padding: 1.8rem 1.6rem;
      height: 100%;
    }
    .review-stars { color: #fbbf24; font-size: 1rem; margin-bottom: 1rem; letter-spacing: .1rem; }
    .review-text {
      font-size: .92rem;
      color: rgba(255,255,255,.75);
      line-height: 1.7;
      margin-bottom: 1.2rem;
      font-style: italic;
    }
    .reviewer-name {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .88rem;
      color: var(--pft-white);
    }
    .reviewer-date { font-size: .78rem; color: rgba(255,255,255,.4); }

    .avg-score {
      display: inline-flex; align-items: center; gap: .6rem;
      background: var(--pft-lime);
      color: var(--pft-navy);
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.5rem;
      border-radius: var(--radius-pill);
      padding: .6rem 1.4rem;
      margin-bottom: 1.5rem;
    }
    .avg-score .bi { font-size: 1.2rem; color: #fbbf24; }

    /* ── ZORGVERZEKERAARS ───────────────────────────── */
    .verzekering-badge {
      background: var(--pft-light);
      border: 1px solid var(--pft-border);
      border-radius: 12px;
      padding: .9rem 1.4rem;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .85rem;
      color: var(--pft-navy);
      letter-spacing: .02em;
      transition: background .2s, border-color .2s;
    }
    .verzekering-badge:hover { background: var(--pft-white); border-color: var(--pft-sky); }

    /* ── CONTACT ────────────────────────────────────── */
    #contact { background: var(--pft-light); }

    .contact-box {
      background: var(--pft-white);
      border: 1px solid var(--pft-border);
      border-radius: var(--radius-lg);
      padding: 2.2rem 2rem;
    }

    .contact-item {
      display: flex; align-items: flex-start; gap: 1rem;
      margin-bottom: 1.4rem;
    }
    .contact-item-icon {
      width: 44px; height: 44px;
      background: var(--pft-blue);
      border-radius: 12px;
      display: grid; place-items: center;
      flex-shrink: 0;
    }
    .contact-item-icon .bi { color: var(--pft-white); font-size: 1.1rem; }
    .contact-item-label { font-size: .78rem; color: var(--pft-gray); font-weight: 500; text-transform: uppercase; letter-spacing: .06em; }
    .contact-item-val { font-family: 'Syne', sans-serif; font-weight: 700; font-size: .95rem; color: var(--pft-navy); }
    .contact-item-val a { color: var(--pft-navy); text-decoration: none; }
    .contact-item-val a:hover { color: var(--pft-blue); }

    .form-label { font-weight: 500; font-size: .85rem; color: var(--pft-navy); margin-bottom: .35rem; }
    .form-control, .form-select {
      border: 1.5px solid var(--pft-border);
      border-radius: 10px;
      font-size: .9rem;
      padding: .65rem .9rem;
      color: var(--pft-navy);
      transition: border-color .2s, box-shadow .2s;
    }
    .form-control:focus, .form-select:focus {
      border-color: var(--pft-blue);
      box-shadow: 0 0 0 3px rgba(20,97,176,.12);
    }
    .btn-submit {
      background: var(--pft-blue);
      color: var(--pft-white);
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      border-radius: var(--radius-pill);
      padding: .75rem 2rem;
      border: none;
      width: 100%;
      font-size: .95rem;
      transition: background .2s, transform .15s;
    }
    .btn-submit:hover { background: var(--pft-navy); transform: translateY(-1px); }

    /* openingstijden table */
    .openings-table { width: 100%; }
    .openings-table tr td { padding: .4rem 0; font-size: .88rem; border-top: 1px solid var(--pft-border); }
    .openings-table tr:first-child td { border-top: none; }
    .openings-table td:first-child { color: var(--pft-navy); font-weight: 500; }
    .openings-table td:last-child { color: var(--pft-gray); text-align: right; }
    .open-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #22c55e; margin-right: .4rem; }

    /* map placeholder */
    .map-placeholder {
      background: linear-gradient(140deg, #dde5f0 0%, #c8d6ec 100%);
      border-radius: var(--radius-lg);
      height: 240px;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: .6rem;
      color: var(--pft-navy);
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .95rem;
      border: 1px solid var(--pft-border);
    }
    .map-placeholder .bi { font-size: 2.5rem; color: var(--pft-blue); }

    /* ── CTA STRIP ──────────────────────────────────── */
    .cta-strip {
      background: linear-gradient(135deg, var(--pft-blue) 0%, #0d3775 100%);
      padding: 4rem 0;
    }
    .cta-strip h2 {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      color: var(--pft-white);
      font-size: clamp(1.5rem, 3vw, 2.2rem);
    }
    .cta-strip p { color: rgba(255,255,255,.7); font-size: .95rem; }
    .btn-cta-lime {
      background: var(--pft-lime);
      color: var(--pft-navy) !important;
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      border-radius: var(--radius-pill);
      padding: .9rem 2rem;
      border: none;
      text-decoration: none;
      font-size: 1rem;
      transition: transform .2s, box-shadow .2s;
      box-shadow: 0 4px 20px rgba(184,240,58,.3);
    }
    .btn-cta-lime:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(184,240,58,.4); }
    .btn-cta-ghost {
      background: transparent;
      color: var(--pft-white) !important;
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      border-radius: var(--radius-pill);
      padding: .88rem 1.8rem;
      border: 2px solid rgba(255,255,255,.4);
      text-decoration: none;
      font-size: 1rem;
      transition: border-color .2s, background .2s;
    }
    .btn-cta-ghost:hover { border-color: var(--pft-white); background: rgba(255,255,255,.08); }

    /* ── FOOTER ─────────────────────────────────────── */
    footer {
      background: var(--pft-navy);
      color: rgba(255,255,255,.55);
      padding: 3.5rem 0 2rem;
      font-size: .875rem;
    }
    footer .footer-brand {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.2rem;
      color: var(--pft-white);
      display: flex; align-items: center; gap: .55rem;
      text-decoration: none;
      margin-bottom: .8rem;
    }
    footer p { line-height: 1.7; }
    footer h6 {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .78rem;
      text-transform: uppercase;
      letter-spacing: .1em;
      color: rgba(255,255,255,.35);
      margin-bottom: 1rem;
    }
    footer ul { list-style: none; padding: 0; margin: 0; }
    footer ul li { margin-bottom: .55rem; }
    footer ul li a { color: rgba(255,255,255,.6); text-decoration: none; transition: color .2s; font-size: .88rem; }
    footer ul li a:hover { color: var(--pft-lime); }
    .footer-divider { border-color: rgba(255,255,255,.1); margin: 2rem 0 1.2rem; }
    .footer-bottom { font-size: .78rem; color: rgba(255,255,255,.3); }
    .social-link {
      display: inline-grid; place-items: center;
      width: 36px; height: 36px;
      border-radius: 50%;
      background: rgba(255,255,255,.08);
      color: rgba(255,255,255,.6);
      text-decoration: none;
      font-size: 1rem;
      transition: background .2s, color .2s;
    }
    .social-link:hover { background: var(--pft-lime); color: var(--pft-navy); }

    /* ── SCROLL REVEAL (CSS only) ───────────────────── */
    [data-reveal] {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity .55s ease, transform .55s ease;
    }
    [data-reveal].revealed {
      opacity: 1;
      transform: none;
    }
    [data-reveal-delay="1"] { transition-delay: .08s; }
    [data-reveal-delay="2"] { transition-delay: .16s; }
    [data-reveal-delay="3"] { transition-delay: .24s; }
    [data-reveal-delay="4"] { transition-delay: .32s; }
    [data-reveal-delay="5"] { transition-delay: .40s; }
    [data-reveal-delay="6"] { transition-delay: .48s; }

    /* ── RESPONSIVE TWEAKS ──────────────────────────── */
    @media (max-width: 991.98px) {
      .hero { min-height: auto; padding: 5rem 0 3rem; }
      .over-float-badge { right: .5rem; }
    }
    @media (max-width: 767.98px) {
      .hero-stats { gap: 1.5rem; }
      .hero-float-card { left: 0.5rem; bottom: 1rem; }
      .over-float-badge { position: static; margin-top: 1rem; display: inline-block; }
    }
</style>
<template>

  <!-- ─── TOP BAR ───────────────────────────────────────────── -->
  <div class="topbar d-none d-md-block">
    <div class="container-xl">
      <div class="d-flex justify-content-between align-items-center">
        <div class="d-flex gap-4">
          <a href="tel:0534000000"><i class="bi bi-telephone-fill me-1"></i>053 400 0000</a>
          <a href="mailto:info@performancefysiotwente.nl"><i class="bi bi-envelope-fill me-1"></i>info@performancefysiotwente.nl</a>
        </div>
        <div class="d-flex gap-3 align-items-center">
          <span><i class="bi bi-clock-fill me-1"></i>Ma – Vr: 08:00 – 20:00</span>
          <a href="#" title="Facebook"><i class="bi bi-facebook"></i></a>
          <a href="#" title="Instagram"><i class="bi bi-instagram"></i></a>
          <a href="#" title="LinkedIn"><i class="bi bi-linkedin"></i></a>
        </div>
      </div>
    </div>
  </div>

  <!-- ─── NAVBAR ───────────────────────────────────────────── -->
  <nav class="navbar navbar-expand-lg sticky-top" id="mainNav">
    <div class="container-xl">

      <a class="navbar-brand" href="#">
        <div class="brand-icon"><i class="bi bi-activity"></i></div>
        <div class="brand-name">Performance&nbsp;<span>Fysio</span>&nbsp;Twente</div>
      </a>

      <button class="navbar-toggler border-0 shadow-none" type="button"
              data-bs-toggle="collapse" data-bs-target="#navMenu"
              aria-controls="navMenu" aria-expanded="false" aria-label="Menu openen">
        <i class="bi bi-list fs-2" style="color:var(--pft-navy)"></i>
      </button>

      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav mx-auto gap-1">
          <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="#behandelingen">Behandelingen</a></li>
          <li class="nav-item"><a class="nav-link" href="#over-ons">Over ons</a></li>
          <li class="nav-item"><a class="nav-link" href="#team">Ons team</a></li>
          <li class="nav-item"><a class="nav-link" href="#reviews">Reviews</a></li>
          <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
        </ul>
        <a href="#contact" class="btn-afspraak nav-link ms-lg-2">Afspraak maken</a>
      </div>
    </div>
  </nav>

  <!-- ─── HERO ──────────────────────────────────────────────── -->
  <section class="hero" id="home">
    <div class="container-xl">
      <div class="row align-items-center gy-5">

        <!-- text -->
        <div class="col-lg-6" data-reveal>
          <div class="hero-badge"><i class="bi bi-geo-alt-fill"></i>Enschede, Overijssel</div>
          <h1>
            Beweeg beter.<br>
            Voel je <span class="accent">sterker</span>.<br>
            Leef voluit.
          </h1>
          <p class="lead mt-3">
            Persoonlijke fysiotherapie op hoog niveau — van sporters tot senioren.
            Samen bepalen we uw traject naar herstel en optimale prestaties.
          </p>

          <div class="hero-cta">
            <a href="#contact" class="btn-hero-primary">
              <i class="bi bi-calendar-check me-2"></i>Maak een afspraak
            </a>
            <a href="#behandelingen" class="btn-hero-ghost">
              Onze behandelingen
            </a>
          </div>

          <div class="hero-stats">
            <div>
              <div class="hero-stat-val">12<sup>+</sup></div>
              <div class="hero-stat-lbl">Jaar ervaring</div>
            </div>
            <div>
              <div class="hero-stat-val">3.200<sup>+</sup></div>
              <div class="hero-stat-lbl">Tevreden patiënten</div>
            </div>
            <div>
              <div class="hero-stat-val">9,3</div>
              <div class="hero-stat-lbl">Gemiddeld cijfer</div>
            </div>
          </div>
        </div>

        <!-- image -->
        <div class="col-lg-6" data-reveal data-reveal-delay="2">
          <div class="hero-image-wrap">
            <div class="hero-img-main">
              <!-- placeholder graphic; replace with <img src="..." alt="..."> -->
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" width="320">
                <circle cx="200" cy="170" r="70" fill="white"/>
                <rect x="130" y="255" width="140" height="200" rx="70" fill="white"/>
                <rect x="60" y="290" width="100" height="28" rx="14" fill="white" transform="rotate(-30 60 290)"/>
                <rect x="240" y="290" width="100" height="28" rx="14" fill="white" transform="rotate(30 240 290)"/>
              </svg>
            </div>

            <div class="hero-float-card">
              <div class="hero-float-icon"><i class="bi bi-award-fill"></i></div>
              <div>
                <div class="hero-float-label">Erkende praktijk</div>
                <div class="hero-float-sub">Alle zorgverzekeraars</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ─── BEHANDELINGEN ─────────────────────────────────────── -->
  <section id="behandelingen">
    <div class="container-xl">

      <div class="row justify-content-center mb-5" data-reveal>
        <div class="col-lg-7 text-center">
          <div class="section-label">Wat wij bieden</div>
          <div class="divider-lime mx-auto"></div>
          <h2 class="section-title">Onze <span class="accent">behandelingen</span></h2>
          <p class="section-sub mx-auto mt-3">
            Van sportblessures en chronische pijn tot herstel na een operatie — wij bieden gespecialiseerde zorg voor iedereen.
          </p>
        </div>
      </div>

      <div class="row g-3">

        <div class="col-sm-6 col-lg-4" data-reveal data-reveal-delay="1">
          <div class="behandeling-card">
            <div class="behandeling-icon"><i class="bi bi-person-arms-up"></i></div>
            <h5>Sportfysiotherapie</h5>
            <p>Herstel van sportblessures en prestatieverbetering voor recreatieve en professionele sporters.</p>
          </div>
        </div>

        <div class="col-sm-6 col-lg-4" data-reveal data-reveal-delay="2">
          <div class="behandeling-card">
            <div class="behandeling-icon"><i class="bi bi-hand-index-thumb"></i></div>
            <h5>Manuele therapie</h5>
            <p>Gerichte behandeling van gewrichten en wervelkolom bij nek-, rug- en gewrichtsklachten.</p>
          </div>
        </div>

        <div class="col-sm-6 col-lg-4" data-reveal data-reveal-delay="3">
          <div class="behandeling-card">
            <div class="behandeling-icon"><i class="bi bi-lightning-charge"></i></div>
            <h5>Dry Needling</h5>
            <p>Effectieve behandelmethode bij spierspanning, triggerpoints en chronische pijn.</p>
          </div>
        </div>

        <div class="col-sm-6 col-lg-4" data-reveal data-reveal-delay="4">
          <div class="behandeling-card">
            <div class="behandeling-icon"><i class="bi bi-heart-pulse"></i></div>
            <h5>Revalidatie</h5>
            <p>Begeleiding bij herstel na een operatie, ongeluk of ernstige blessure, stap voor stap.</p>
          </div>
        </div>

        <div class="col-sm-6 col-lg-4" data-reveal data-reveal-delay="5">
          <div class="behandeling-card">
            <div class="behandeling-icon"><i class="bi bi-person-wheelchair"></i></div>
            <h5>Geriatriefysiotherapie</h5>
            <p>Specialistische zorg voor ouderen: valpreventie, mobiliteit en behoud van zelfstandigheid.</p>
          </div>
        </div>

        <div class="col-sm-6 col-lg-4" data-reveal data-reveal-delay="6">
          <div class="behandeling-card">
            <div class="behandeling-icon"><i class="bi bi-graph-up-arrow"></i></div>
            <h5>Shockwave therapie</h5>
            <p>Geavanceerde behandeling voor hardnekkige peesblessures, tennisarm en hielspoor.</p>
          </div>
        </div>

      </div>

      <div class="text-center mt-4" data-reveal>
        <a href="#contact" class="btn-hero-ghost" style="display:inline-flex;align-items:center;gap:.5rem;color:var(--pft-blue)!important;border-color:var(--pft-blue);">
          Alle behandelingen bekijken <i class="bi bi-arrow-right"></i>
        </a>
      </div>

    </div>
  </section>

  <!-- ─── OVER ONS ───────────────────────────────────────────── -->
  <section id="over-ons">
    <div class="container-xl">
      <div class="row align-items-center gy-5">

        <!-- image column -->
        <div class="col-lg-5" data-reveal>
          <div class="over-img-wrap">
            <div class="over-img-main">
              <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" width="220">
                <circle cx="150" cy="120" r="55" fill="white"/>
                <rect x="80" y="190" width="140" height="190" rx="70" fill="white"/>
                <rect x="20" y="215" width="90" height="22" rx="11" fill="white" transform="rotate(-25 20 215)"/>
                <rect x="190" y="215" width="90" height="22" rx="11" fill="white" transform="rotate(25 190 215)"/>
              </svg>
            </div>
            <div class="over-float-badge">
              <div class="num">50<sup style="font-size:1rem">+</sup></div>
              <div class="lbl">Tevreden<br>patiënten<br>per week</div>
            </div>
          </div>
        </div>

        <!-- text column -->
        <div class="col-lg-7 ps-lg-5" data-reveal data-reveal-delay="2">
          <div class="section-label">Over ons</div>
          <div class="divider-lime"></div>
          <h2 class="section-title">Topprestaties beginnen bij <span class="accent">gezond bewegen</span></h2>

          <p class="mt-3" style="color:var(--pft-gray);line-height:1.75;font-weight:300">
            Performance Fysio Twente is een moderne fysiotherapiepraktijk in het hart van Enschede. Wij geloven dat iedere patiënt recht heeft op een persoonlijke aanpak waarbij luisteren centraal staat. Of u nu klachten heeft aan uw rug, een sportsbuil hebt opgelopen of herstelt van een operatie — ons ervaren team staat voor u klaar.
          </p>
          <p style="color:var(--pft-gray);line-height:1.75;font-weight:300">
            Wij werken nauw samen met huisartsen, specialisten en andere zorgverleners in de regio Twente. Zo ontvangt u de meest complete en samenhangende zorg.
          </p>

          <ul class="check-list mt-3">
            <li><i class="bi bi-check-circle-fill"></i>Gespecialiseerde fysiotherapeuten met ruime ervaring</li>
            <li><i class="bi bi-check-circle-fill"></i>Directe toegankelijkheid — geen verwijzing nodig</li>
            <li><i class="bi bi-check-circle-fill"></i>Contracten met alle grote zorgverzekeraars</li>
            <li><i class="bi bi-check-circle-fill"></i>Online afspraak plannen, ook in avond en weekend</li>
            <li><i class="bi bi-check-circle-fill"></i>Ruime parkeerruimte en rolstoeltoegankelijk</li>
          </ul>

          <a href="#team" class="btn-hero-primary d-inline-flex align-items-center gap-2 mt-4" style="text-decoration:none;">
            Ontmoet ons team <i class="bi bi-arrow-right"></i>
          </a>
        </div>

      </div>
    </div>
  </section>

  <!-- ─── TEAM ───────────────────────────────────────────────── -->
  <section id="team">
    <div class="container-xl">

      <div class="row justify-content-center mb-5" data-reveal>
        <div class="col-lg-6 text-center">
          <div class="section-label">De mensen achter de praktijk</div>
          <div class="divider-lime mx-auto"></div>
          <h2 class="section-title">Ons <span class="accent">team</span></h2>
          <p class="section-sub mx-auto mt-3">
            Gedreven fysiotherapeuten, elk met hun eigen specialisatie — altijd klaar om u verder te helpen.
          </p>
        </div>
      </div>

      <div class="row g-4">

        <div class="col-sm-6 col-lg-3" data-reveal data-reveal-delay="1">
          <div class="team-card">
            <div class="team-photo">
              <div class="team-photo-overlay"></div>
              <span class="silhouette"><i class="bi bi-person-fill"></i></span>
            </div>
            <div class="team-info">
              <h5>Lars van den Berg</h5>
              <div class="role">Praktijkeigenaar & Fysiotherapeut</div>
              <span class="spec-tag">Sportfysio</span>
              <span class="spec-tag">Manuele therapie</span>
            </div>
          </div>
        </div>

        <div class="col-sm-6 col-lg-3" data-reveal data-reveal-delay="2">
          <div class="team-card">
            <div class="team-photo" style="background:linear-gradient(135deg,#1a4570 0%,#0a2d52 100%)">
              <div class="team-photo-overlay"></div>
              <span class="silhouette"><i class="bi bi-person-fill"></i></span>
            </div>
            <div class="team-info">
              <h5>Sophie Kleinjan</h5>
              <div class="role">Fysiotherapeut</div>
              <span class="spec-tag">Revalidatie</span>
              <span class="spec-tag">Dry Needling</span>
            </div>
          </div>
        </div>

        <div class="col-sm-6 col-lg-3" data-reveal data-reveal-delay="3">
          <div class="team-card">
            <div class="team-photo" style="background:linear-gradient(135deg,#0e3d6b 0%,#183d6e 100%)">
              <div class="team-photo-overlay"></div>
              <span class="silhouette"><i class="bi bi-person-fill"></i></span>
            </div>
            <div class="team-info">
              <h5>Tom Hesselink</h5>
              <div class="role">Fysiotherapeut</div>
              <span class="spec-tag">Geriatrie</span>
              <span class="spec-tag">Loopanalyse</span>
            </div>
          </div>
        </div>

        <div class="col-sm-6 col-lg-3" data-reveal data-reveal-delay="4">
          <div class="team-card">
            <div class="team-photo" style="background:linear-gradient(135deg,#1e4d8c 0%,#0d2a50 100%)">
              <div class="team-photo-overlay"></div>
              <span class="silhouette"><i class="bi bi-person-fill"></i></span>
            </div>
            <div class="team-info">
              <h5>Fleur Bosman</h5>
              <div class="role">Fysiotherapeut</div>
              <span class="spec-tag">Shockwave</span>
              <span class="spec-tag">Bekken</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>

  <!-- ─── REVIEWS ───────────────────────────────────────────── -->
  <section id="reviews">
    <div class="container-xl">

      <div class="row justify-content-between align-items-end mb-5 gy-3" data-reveal>
        <div class="col-lg-6">
          <div class="section-label">Wat onze patiënten zeggen</div>
          <div class="divider-lime"></div>
          <h2 class="section-title">Beoordelingen</h2>
          <p class="section-sub mt-2">Eerlijke ervaringen van mensen die ons al kennen.</p>
        </div>
        <div class="col-lg-auto">
          <div class="avg-score">
            <i class="bi bi-star-fill"></i>
            9,3 / 10
          </div>
          <div style="color:rgba(255,255,255,.4);font-size:.8rem">Gebaseerd op 214 beoordelingen</div>
        </div>
      </div>

      <div class="row g-4">

        <div class="col-md-6 col-lg-4" data-reveal data-reveal-delay="1">
          <div class="review-card">
            <div class="review-stars">★★★★★</div>
            <p class="review-text">"Na mijn knieoperatie begeleidde Lars mij perfect terug naar het voetbalveld. Professioneel, betrokken en enorm gemotiveerd. Kan ik iedereen aanraden!"</p>
            <div class="reviewer-name">Martijn de Vries</div>
            <div class="reviewer-date">maart 2026</div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4" data-reveal data-reveal-delay="2">
          <div class="review-card">
            <div class="review-stars">★★★★★</div>
            <p class="review-text">"Sophie heeft mijn jarenlange rugpijn eindelijk opgelost. Ze luistert goed, legt alles duidelijk uit en de behandelingen zijn effectief. Geweldige praktijk!"</p>
            <div class="reviewer-name">Annelies Wolbers</div>
            <div class="reviewer-date">februari 2026</div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4" data-reveal data-reveal-delay="3">
          <div class="review-card">
            <div class="review-stars">★★★★☆</div>
            <p class="review-text">"Vriendelijk team, fijne locatie en makkelijk bereikbaar. De dry needling-behandeling gaf snel verlichting van mijn schouderklachten. Zeer tevreden!"</p>
            <div class="reviewer-name">Henk Schuurman</div>
            <div class="reviewer-date">januari 2026</div>
          </div>
        </div>

      </div>

    </div>
  </section>

  <!-- ─── ZORGVERZEKERAARS ──────────────────────────────────── -->
  <section>
    <div class="container-xl">
      <div class="row justify-content-center mb-4" data-reveal>
        <div class="col-lg-6 text-center">
          <div class="section-label">Vergoedingen</div>
          <div class="divider-lime mx-auto"></div>
          <h2 class="section-title">Gecontracteerd met <span class="accent">alle</span> grote verzekeraars</h2>
          <p class="section-sub mx-auto mt-3">Wij hebben contracten met de meeste zorgverzekeraars, zodat u zo min mogelijk zelf betaalt.</p>
        </div>
      </div>

      <div class="row g-3 justify-content-center" data-reveal data-reveal-delay="2">
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">Zilveren Kruis</div>
        </div>
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">Menzis</div>
        </div>
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">VGZ</div>
        </div>
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">CZ</div>
        </div>
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">DSW</div>
        </div>
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">ONVZ</div>
        </div>
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">Interpolis</div>
        </div>
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="verzekering-badge">FBTO</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── CTA STRIP ─────────────────────────────────────────── -->
  <div class="cta-strip">
    <div class="container-xl">
      <div class="row align-items-center gy-4" data-reveal>
        <div class="col-lg-8">
          <h2>Klaar om te starten met uw herstel?</h2>
          <p>Maak direct een afspraak — geen verwijzing van huisarts nodig. U bent altijd welkom voor een eerste kennismaking.</p>
        </div>
        <div class="col-lg-4 text-lg-end d-flex gap-3 flex-wrap justify-content-lg-end">
          <a href="#contact" class="btn-cta-lime"><i class="bi bi-calendar-check me-2"></i>Afspraak maken</a>
          <a href="tel:0534000000" class="btn-cta-ghost"><i class="bi bi-telephone me-1"></i>Bel ons</a>
        </div>
      </div>
    </div>
  </div>

  <!-- ─── CONTACT ───────────────────────────────────────────── -->
  <section id="contact">
    <div class="container-xl">

      <div class="row justify-content-center mb-5" data-reveal>
        <div class="col-lg-6 text-center">
          <div class="section-label">We horen graag van u</div>
          <div class="divider-lime mx-auto"></div>
          <h2 class="section-title">Contact & <span class="accent">afspraak</span></h2>
        </div>
      </div>

      <div class="row g-4">

        <!-- contact info + hours -->
        <div class="col-lg-4" data-reveal>
          <div class="contact-box mb-4">
            <h5 class="fw-bold mb-3" style="font-family:'Syne',sans-serif">Contactgegevens</h5>

            <div class="contact-item">
              <div class="contact-item-icon"><i class="bi bi-geo-alt-fill"></i></div>
              <div>
                <div class="contact-item-label">Adres</div>
                <div class="contact-item-val">Gronausestraat 123<br>7533 EG Enschede</div>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-item-icon"><i class="bi bi-telephone-fill"></i></div>
              <div>
                <div class="contact-item-label">Telefoon</div>
                <div class="contact-item-val"><a href="tel:0534000000">053 400 0000</a></div>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-item-icon"><i class="bi bi-envelope-fill"></i></div>
              <div>
                <div class="contact-item-label">E-mail</div>
                <div class="contact-item-val"><a href="mailto:info@performancefysiotwente.nl">info@performancefysiotwente.nl</a></div>
              </div>
            </div>

            <div class="contact-item mb-0">
              <div class="contact-item-icon"><i class="bi bi-whatsapp"></i></div>
              <div>
                <div class="contact-item-label">WhatsApp</div>
                <div class="contact-item-val"><a href="#">Stuur een bericht</a></div>
              </div>
            </div>
          </div>

          <div class="contact-box">
            <h5 class="fw-bold mb-3" style="font-family:'Syne',sans-serif">
              <span class="open-dot"></span>Openingstijden
            </h5>
            <table class="openings-table">
              <tr><td>Maandag</td><td>08:00 – 20:00</td></tr>
              <tr><td>Dinsdag</td><td>08:00 – 20:00</td></tr>
              <tr><td>Woensdag</td><td>08:00 – 18:00</td></tr>
              <tr><td>Donderdag</td><td>08:00 – 20:00</td></tr>
              <tr><td>Vrijdag</td><td>08:00 – 17:00</td></tr>
              <tr><td>Zaterdag</td><td>09:00 – 13:00</td></tr>
              <tr><td>Zondag</td><td>Gesloten</td></tr>
            </table>
          </div>
        </div>

        <!-- form -->
        <div class="col-lg-4" data-reveal data-reveal-delay="2">
          <div class="contact-box">
            <h5 class="fw-bold mb-3" style="font-family:'Syne',sans-serif">Afspraak aanvragen</h5>

            <div class="mb-3">
              <label class="form-label">Naam</label>
              <input type="text" class="form-control" placeholder="Uw volledige naam" />
            </div>
            <div class="mb-3">
              <label class="form-label">Telefoon / E-mail</label>
              <input type="text" class="form-control" placeholder="Hoe mogen wij u bereiken?" />
            </div>
            <div class="mb-3">
              <label class="form-label">Behandeling</label>
              <select class="form-select">
                <option value="">Kies een behandeling…</option>
                <option>Sportfysiotherapie</option>
                <option>Manuele therapie</option>
                <option>Dry Needling</option>
                <option>Revalidatie</option>
                <option>Geriatriefysiotherapie</option>
                <option>Shockwave therapie</option>
                <option>Overig / weet ik niet</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Klacht of opmerking</label>
              <textarea class="form-control" rows="4" placeholder="Beschrijf uw klacht kort…"></textarea>
            </div>
            <div class="form-check mb-3">
              <input class="form-check-input" type="checkbox" id="privacyCheck" />
              <label class="form-check-label" for="privacyCheck" style="font-size:.8rem;color:var(--pft-gray)">
                Ik ga akkoord met de <a href="#" style="color:var(--pft-blue)">privacyverklaring</a>
              </label>
            </div>
            <button class="btn-submit">Verstuur aanvraag</button>
          </div>
        </div>

        <!-- map -->
        <div class="col-lg-4" data-reveal data-reveal-delay="4">
          <div class="map-placeholder mb-4">
            <i class="bi bi-map"></i>
            <span>Gronausestraat 123, Enschede</span>
            <a href="https://maps.google.com/?q=Gronausestraat+Enschede" target="_blank"
               style="color:var(--pft-blue);font-size:.82rem;font-weight:600;text-decoration:none">
              Open in Google Maps →
            </a>
          </div>

          <div class="contact-box">
            <h5 class="fw-bold mb-2" style="font-family:'Syne',sans-serif"><i class="bi bi-car-front me-2 text-primary"></i>Bereikbaarheid</h5>
            <ul style="list-style:none;padding:0;margin:0;font-size:.875rem;color:var(--pft-gray);line-height:2">
              <li><i class="bi bi-p-circle-fill me-2" style="color:var(--pft-blue)"></i>Gratis parkeren voor de deur</li>
              <li><i class="bi bi-bus-front me-2" style="color:var(--pft-blue)"></i>Bushalte op 2 min. lopen</li>
              <li><i class="bi bi-bicycle me-2" style="color:var(--pft-blue)"></i>Fietsenstalling aanwezig</li>
              <li><i class="bi bi-accessibility me-2" style="color:var(--pft-blue)"></i>Rolstoeltoegankelijk</li>
            </ul>
          </div>
        </div>

      </div>

    </div>
  </section>

  <!-- ─── FOOTER ────────────────────────────────────────────── -->
  <footer>
    <div class="container-xl">
      <div class="row gy-4">

        <div class="col-lg-4">
          <a href="#" class="footer-brand">
            <div class="brand-icon"><i class="bi bi-activity"></i></div>
            Performance Fysio Twente
          </a>
          <p style="max-width:300px">Uw partner in bewegen en herstel. Professionele fysiotherapie in Enschede voor iedereen die wil bewegen zonder pijn.</p>
          <div class="d-flex gap-2 mt-3">
            <a href="#" class="social-link"><i class="bi bi-facebook"></i></a>
            <a href="#" class="social-link"><i class="bi bi-instagram"></i></a>
            <a href="#" class="social-link"><i class="bi bi-linkedin"></i></a>
            <a href="#" class="social-link"><i class="bi bi-whatsapp"></i></a>
          </div>
        </div>

        <div class="col-6 col-lg-2">
          <h6>Navigatie</h6>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#behandelingen">Behandelingen</a></li>
            <li><a href="#over-ons">Over ons</a></li>
            <li><a href="#team">Ons team</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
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
            <li><i class="bi bi-geo-alt me-1"></i>Gronausestraat 123, Enschede</li>
            <li><a href="tel:0534000000"><i class="bi bi-telephone me-1"></i>053 400 0000</a></li>
            <li><a href="mailto:info@performancefysiotwente.nl"><i class="bi bi-envelope me-1"></i>info@performancefysiotwente.nl</a></li>
          </ul>
          <div class="mt-3">
            <a href="#contact" class="btn-afspraak" style="text-decoration:none;display:inline-block">Afspraak maken</a>
          </div>
        </div>

      </div>

      <hr class="footer-divider" />

      <div class="footer-bottom d-flex flex-wrap justify-content-between gap-2">
        <span>© 2026 Performance Fysio Twente. Alle rechten voorbehouden.</span>
        <div class="d-flex gap-3">
          <a href="#" style="color:rgba(255,255,255,.3);text-decoration:none;font-size:.78rem">Privacybeleid</a>
          <a href="#" style="color:rgba(255,255,255,.3);text-decoration:none;font-size:.78rem">Klachtenregeling</a>
          <a href="#" style="color:rgba(255,255,255,.3);text-decoration:none;font-size:.78rem">KNGF-lid</a>
        </div>
      </div>
    </div>
  </footer>
</template>
<script>
  /* ── Navbar shadow on scroll ── */
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));

  /* ── Trigger hero immediately ── */
  document.querySelectorAll('.hero [data-reveal]').forEach(el => {
    setTimeout(() => el.classList.add('revealed'), 100);
  });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id], .hero');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id || 'home';
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' && current === 'home') link.classList.add('active');
      if (href === '#' + current) link.classList.add('active');
    });
  }, { passive: true });
</script>