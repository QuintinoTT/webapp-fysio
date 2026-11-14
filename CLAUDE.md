# Performance Fysiotherapie Twente — website

Marketing site for a physiotherapy practice in Enschede. Live at https://www.performancefysiotwente.com, hosted on Vercel.

## Stack

- Vue 3 (`<script setup>` in most components), vue-router, vue-i18n
- vite-ssg: every route is pre-rendered to static HTML at build time, then hydrated
- A hand-trimmed Bootstrap 5.3 build plus bootstrap-icons
- `@unhead/vue` for head tags, EmailJS for the contact form
- One Vercel serverless function: `api/rating.js`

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
api/rating.js            Google rating proxy (Vercel only)
public/                  sitemap.xml, llms.txt, robots.txt, og-image.jpg
src/
  main.js                ViteSSG entry
  router.js              routes + scrollBehavior
  i18n.js                loads every locale JSON as a namespace
  seo.js, schema.js      head tags and JSON-LD per route
  index.js               blog posts + blog images
  scripts.js             fly-in animation composable
  assets/                bootstrap.scss, stylesheet.css, images
  data/                  zorgverzekeraars.json (insurer table)
  locales/{nl,en}/       one JSON file per namespace
  Widgets/               FloatingDock (socials, Google reviews, language switcher)
  pages/<Name>Components/  one folder per page
```

Page components live in `src/pages/<Name>Components/` (`HomeComponents`, `BlogComponents`, `VergoedingComponents`, …). Shared ones (NavBar, Footer, NotFound) are in `GeneralComponents`. Put new components in the folder of the page they belong to. Import with the `@/` alias.

## Things that are easy to get wrong

### Server rendering
Components run in Node during the build. Never touch `window`, `document` or `localStorage` outside `onMounted` or a `typeof` guard. The saved language is applied in `App.vue` after mount for this reason.

### Translations
- Dutch (`nl`) is the default and fallback; English (`en`) is the second language. The two folders must have identical key structure. Blog posts (`nl/posts.json`) are Dutch only.
- A file `locales/nl/foo.json` becomes the namespace `foo.*`.
- In vue-i18n messages the characters `@ { } |` are special. Write `{'@'}` for a literal `@`. Strings containing `|` (page titles) must be read with `tm()`, not `t()`; see `raw()` in `seo.js`.
- All visible text, including image `alt`, goes through i18n.

### Treatments and blog posts
- A treatment exists when `locales/<locale>/<slug>.json` has `meta.title` and the slug is listed in `treatments.json`. Its photo is `src/assets/img/<slug>.webp`; without one a placeholder is shown.
- A blog post's image is `src/assets/img/blog/<slug>.<ext>`.
- Blog body text supports only `**bold**` and `[text](/internal-path)` (see `RichText.vue`). Links must be internal.

### Adding or moving a page
Update all of: `router.js`, `locales/{nl,en}/seo.json`, `public/sitemap.xml`, `public/llms.txt`, and add at least one internal link (nav or footer). Slugs for dynamic routes are read by `vite.config.js` to pre-render them.

### CSS
- Only the Bootstrap utilities listed in `src/assets/bootstrap.scss` are generated. If a utility class has no effect, add its key to that map.
- PurgeCSS runs on build. A class name built by string concatenation must also appear literally somewhere in `src/`, or be added to the safelist in `vite.config.js`.
- Brand colours are CSS variables in `stylesheet.css`. `--main-ink` is the owner's chosen brand colour; do not change it.
- Long Dutch compound words overflow on phones. Headings hyphenate below 576px (rule in `stylesheet.css`); check new headings at 320–375px.

### Navigation and scrolling
- The header is sticky. `scrollBehavior` offsets hash links by the header height and waits for the mobile menu to finish closing first.
- The rates table (`#tarieven`) is on `/vergoeding-fysiotherapie-2027`, not on the home page.
- Phone links use `tel:+31627500183`; the visible number stays `06 27500183`.

### Google rating
`/api/rating` only exists on Vercel and needs `GOOGLE_PLACES_API_KEY` (optional `GOOGLE_PLACE_ID`). On the plain dev server the request fails and the reviews pill shows its fallback text; that is expected. The response is `no-store` on purpose.

### Contact form
EmailJS is configured through `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID_BUSINESS`, `VITE_EMAILJS_TEMPLATE_ID_CUSTOMER` and `VITE_EMAILJS_PUBLIC_KEY` in `.env` (not committed). Never submit the form with valid data while testing; it sends real e-mails.

## Conventions

- Keep changes small and in the existing style; no new dependencies without asking.
- Do not add code comments; the owner removes them.
- Dutch copy addresses the reader informally (`je`/`jouw`) except on the contact and information pages (`u`).
- Commit messages are short, imperative English sentences.
