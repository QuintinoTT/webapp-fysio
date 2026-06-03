
<style>
    :root {
        --background: #0a0a0a;
        --offwhite: #f5f5f0;
        --main: rgb(255, 107, 32);
        --main-light: rgb(174, 69, 6);
        --mid: #888880;
        --light-line: #e0e0d8;
    }

    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }

    body {
        font-family: 'Barlow', sans-serif;
        background: var(--offwhite);
        color: var(--background);
        overflow-x: hidden;
    }

    h1,h2,h3 { font-family: 'Bebas Neue', sans-serif; letter-spacing: .03em; }

    /* ── TOPBAR ── */
    .topbar {
        background: var(--main);
        color: white;
        font-family: 'Barlow', sans-serif;
        font-weight: 700;
        font-size: .78rem;
        letter-spacing: .08em;
        text-transform: uppercase;
        padding: .42rem 0;
    }
    .topbar a { color: white; text-decoration: none; }

    /* ── NAVBAR ── */
    #mainNav {
        background: var(--background);
        padding: 1rem 0;
        position: sticky; top: 0; z-index: 1030;
    }

    .navbar-brand {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.4rem;
        letter-spacing: .08em;
        color: white !important;
        text-decoration: none;
        display: flex; align-items: center; gap: .5rem;
    }
    .brand-slash {
        width: 10px; height: 34px;
        background: var(--main);
        transform: skewX(-12deg);
        flex-shrink: 0;
    }

    .nav-link {
        font-family: 'Barlow', sans-serif !important;
        font-weight: 700 !important;
        font-size: .82rem !important;
        color: rgba(255,255,255,.6) !important;
        letter-spacing: .1em;
        text-transform: uppercase;
        padding: .45rem .85rem !important;
        transition: color .15s;
    }
    .nav-link:hover, .nav-link.active { color: var(--main) !important; }

    .btn-nav {
        background: var(--main);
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
    .btn-nav:hover { background: var(--main-light); }

    /* ── HERO ── */
    .hero {
        background: var(--background);
        min-height: 92vh;
        position: relative;
        overflow: hidden;
        display: flex; align-items: center;
    }

    /* diagonal grid lines */
    .hero::before {
        content: '';
        position: absolute; inset: 0;
        background-image:
                repeating-linear-gradient(
                        -55deg,
                        transparent,
                        transparent 60px,
                        rgba(255,255,255,.025) 60px,
                        rgba(255,255,255,.025) 61px
                );
        pointer-events: none;
    }

    /* large background number */
    .hero-bg-num {
        position: absolute;
        right: -40px; bottom: -60px;
        font-family: 'Bebas Neue', sans-serif;
        font-size: clamp(14rem, 28vw, 28rem);
        color: rgba(255,255,255,.025);
        line-height: 1;
        pointer-events: none;
        user-select: none;
    }

    .hero-eyebrow {
        font-family: 'Barlow', sans-serif;
        font-weight: 700;
        font-size: .78rem;
        letter-spacing: .18em;
        text-transform: uppercase;
        color: var(--main);
        margin-bottom: 1rem;
        display: flex; align-items: center; gap: .8rem;
    }
    .hero-eyebrow::before {
        content: '';
        display: inline-block;
        width: 32px; height: 2px;
        background: var(--main);
    }

    .hero h1 {
        font-size: clamp(4rem, 10vw, 9rem);
        color: white;
        line-height: .9;
        letter-spacing: .02em;
    }
    .hero h1 .stroke {
        -webkit-text-stroke: 2px white;
        color: transparent;
    }
    .hero h1 .orange { color: var(--main); }

    .hero-sub {
        font-size: 1.1rem;
        font-weight: 400;
        color: rgba(255,255,255,.5);
        line-height: 1.65;
        max-width: 380px;
        margin-top: 1.5rem;
    }

    .btn-hero {
        background: var(--main);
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
    .btn-hero:hover { background: var(--main-light); color: white; transform: scale(1.03); }

    .btn-hero-outline {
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
    .btn-hero-outline:hover { border-color: white; color: white; }

    /* hero side info panel */
    .hero-panel {
        border-left: 2px solid rgba(255,255,255,.1);
        padding-left: 2rem;
    }
    .hero-panel-item { margin-bottom: 2rem; }
    .panel-label {
        font-family: 'Barlow', sans-serif;
        font-weight: 700;
        font-size: .72rem;
        letter-spacing: .14em;
        text-transform: uppercase;
        color: rgba(255,255,255,.35);
        margin-bottom: .2rem;
    }
    .panel-val {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 2.5rem;
        color: white;
        line-height: 1;
    }
    .panel-val span { color: var(--main); }

    /* ── TICKER ── */
    .ticker-wrap {
        background: var(--main);
        overflow: hidden;
        padding: .7rem 0;
        white-space: nowrap;
    }
    .ticker-inner {
        display: inline-flex;
        animation: ticker 20s linear infinite;
    }
    .ticker-item {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.2rem;
        letter-spacing: .06em;
        color: white;
        padding: 0 1.5rem;
        display: flex; align-items: center; gap: .8rem;
    }
    .ticker-item .dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,.5); }
    @keyframes ticker {
        0%   { transform: translateX(0); }
        100% { transform: translateX(-50%); }
    }

    /* ── DIENSTEN ── */
    #diensten { padding: 5rem 0; background: var(--offwhite); }

    .section-eyebrow {
        font-family: 'Barlow', sans-serif;
        font-weight: 700;
        font-size: .78rem;
        letter-spacing: .16em;
        text-transform: uppercase;
        color: var(--main);
        display: flex; align-items: center; gap: .7rem;
        margin-bottom: .6rem;
    }
    .section-eyebrow::before { content: ''; display: inline-block; width: 24px; height: 2px; background: var(--main); }
    .section-h { font-size: clamp(2.5rem, 5vw, 4rem); color: var(--background); line-height: .95; }

    .dienst-tile {
        background: var(--background);
        color: white;
        padding: 2rem 1.8rem;
        height: 100%;
        position: relative;
        overflow: hidden;
        transition: transform .2s;
        cursor: default;
    }
    .dienst-tile:hover { transform: translateY(-4px); }
    .dienst-tile::after {
        content: '';
        position: absolute;
        bottom: 0; left: 0;
        height: 3px;
        width: 0;
        background: var(--main);
        transition: width .3s;
    }
    .dienst-tile:hover::after { width: 100%; }

    .tile-num {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 3.5rem;
        color: rgba(255,255,255,.07);
        line-height: 1;
        position: absolute;
        top: .8rem; right: 1.2rem;
    }
    .tile-icon { color: var(--main); font-size: 1.5rem; margin-bottom: .8rem; }
    .tile-title { font-family: 'Bebas Neue', sans-serif; font-size: 1.4rem; letter-spacing: .04em; margin-bottom: .5rem; }
    .tile-desc { font-size: .85rem; color: rgba(255,255,255,.55); line-height: 1.6; margin: 0; }

    /* white tile variant */
    .dienst-tile.white-tile {
        background: var(--offwhite);
        border: 1.5px solid var(--light-line);
        color: var(--background);
    }
    .dienst-tile.white-tile .tile-title { color: var(--background); }
    .dienst-tile.white-tile .tile-desc { color: var(--mid); }
    .dienst-tile.white-tile .tile-num { color: rgba(0,0,0,.05); }

    /* orange tile variant */
    .dienst-tile.orange-tile { background: var(--main); }
    .dienst-tile.orange-tile .tile-icon { color: white; }
    .dienst-tile.orange-tile .tile-num { color: rgba(255,255,255,.15); }
    .dienst-tile.orange-tile .tile-desc { color: rgba(255,255,255,.7); }
    .dienst-tile.orange-tile::after { background: white; }

    /* ── OVER ── */
    #over { padding: 5rem 0; background: var(--background); }

    .over-label {
        font-family: 'Barlow', sans-serif;
        font-weight: 700;
        font-size: .75rem;
        letter-spacing: .16em;
        text-transform: uppercase;
        color: var(--main);
        margin-bottom: 1rem;
        display: flex; align-items: center; gap: .7rem;
    }
    .over-label::before { content: ''; width: 24px; height: 2px; background: var(--main); display: inline-block; }

    .over-h { font-size: clamp(2.8rem, 6vw, 5rem); color: white; line-height: .95; }
    .over-h .stroke { -webkit-text-stroke: 1.5px white; color: transparent; }
    .over-sub { font-size: .97rem; color: rgba(255,255,255,.5); line-height: 1.7; max-width: 440px; margin-top: 1.2rem; }

    .check-row {
        display: flex; align-items: flex-start; gap: .9rem;
        padding: .7rem 0;
        border-bottom: 1px solid rgba(255,255,255,.08);
        font-size: .92rem;
        color: rgba(255,255,255,.75);
    }
    .check-row:last-child { border-bottom: none; }
    .check-row .bi-check { color: var(--main); font-size: 1.2rem; flex-shrink: 0; }

    .over-visual {
        background: #1a1a1a;
        border: 1px solid rgba(255,255,255,.08);
        aspect-ratio: 4/5;
        display: flex; align-items: center; justify-content: center;
        position: relative;
        overflow: hidden;
    }
    .over-visual .big-icon { font-size: 10rem; color: rgba(255,255,255,.05); }
    .over-score-badge {
        position: absolute;
        bottom: 2rem; left: -1rem;
        background: var(--main);
        padding: 1.2rem 1.5rem;
        font-family: 'Bebas Neue', sans-serif;
    }
    .over-score-badge .num { font-size: 2.8rem; color: white; line-height: 1; }
    .over-score-badge .lbl { font-size: .75rem; color: rgba(255,255,255,.7); font-family: 'Barlow', sans-serif; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }

    /* ── TEAM ── */
    #team { padding: 5rem 0; }

    .team-tile {
        background: var(--background);
        position: relative;
        overflow: hidden;
        transition: transform .2s;
    }
    .team-tile:hover { transform: scale(1.02); }
    .team-photo-area {
        aspect-ratio: 3/4;
        background: linear-gradient(145deg, #1a1a1a, #2e2e2e);
        display: flex; align-items: flex-end; justify-content: center;
        overflow: hidden;
        position: relative;
    }
    .team-photo-area .silhouette { font-size: 8rem; color: rgba(255,255,255,.1); margin-bottom: .5rem; }
    .team-photo-overlay {
        position: absolute; inset: 0;
        background: linear-gradient(to top, rgba(0,0,0,.8) 0%, transparent 55%);
    }
    .team-info-abs {
        position: absolute;
        bottom: 0; left: 0; right: 0;
        padding: 1.2rem;
    }
    .tm-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; color: white; letter-spacing: .04em; }
    .tm-role { font-size: .75rem; font-weight: 700; color: var(--main); letter-spacing: .08em; text-transform: uppercase; margin-top: .1rem; }
    .tm-spec {
        display: inline-block;
        background: rgba(255,255,255,.1);
        border: 1px solid rgba(255,255,255,.15);
        color: rgba(255,255,255,.6);
        font-size: .7rem;
        font-weight: 700;
        letter-spacing: .05em;
        text-transform: uppercase;
        padding: .2rem .6rem;
        margin-top: .5rem;
        margin-right: .25rem;
    }

    /* ── PROCESS ── */
    #process { padding: 5rem 0; background: var(--main); }
    .proc-label { font-size: .75rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: rgba(255,255,255,.6); display: flex; align-items: center; gap: .7rem; margin-bottom: .6rem; }
    .proc-label::before { content: ''; width: 24px; height: 2px; background: rgba(255,255,255,.6); display: inline-block; }
    .proc-h { font-size: clamp(2.5rem, 5vw, 4rem); color: white; }

    .step-line {
        display: flex; gap: 1.5rem;
        padding: 1.5rem 0;
        border-bottom: 1px solid rgba(255,255,255,.2);
        align-items: flex-start;
    }
    .step-line:last-child { border-bottom: none; }
    .step-n { font-family: 'Bebas Neue', sans-serif; font-size: 3rem; color: rgba(255,255,255,.25); line-height: 1; flex-shrink: 0; width: 48px; }
    .step-title { font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; color: white; letter-spacing: .04em; }
    .step-desc { font-size: .87rem; color: rgba(255,255,255,.7); line-height: 1.6; margin-top: .25rem; }

    /* ── REVIEWS ── */
    #reviews { padding: 5rem 0; background: var(--background); }
    .rev-score-big { font-family: 'Bebas Neue', sans-serif; font-size: 7rem; color: white; line-height: 1; }
    .rev-score-big span { color: var(--main); }
    .rev-label-big { font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.4); }
    .rev-stars { color: var(--main); font-size: 1rem; letter-spacing: .1rem; }

    .review-card-dark {
        border: 1px solid rgba(255,255,255,.1);
        padding: 2rem;
        height: 100%;
        position: relative;
    }
    .review-card-dark::before {
        content: '"';
        font-family: 'Bebas Neue', sans-serif;
        font-size: 6rem;
        color: var(--main);
        opacity: .3;
        position: absolute;
        top: .5rem; left: 1.2rem;
        line-height: 1;
    }
    .rev-text { font-size: .9rem; color: rgba(255,255,255,.65); line-height: 1.7; padding-top: 2rem; font-style: italic; }
    .rev-name { font-family: 'Bebas Neue', sans-serif; font-size: 1rem; color: white; letter-spacing: .05em; margin-top: .8rem; }
    .rev-date { font-size: .73rem; color: rgba(255,255,255,.3); font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }

    /* ── CONTACT ── */
    #contact { padding: 5rem 0; background: var(--offwhite); }

    .contact-input {
        background: white;
        border: 1.5px solid var(--light-line);
        border-radius: 0;
        padding: .75rem .9rem;
        font-size: .9rem;
        font-family: 'Barlow', sans-serif;
        width: 100%;
        color: var(--background);
        transition: border-color .2s;
    }
    .contact-input:focus { outline: none; border-color: var(--main); }
    .contact-label { font-size: .72rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--mid); margin-bottom: .3rem; display: block; }

    .btn-submit-blk {
        background: var(--background);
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
    }
    .btn-submit-blk:hover { background: var(--main); }

    .info-row { display: flex; gap: .9rem; margin-bottom: 1.1rem; align-items: flex-start; }
    .info-icon { font-size: 1.1rem; color: var(--main); flex-shrink: 0; margin-top: .1rem; }
    .info-lbl { font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--mid); }
    .info-val { font-size: .9rem; font-weight: 700; color: var(--background); }
    .info-val a { color: var(--background); text-decoration: none; }
    .info-val a:hover { color: var(--main); }

    .hours-line { display: flex; justify-content: space-between; padding: .4rem 0; border-bottom: 1px solid var(--light-line); font-size: .85rem; }
    .hours-line:last-child { border-bottom: none; }
    .hl-day { font-weight: 700; color: var(--background); }
    .hl-time { color: var(--mid); }

    /* ── FOOTER ── */
    footer { background: var(--background); color: rgba(255,255,255,.4); padding: 3rem 0 1.8rem; font-size: .85rem; }
    .foot-brand { font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; color: white; letter-spacing: .06em; }
    footer h6 { font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.25); margin-bottom: .8rem; }
    footer ul { list-style: none; padding: 0; margin: 0; }
    footer ul li { margin-bottom: .45rem; }
    footer ul li a { color: rgba(255,255,255,.5); text-decoration: none; transition: color .2s; }
    footer ul li a:hover { color: var(--main); }
    footer hr { border-color: rgba(255,255,255,.08); }
    .foot-bottom { font-size: .75rem; color: rgba(255,255,255,.2); }
    .soc-btn { display: inline-grid; place-items: center; width: 34px; height: 34px; background: rgba(255,255,255,.07); color: rgba(255,255,255,.5); text-decoration: none; font-size: .95rem; transition: background .2s, color .2s; }
    .soc-btn:hover { background: var(--main); color: white; }

    /* ── REVEAL ── */
    [data-r] { opacity: 0; transform: translateY(20px); transition: opacity .5s, transform .5s; }
    [data-r].in { opacity: 1; transform: none; }
    [data-r][data-d="1"] { transition-delay:.07s }
    [data-r][data-d="2"] { transition-delay:.14s }
    [data-r][data-d="3"] { transition-delay:.21s }
    [data-r][data-d="4"] { transition-delay:.28s }
    [data-r][data-d="5"] { transition-delay:.35s }
    [data-r][data-d="6"] { transition-delay:.42s }

    @media (max-width:767px) { .hero { min-height: auto; padding: 4rem 0 2rem; } .hero h1 { font-size: 4.5rem; } }
