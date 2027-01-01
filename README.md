# Performance Fysiotherapie Twente — website

Marketing site for Performance Fysiotherapie Twente, a physiotherapy practice in Enschede.

**Live:** https://www.performancefysiotwente.com

Every page is pre-rendered to static HTML at build time and hydrated into a Vue app in the browser. Nothing runs server-side: Cloudflare builds the repo and serves the files in `dist/`.

## Stack

| Concern | Tool |
|---|---|
| UI framework | Vue 3 (`<script setup>`), vue-router |
| Static generation | vite-ssg (Vite 8), with beasties for critical CSS |
| Translations | vue-i18n — Dutch (default) and English |
| Head tags & structured data | `@unhead/vue` (via `src/seo.js`) |
| Styling | Trimmed Bootstrap 5.3 build (Sass), bootstrap-icons, PurgeCSS on build |
| Fonts | Self-hosted via `@fontsource` (Montserrat, Roboto) |
| Contact form | EmailJS (`@emailjs/browser`), input cleaned with DOMPurify |
| Reviews | Trustindex widgets, loaded lazily from `cdn.trustindex.io` |
| Hosting | Cloudflare (static assets, `_redirects`, `404.html`) |

## Requirements

- Node `^20.19.0 || >=22.12.0`
- npm

## Getting started

```bash
npm install
npm run dev
```

### Environment variables

The contact form needs four EmailJS values in `.env` (not committed):

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID_BUSINESS=
VITE_EMAILJS_TEMPLATE_ID_CUSTOMER=
VITE_EMAILJS_PUBLIC_KEY=
```

They are baked in at build time, so they must also be set as **build** environment variables in the Cloudflare project.

> Don't submit the contact form with real-looking data while testing — it sends real e-mails to the practice and to the address you enter.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server (client-rendered only, no pre-rendering) |
| `npm run build` | vite-ssg build into `dist/`, plus `sitemap.xml` and `llms.txt` |
| `npm run preview` | Serve the built `dist/` locally |

There are no tests and no linter. Check changes with `npm run build` and by looking at the pages in a browser at phone width (320–414px) and on desktop.

## Project structure

```
vite.config.js             build config; pre-render list, PurgeCSS, sitemap.xml + llms.txt
public/                    copied into dist/ as is: robots.txt, _redirects, og-image.jpg, favicons
src/
  main.js                  ViteSSG entry
  App.vue                  shell: NavBar, RouterView, FloatingDock, Footer
  router.js                all routes + scroll behaviour
  content.js               i18n setup, treatments, klachten and blog posts loaders, build-time checks
  seo.js                   head tags + JSON-LD per route
  animations.js            fly-in animation composable
  assets/                  bootstrap.scss, stylesheet.css, images
  data/                    language-independent data (site.json, rates, insurers, treatments, klachten, blog index)
  locales/{nl,en}/         all text, one JSON file per page
  Widgets/                 FloatingDock (socials, reviews, language switcher)
  pages/<Name>Components/  components, one folder per page
```

Every URL starts with its language: `/nl/contact` and `/en/contact`, with `/nl` and `/en` as home pages. The URL decides the language, and the path after the prefix is the same in both.

Without that prefix, a URL, its text and its image share one name:

| URL | Text | Image |
|---|---|---|
| `/contact` | `src/locales/<lang>/contact.json` | — |
| `/behandelingen/<slug>` | `src/locales/<lang>/behandelingen/<slug>.json` | `src/assets/img/behandelingen/<slug>.webp` |
| `/klachten/<slug>` | `src/locales/<lang>/klachten/<slug>.json` | `src/assets/img/klachten/<slug>.webp` |
| `/netwerken/<id>` | `networks.<id>` in `src/locales/<lang>/netwerken.json` | `src/assets/img/netwerken/<id>.<ext>` |
| `/blog/<slug>` | `src/locales/nl/blog/<slug>.json` (Dutch only) | `src/assets/img/blog/<slug>.<ext>` |

## Editing content

Most content changes are JSON edits — no component changes needed.

- **Practice details** (address, phone, e-mail, opening hours, socials): `src/data/site.json`. Never hard-code these in a component.
- **Rates / insurers:** `src/data/tarieven.json`, `src/data/zorgverzekeraars.json`.
- **Page text:** `src/locales/nl/<page>.json` and `src/locales/en/<page>.json` (keep the key structure identical).
- **New treatment:** add `locales/{nl,en}/behandelingen/<slug>.json` and an entry in `src/data/behandelingen.json`.
- **New klacht (body region):** add `locales/{nl,en}/klachten/<slug>.json` and an entry in `src/data/klachten.json`.
- **New network:** add an entry to `networks` in `src/data/site.json` and its text to `locales/{nl,en}/netwerken.json`.
- **New blog post:** add `locales/nl/blog/<slug>.json`, an entry at the top of `src/data/blog.json`, and an image.
- **New page:** a component, two locale files with `meta.title` / `meta.description` / `meta.nav`, and one line in `router.js`.

The build fails with a message naming the file if a step is missing (unlisted slug, missing meta, broken internal link, posts out of date order). Step-by-step instructions and the full list of gotchas are in [`CLAUDE.md`](./CLAUDE.md).

## SEO

Generated automatically from the route list and content files:

- `<title>`, description, canonical, `hreflang`, Open Graph and Twitter tags per page
- JSON-LD: practice (`Physiotherapy`), website, FAQ, breadcrumbs, blog posts
- `dist/sitemap.xml` and `dist/llms.txt` (intro text in `src/data/llms.md`)

## Deployment

Cloudflare builds the site from this repository:

- Build command: `npm run build`
- Output directory: `dist`
- Clean URLs: `/nl/contact` is served from `dist/nl/contact.html`
- Unknown URLs get the nearest `404.html`: `dist/nl/404.html`, `dist/en/404.html` or `dist/404.html` (Dutch)
- Redirects: add to `public/_redirects`, one per line — `/nl/old-path /nl/new-path 301`, and the same for `/en`. Rules with a `*` go last. If you change a live URL in `router.js`, add a redirect per language. Keep the rules without a language prefix: they send the old URLs to `/nl`.
- Build variables: the four `VITE_EMAILJS_*` values, plus a Node version that meets `engines`.

## Contributing

- Keep changes small and in the existing style; ask before adding dependencies.
- No code comments.
- Dutch copy uses informal `je`/`jouw`, except the contact and information pages (`u`).
- Commit messages: short, imperative English sentences.
