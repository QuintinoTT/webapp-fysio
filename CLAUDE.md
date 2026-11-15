# Performance Fysiotherapie Twente — website

Marketing site for a physiotherapy practice in Enschede. Live at https://www.performancefysiotwente.com, hosted on Vercel.

## Stack

- Vue 3 (`<script setup>` in most components), vue-router, vue-i18n
- vite-ssg: every route is pre-rendered to static HTML at build time, then hydrated
- A hand-trimmed Bootstrap 5.3 build plus bootstrap-icons
- `@unhead/vue` for head tags, EmailJS for the contact form
- Trustindex reviews widget, loaded from cdn.trustindex.io into a dialog

## Commands

```bash
npm install
npm run dev      # Vite dev server, client-rendered only
npm run build    # vite-ssg build into dist/
npm run preview
```

There are no tests and no linter. Verify changes with `npm run build` and by looking at the pages in a browser, at phone width (320–414px) as well as desktop.

## Layout

```
vite.config.js           build config; also writes dist/sitemap.xml and dist/llms.txt
public/                  robots.txt, og-image.jpg, favicons
src/
  main.js                ViteSSG entry
  router.js              the list of pages (routes) + scrollBehavior
  content.js             loads locales/ and data/: i18n setup, treatments, blog posts
  seo.js                 head tags and JSON-LD per route
  animations.js          fly-in animation composable
  assets/                bootstrap.scss, stylesheet.css, images
  data/                  everything that is the same in every language
  locales/{nl,en}/       all text, one JSON file per page
  Widgets/               FloatingDock (socials, reviews popup, language switcher)
  pages/<Name>Components/  one folder per page
```

A URL, its text and its image share one name:

| URL | Text | Image |
|---|---|---|
| `/contact` (route name `contact`) | `locales/<lang>/contact.json` | |
| `/behandelingen/<slug>` | `locales/<lang>/behandelingen/<slug>.json` | `assets/img/behandelingen/<slug>.webp` |
| `/blog/<slug>` | `locales/nl/blog/<slug>.json` | `assets/img/blog/<slug>.<ext>` |

Page components live in `src/pages/<Name>Components/` (`HomeComponents`, `BlogComponents`, `VergoedingComponents`, …). Shared ones (NavBar, Footer, NotFound) are in `GeneralComponents`. Put new components in the folder of the page they belong to. Import with the `@/` alias.

## Adding content

`npm run build` stops with a message naming the file when a step below is forgotten.

### A page
1. Create the component in `src/pages/<Name>Components/`.
2. Create `locales/{nl,en}/<name>.json` with `meta.title`, `meta.description` and `meta.nav` (the short label used in links).
3. Add one line to `router.js`: `{ path: '/<url>', name: '<name>', component: ..., meta: { footer: true } }`. `name` must equal the locale file name. `footer: true` puts the link in the footer; the navbar is edited by hand in `NavBar.vue`.

Head tags, the sitemap and llms.txt follow from that line. To change a URL, change only `path` in `router.js`, and add a redirect to `vercel.json` if the old URL was live.

### A treatment
1. Copy an existing file to `locales/{nl,en}/behandelingen/<slug>.json`. `card` is the tile on the overview pages; the rest is the detail page.
2. Add `{ "slug": "<slug>", "icon": "bi-..." }` to `data/behandelingen.json` at the position where it should appear.
3. Optionally add `assets/img/behandelingen/<slug>.webp`; without one a placeholder is shown.

### A blog post
1. Copy an existing file to `locales/nl/blog/<slug>.json`.
2. Add `{ "slug", "datePublished", "treatmentSlug" }` at the top of `data/blog.json`. The order in this file is the order on the site, newest first. `treatmentSlug` is a slug from `data/behandelingen.json` or `null`.
3. Add `assets/img/blog/<slug>.<ext>`.

Body text supports only `**bold**` and `[text](/internal-path)` (see `RichText.vue`). Links must point to an existing page.

## Things that are easy to get wrong

### Data and text
- `src/data/` holds what is not translated: `site.json` (name, address, phone, e-mail, socials, opening hours, networks), `tarieven.json` (rates), `zorgverzekeraars.json` (insurer table), `behandelingen.json` and `blog.json` (which treatments and posts exist, in display order) and `llms.md` (the intro of the generated llms.txt).
- Never write the phone number, e-mail or address in a component. Use `import site from '@/data/site.json'`: `site.phone` is the visible number (`06 27500183`), `site.phoneIntl` goes in `tel:` links.
- Row labels in `tarieven.json` and notes in `zorgverzekeraars.json` carry their own `{ nl, en }` text.

### Links
- Link by route name, never by path: `:to="{ name: 'contact' }"`, `{ name: 'behandeling', params: { slug } }`, `{ name: 'blogpost', params: { slug } }`, `{ name: 'vergoedingen', hash: '#tarieven' }`. A name that does not exist fails the build.

### Server rendering
Components run in Node during the build. Never touch `window`, `document` or `localStorage` outside `onMounted` or a `typeof` guard. The saved language is applied in `App.vue` after mount for this reason.

### Translations
- Dutch (`nl`) is the default and fallback; English (`en`) is the second language. The two folders must have identical key structure. Blog posts (`nl/blog/`) are Dutch only.
- A file `locales/nl/foo.json` becomes the namespace `foo.*`. `common.json` holds the text shared by all pages (footer, widgets, 404).
- Treatments and blog posts are not vue-i18n messages. Read them through `content.js` (`getTreatments(locale)`, `getTreatment(slug, locale)`, `posts`, `getPost(slug)`) as plain objects: `treatment.hero.title`, `post.title`. The special characters below need no escaping in those files.
- In vue-i18n messages the characters `@ { } |` are special. Write `{'@'}` for a literal `@`. Strings containing `|` (page titles) must be read with `tm()`, not `t()`; see `raw()` in `seo.js`.
- All visible text, including image `alt`, goes through i18n.

### CSS
- Only the Bootstrap utilities listed in `src/assets/bootstrap.scss` are generated. If a utility class has no effect, add its key to that map.
- PurgeCSS runs on build. A class name built by string concatenation must also appear literally somewhere in `src/`, or be added to the safelist in `vite.config.js`. Treatment icons in `data/behandelingen.json` are therefore written as the full class name (`bi-lungs`).
- Brand colours are CSS variables in `stylesheet.css`. `--main-ink` is the owner's chosen brand colour; do not change it.
- Long Dutch compound words overflow on phones. Headings hyphenate below 576px (rule in `stylesheet.css`); check new headings at 320–375px.

### Navigation and scrolling
- The header is sticky. `scrollBehavior` offsets hash links by the header height and waits for the mobile menu to finish closing first.
- The rates table (`#tarieven`) is on the `vergoedingen` page, not on the home page.

### Reviews
The reviews pill in `GoogleReviewsWidget.vue` is static. Clicking it opens a dialog and loads the Trustindex script into it on first open; the widget itself is configured in the Trustindex dashboard.

### Contact form
EmailJS is configured through `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID_BUSINESS`, `VITE_EMAILJS_TEMPLATE_ID_CUSTOMER` and `VITE_EMAILJS_PUBLIC_KEY` in `.env` (not committed). Never submit the form with valid data while testing; it sends real e-mails.

## Conventions

- Keep changes small and in the existing style; no new dependencies without asking.
- Do not add code comments; the owner removes them.
- Dutch copy addresses the reader informally (`je`/`jouw`) except on the contact and information pages (`u`).
- Commit messages are short, imperative English sentences.