</style>
<template>
<!-- topbar -->
<div class="topbar">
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
<nav class="navbar navbar-expand-lg" id="mainNav">
    <div class="container-xl">
        <a class="navbar-brand" href="#">
            <div class="brand-slash"></div>
            PERFORMANCE FYSIO TWENTE
        </a>
        <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu2">
            <i class="bi bi-list fs-2 text-white"></i>
        </button>
        <div class="collapse navbar-collapse" id="navMenu2">
            <ul class="navbar-nav mx-auto gap-1">
                <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="#diensten">Diensten</a></li>
                <li class="nav-item"><a class="nav-link" href="#over">Over ons</a></li>
                <li class="nav-item"><a class="nav-link" href="#team">Team</a></li>
                <li class="nav-item"><a class="nav-link" href="#reviews">Reviews</a></li>
                <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
            </ul>
            <a href="#contact" class="btn-nav ms-lg-3">Afspraak maken</a>
        </div>
    </div>
</nav>

<!-- ── HERO ── -->
<section class="hero">
    <div class="hero-bg-num">93</div>
    <div class="container-xl position-relative">
        <div class="row align-items-center gy-5">
            <div class="col-lg-8" data-r>
                <div class="hero-eyebrow">Fysiotherapie Enschede</div>
                <h1>
                    BEWEEG<br>
                    <span class="stroke">ZONDER</span><br>
                    <span class="orange">PIJN.</span>
                </h1>
                <p class="hero-sub">Prestatiegerichte fysiotherapie voor sporters en actieve mensen in Twente. Directe toegang. Geen verwijzing. Resultaat.</p>
                <div class="d-flex gap-3 flex-wrap">
                    <a href="#contact" class="btn-hero">Maak afspraak</a>
                    <a href="#diensten" class="btn-hero-outline">Onze diensten</a>
                </div>
            </div>
            <div class="col-lg-4 d-none d-lg-block" data-r data-d="2">
                <div class="hero-panel">
                    <div class="hero-panel-item">
                        <div class="panel-label">Jaar ervaring</div>
                        <div class="panel-val">12<span>+</span></div>
                    </div>
                    <div class="hero-panel-item">
                        <div class="panel-label">Tevreden patiënten</div>
                        <div class="panel-val">3.2<span>K</span></div>
                    </div>
                    <div class="hero-panel-item">
                        <div class="panel-label">Gemiddeld cijfer</div>
                        <div class="panel-val">9<span>.</span>3</div>
                    </div>
                    <div class="hero-panel-item" style="margin-bottom:0">
                        <div class="panel-label">Behandelingen</div>
                        <div class="panel-val">8<span>+</span></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ticker -->
<div class="ticker-wrap">
    <div class="ticker-inner">
        <!-- duplicate for seamless loop -->
        <span class="ticker-item"><span class="dot"></span>SPORTFYSIOTHERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>MANUELE THERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>DRY NEEDLING</span>
        <span class="ticker-item"><span class="dot"></span>REVALIDATIE</span>
        <span class="ticker-item"><span class="dot"></span>GERIATRIEFYSIOTHERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>SHOCKWAVE THERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>GEEN VERWIJZING NODIG</span>
        <span class="ticker-item"><span class="dot"></span>ALLE VERZEKERAARS</span>
        <span class="ticker-item"><span class="dot"></span>SPORTFYSIOTHERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>MANUELE THERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>DRY NEEDLING</span>
        <span class="ticker-item"><span class="dot"></span>REVALIDATIE</span>
        <span class="ticker-item"><span class="dot"></span>GERIATRIEFYSIOTHERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>SHOCKWAVE THERAPIE</span>
        <span class="ticker-item"><span class="dot"></span>GEEN VERWIJZING NODIG</span>
        <span class="ticker-item"><span class="dot"></span>ALLE VERZEKERAARS</span>
    </div>
</div>

<!-- ── DIENSTEN ── -->
<section id="diensten">
    <div class="container-xl">
        <div class="row mb-5" data-r>
            <div class="col-lg-8">
                <div class="section-eyebrow">Behandelingen</div>
                <h2 class="section-h">WAT WE<br>VOOR U DOEN</h2>
            </div>
            <div class="col-lg-4 d-flex align-items-end">
                <p style="color:var(--mid);font-size:.92rem;line-height:1.7">Gespecialiseerde behandelingen voor iedere klacht — van sporter tot senior.</p>
            </div>
        </div>
        <div class="row g-3">
            <div class="col-md-6 col-lg-4" data-r data-d="1">
                <div class="dienst-tile">
                    <div class="tile-num">01</div>
                    <div class="tile-icon"><i class="bi bi-person-arms-up"></i></div>
                    <div class="tile-title">Sportfysiotherapie</div>
                    <p class="tile-desc">Blessurebehandeling en prestatieverbetering voor recreatieve en professionele sporters.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-4" data-r data-d="2">
                <div class="dienst-tile orange-tile">
                    <div class="tile-num">02</div>
                    <div class="tile-icon"><i class="bi bi-hand-index-thumb"></i></div>
                    <div class="tile-title">Manuele Therapie</div>
                    <p class="tile-desc">Hands-on behandeling van gewrichten en wervelkolom. Snel resultaat bij nek- en rugklachten.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-4" data-r data-d="3">
                <div class="dienst-tile">
                    <div class="tile-num">03</div>
                    <div class="tile-icon"><i class="bi bi-lightning-charge"></i></div>
                    <div class="tile-title">Dry Needling</div>
                    <p class="tile-desc">Gericht triggerpoint-behandeling bij chronische spierspanning en pijn.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-4" data-r data-d="4">
                <div class="dienst-tile white-tile">
                    <div class="tile-num">04</div>
                    <div class="tile-icon"><i class="bi bi-heart-pulse" style="color:var(--main)"></i></div>
                    <div class="tile-title">Revalidatie</div>
                    <p class="tile-desc">Begeleiding na operaties en blessures. Stap voor stap terug naar vol functioneren.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-4" data-r data-d="5">
                <div class="dienst-tile white-tile">
                    <div class="tile-num">05</div>
                    <div class="tile-icon"><i class="bi bi-person-wheelchair" style="color:var(--main)"></i></div>
                    <div class="tile-title">Geriatriefysiotherapie</div>
                    <p class="tile-desc">Specialistische zorg voor ouderen: valpreventie, mobiliteit en zelfstandigheid.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-4" data-r data-d="6">
                <div class="dienst-tile">
                    <div class="tile-num">06</div>
                    <div class="tile-icon"><i class="bi bi-graph-up-arrow"></i></div>
                    <div class="tile-title">Shockwave Therapie</div>
                    <p class="tile-desc">Geavanceerde behandeling voor hielspoor, peesblessures en tennisarm.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── OVER ── -->
<section id="over">
    <div class="container-xl">
        <div class="row align-items-center gy-5">
            <div class="col-lg-5" data-r>
                <div class="over-visual">
                    <i class="bi bi-person-arms-up big-icon"></i>
                    <div class="over-score-badge">
                        <div class="num">9.3</div>
                        <div class="lbl">Gemiddeld<br>patiëntcijfer</div>
                    </div>
                </div>
            </div>
            <div class="col-lg-7 ps-lg-5" data-r data-d="1">
                <div class="over-label">Over ons</div>
                <h2 class="over-h">MEER DAN<br>FYSIOTHERAPIE.<br><span class="stroke">RESULTAAT.</span></h2>
                <p class="over-sub">Performance Fysio Twente staat voor fysiotherapie die werkt. We kijken verder dan de klacht en richten ons op duurzaam herstel en optimale prestaties — voor iedereen.</p>
                <div class="mt-4">
                    <div class="check-row"><i class="bi bi-check"></i> Directe toegankelijkheid — geen verwijzing nodig</div>
                    <div class="check-row"><i class="bi bi-check"></i> Gecontracteerd met alle grote zorgverzekeraars</div>
                    <div class="check-row"><i class="bi bi-check"></i> Online afspraken plannen, ook 's avonds en weekend</div>
                    <div class="check-row"><i class="bi bi-check"></i> KNGF-geregistreerde therapeuten</div>
                    <div class="check-row"><i class="bi bi-check"></i> Gratis parkeren, rolstoeltoegankelijk</div>
                </div>
                <a href="#contact" class="btn-hero d-inline-block mt-3" style="text-decoration:none">Maak een afspraak</a>
            </div>
        </div>
    </div>
</section>

<!-- ── TEAM ── -->
<section id="team" style="padding:5rem 0;">
    <div class="container-xl">
        <div class="row mb-4" data-r>
            <div class="col-lg-6">
                <div class="section-eyebrow">Het team</div>
                <h2 class="section-h">ONS TEAM</h2>
            </div>
        </div>
        <div class="row g-3">
            <div class="col-6 col-lg-3" data-r data-d="1">
                <div class="team-tile">
                    <div class="team-photo-area">
                        <span class="silhouette"><i class="bi bi-person-fill"></i></span>
                        <div class="team-photo-overlay"></div>
                    </div>
                    <div class="team-info-abs">
                        <div class="tm-name">Lars van den Berg</div>
                        <div class="tm-role">Eigenaar & Fysiotherapeut</div>
                        <span class="tm-spec">Sport</span><span class="tm-spec">Manueel</span>
                    </div>
                </div>
            </div>
            <div class="col-6 col-lg-3" data-r data-d="2">
                <div class="team-tile">
                    <div class="team-photo-area" style="background:linear-gradient(145deg,#1c1c1c,#282828)">
                        <span class="silhouette"><i class="bi bi-person-fill"></i></span>
                        <div class="team-photo-overlay"></div>
                    </div>
                    <div class="team-info-abs">
                        <div class="tm-name">Sophie Kleinjan</div>
                        <div class="tm-role">Fysiotherapeut</div>
                        <span class="tm-spec">Revalidatie</span>
                    </div>
                </div>
            </div>
            <div class="col-6 col-lg-3" data-r data-d="3">
                <div class="team-tile">
                    <div class="team-photo-area" style="background:linear-gradient(145deg,#181818,#242424)">
                        <span class="silhouette"><i class="bi bi-person-fill"></i></span>
                        <div class="team-photo-overlay"></div>
                    </div>
                    <div class="team-info-abs">
                        <div class="tm-name">Tom Hesselink</div>
                        <div class="tm-role">Fysiotherapeut</div>
                        <span class="tm-spec">Geriatrie</span>
                    </div>
                </div>
            </div>
            <div class="col-6 col-lg-3" data-r data-d="4">
                <div class="team-tile">
                    <div class="team-photo-area" style="background:linear-gradient(145deg,#1f1f1f,#2a2a2a)">
                        <span class="silhouette"><i class="bi bi-person-fill"></i></span>
                        <div class="team-photo-overlay"></div>
                    </div>
                    <div class="team-info-abs">
                        <div class="tm-name">Fleur Bosman</div>
                        <div class="tm-role">Fysiotherapeut</div>
                        <span class="tm-spec">Shockwave</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── PROCESS ── -->
<section id="process">
    <div class="container-xl">
        <div class="row gy-5 align-items-start">
            <div class="col-lg-4" data-r>
                <div class="proc-label">Werkwijze</div>
                <h2 class="proc-h">HOE WE WERKEN</h2>
                <p style="color:rgba(255,255,255,.6);font-size:.92rem;line-height:1.7;margin-top:1rem">Iedere behandeling volgt een bewezen aanpak — van analyse tot herstel.</p>
            </div>
            <div class="col-lg-7 offset-lg-1" data-r data-d="1">
                <div class="step-line">
                    <div class="step-n">01</div>
                    <div><div class="step-title">Intake & analyse</div><p class="step-desc">We luisteren naar uw klacht en voeren een grondige lichamelijke analyse uit.</p></div>
                </div>
                <div class="step-line">
                    <div class="step-n">02</div>
                    <div><div class="step-title">Behandelplan</div><p class="step-desc">Samen stellen we doelen op en bepalen de meest effectieve behandelmethode.</p></div>
                </div>
                <div class="step-line">
                    <div class="step-n">03</div>
                    <div><div class="step-title">Behandeling</div><p class="step-desc">Gerichte behandelingen gecombineerd met oefentherapie en educatie.</p></div>
                </div>
                <div class="step-line">
                    <div class="step-n">04</div>
                    <div><div class="step-title">Nazorg & preventie</div><p class="step-desc">We zorgen dat u zelfstandig verder kunt met oefenprogramma en advies.</p></div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── REVIEWS ── -->
<section id="reviews">
    <div class="container-xl">
        <div class="row mb-5 align-items-end" data-r>
            <div class="col-lg-4">
                <div class="section-eyebrow" style="color:rgba(255,255,255,.35)">Beoordelingen</div>
                <div class="rev-score-big">9<span>.3</span></div>
                <div class="rev-label-big">Gemiddeld patiëntcijfer · 214 beoordelingen</div>
                <div class="rev-stars mt-2">★★★★★</div>
            </div>
            <div class="col-lg-8">
                <div class="row g-3">
                    <div class="col-md-6" data-r data-d="1">
                        <div class="review-card-dark">
                            <p class="rev-text">"Na mijn knieblessure begeleidde Lars mij perfect. Professioneel, betrokken en met resultaat."</p>
                            <div class="rev-name">Martijn de Vries</div>
                            <div class="rev-date">April 2026</div>
                        </div>
                    </div>
                    <div class="col-md-6" data-r data-d="2">
                        <div class="review-card-dark">
                            <p class="rev-text">"Jarenlange rugpijn eindelijk opgelost. Ze luistert goed en de behandelingen zijn effectief."</p>
                            <div class="rev-name">Annelies Wolbers</div>
                            <div class="rev-date">Maart 2026</div>
                        </div>
                    </div>
                    <div class="col-md-6" data-r data-d="3">
                        <div class="review-card-dark">
                            <p class="rev-text">"Vriendelijk team, fijne locatie. Dry needling gaf snel verlichting van mijn schouderklacht."</p>
                            <div class="rev-name">Henk Schuurman</div>
                            <div class="rev-date">Februari 2026</div>
                        </div>
                    </div>
                    <div class="col-md-6" data-r data-d="4">
                        <div class="review-card-dark">
                            <p class="rev-text">"Snel afspraak, deskundig en persoonlijk. Binnen 6 weken was ik terug op het sportveld."</p>
                            <div class="rev-name">Kim Janssen</div>
                            <div class="rev-date">Januari 2026</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── CONTACT ── -->
<section id="contact">
    <div class="container-xl">
        <div class="row mb-5" data-r>
            <div class="col-lg-6">
                <div class="section-eyebrow">Contact</div>
                <h2 class="section-h">PLAN UW<br>AFSPRAAK</h2>
            </div>
        </div>
        <div class="row g-4">
            <div class="col-lg-4" data-r>
                <div class="info-row"><i class="bi bi-geo-alt-fill info-icon"></i><div><div class="info-lbl">Adres</div><div class="info-val">Gronausestraat 123<br>7533 EG Enschede</div></div></div>
                <div class="info-row"><i class="bi bi-telephone-fill info-icon"></i><div><div class="info-lbl">Telefoon</div><div class="info-val"><a href="tel:0534000000">053 400 0000</a></div></div></div>
                <div class="info-row"><i class="bi bi-envelope-fill info-icon"></i><div><div class="info-lbl">Email</div><div class="info-val"><a href="mailto:info@performancefysiotwente.nl">info@performancefysiotwente.nl</a></div></div></div>
                <hr style="border-color:var(--light-line)"/>
                <p style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--mid);margin-bottom:.8rem">Openingstijden</p>
                <div class="hours-line"><span class="hl-day">Maandag</span><span class="hl-time">08:00–20:00</span></div>
                <div class="hours-line"><span class="hl-day">Dinsdag</span><span class="hl-time">08:00–20:00</span></div>
                <div class="hours-line"><span class="hl-day">Woensdag</span><span class="hl-time">08:00–18:00</span></div>
                <div class="hours-line"><span class="hl-day">Donderdag</span><span class="hl-time">08:00–20:00</span></div>
                <div class="hours-line"><span class="hl-day">Vrijdag</span><span class="hl-time">08:00–17:00</span></div>
                <div class="hours-line"><span class="hl-day">Zaterdag</span><span class="hl-time">09:00–13:00</span></div>
                <div class="hours-line"><span class="hl-day">Zondag</span><span class="hl-time">Gesloten</span></div>
            </div>
            <div class="col-lg-8" data-r data-d="1">
                <div class="row g-3">
                    <div class="col-md-6"><label class="contact-label">Voornaam</label><input type="text" class="contact-input" placeholder="Voornaam"/></div>
                    <div class="col-md-6"><label class="contact-label">Achternaam</label><input type="text" class="contact-input" placeholder="Achternaam"/></div>
                    <div class="col-md-6"><label class="contact-label">Telefoon</label><input type="text" class="contact-input" placeholder="06 12345678"/></div>
                    <div class="col-md-6"><label class="contact-label">E-mail</label><input type="email" class="contact-input" placeholder="jan@mail.nl"/></div>
                    <div class="col-12">
                        <label class="contact-label">Behandeling</label>
                        <select class="contact-input">
                            <option>Kies een behandeling…</option>
                            <option>Sportfysiotherapie</option>
                            <option>Manuele therapie</option>
                            <option>Dry Needling</option>
                            <option>Revalidatie</option>
                            <option>Geriatriefysiotherapie</option>
                            <option>Shockwave therapie</option>
                        </select>
                    </div>
                    <div class="col-12"><label class="contact-label">Klacht</label><textarea class="contact-input" rows="4" placeholder="Beschrijf uw klacht…"></textarea></div>
                    <div class="col-12">
                        <div class="form-check mb-2"><input class="form-check-input" type="checkbox" id="p3"/><label class="form-check-label" for="p3" style="font-size:.8rem;color:var(--mid)">Akkoord met <a href="#" style="color:var(--main)">privacyverklaring</a></label></div>
                        <button class="btn-submit-blk">Afspraak aanvragen →</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── FOOTER ── -->
<footer>
    <div class="container-xl">
        <div class="row gy-4 mb-4">
            <div class="col-lg-4">
                <div class="foot-brand">PERFORMANCE FYSIO TWENTE</div>
                <p style="max-width:280px;line-height:1.7;margin-top:.6rem">Prestatiegerichte fysiotherapie voor sporters en actieve mensen in Enschede en de regio Twente.</p>
                <div class="d-flex gap-2 mt-3">
                    <a href="#" class="soc-btn"><i class="bi bi-facebook"></i></a>
                    <a href="#" class="soc-btn"><i class="bi bi-instagram"></i></a>
                    <a href="#" class="soc-btn"><i class="bi bi-linkedin"></i></a>
                    <a href="#" class="soc-btn"><i class="bi bi-whatsapp"></i></a>
                </div>
            </div>
            <div class="col-6 col-lg-2"><h6>Menu</h6><ul>
                <li><a href="#">Home</a></li><li><a href="#diensten">Diensten</a></li><li><a href="#over">Over ons</a></li>
                <li><a href="#team">Team</a></li><li><a href="#reviews">Reviews</a></li><li><a href="#contact">Contact</a></li>
            </ul></div>
            <div class="col-6 col-lg-3"><h6>Behandelingen</h6><ul>
                <li><a href="#">Sportfysiotherapie</a></li><li><a href="#">Manuele therapie</a></li><li><a href="#">Dry Needling</a></li>
                <li><a href="#">Revalidatie</a></li><li><a href="#">Geriatriefysiotherapie</a></li><li><a href="#">Shockwave therapie</a></li>
            </ul></div>
            <div class="col-lg-3"><h6>Contact</h6><ul>
                <li>Gronausestraat 123, Enschede</li>
                <li><a href="tel:0534000000">053 400 0000</a></li>
                <li><a href="mailto:info@performancefysiotwente.nl">info@performancefysiotwente.nl</a></li>
            </ul></div>
        </div>
        <hr/>
        <div class="d-flex flex-wrap justify-content-between gap-2 foot-bottom">
            <span>© 2026 Performance Fysio Twente. Alle rechten voorbehouden.</span>
            <div class="d-flex gap-3">
                <a href="#" style="color:rgba(255,255,255,.2);text-decoration:none;font-size:.75rem">Privacybeleid</a>
                <a href="#" style="color:rgba(255,255,255,.2);text-decoration:none;font-size:.75rem">Klachtenregeling</a>
            </div>
        </div>
    </div>
</footer>
</template>
<script>
    const els = document.querySelectorAll('[data-r]');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target);} });
    }, {threshold:0.08});
    els.forEach(el => obs.observe(el));
    document.querySelectorAll('.hero [data-r]').forEach(el => setTimeout(()=>el.classList.add('in'),80));
</script>