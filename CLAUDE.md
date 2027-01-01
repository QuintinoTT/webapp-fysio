# Performance Fysiotherapie Twente — website

Marketing site for a physiotherapy practice in Enschede. Live at https://www.performancefysiotwente.com, hosted on Cloudflare.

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

## Hosting

Cloudflare builds the site with `npm run build` and serves the static files in `dist/`; nothing runs server-side.

- `/nl/contact` is served from `dist/nl/contact.html`; Cloudflare handles the clean URLs itself.
- Unknown URLs get the nearest `404.html`: `dist/nl/404.html`, `dist/en/404.html` or `dist/404.html` (Dutch).
- Redirects go in `public/_redirects`, one per line: `/nl/old-path /nl/new-path 301`, and the same for `/en`. Rules with a `*` go last. The file is copied into `dist/` on build. The rules without a language prefix send the URLs from before the prefix to `/nl`; keep them, and do not add one for a new page.
- The `VITE_EMAILJS_*` variables are read at build time, so they must be set as build environment variables in the Cloudflare project as well as in your local `.env`.
- The build needs Node `^20.19.0 || >=22.12.0` (`engines` in `package.json`).

There are no tests and no linter. Verify changes with `npm run build` and by looking at the pages in a browser, at phone width (320–414px) as well as desktop.

## Layout

```
vite.config.js           build config; also writes dist/sitemap.xml and dist/llms.txt from the routes, treatments, klachten and posts
public/                  copied into dist/ as is: robots.txt, og-image.jpg, favicons
src/
  main.js                ViteSSG entry
  router.js              the list of pages (routes) + scrollBehavior
  content.js             loads locales/ and data/: i18n setup, treatments, klachten, blog posts
  seo.js                 head tags and JSON-LD per route
  animations.js          fly-in animation composable
  assets/                bootstrap.scss, stylesheet.css, images
  data/                  everything that is the same in every language
  locales/{nl,en}/       all text, one JSON file per page
  Widgets/               FloatingDock (socials, reviews popup, language switcher)
  pages/<Name>Components/  one folder per page
```

Every URL starts with its language: `/nl/contact` and `/en/contact`, with `/nl` and `/en` as home pages. The URL decides the language; nothing is stored in the browser. The path after the prefix is the same in both languages. `locales` in `site.json` lists the languages, the default first.

Without that prefix, a URL, its text and its image share one name:

| URL | Text | Image |
|---|---|---|
| `/contact` (route name `contact`) | `locales/<lang>/contact.json` | |
| `/behandelingen/<slug>` | `locales/<lang>/behandelingen/<slug>.json` | `assets/img/behandelingen/<slug>.webp` |
| `/klachten/<slug>` | `locales/<lang>/klachten/<slug>.json` | `assets/img/klachten/<slug>.webp` |
| `/netwerken/<id>` | `networks.<id>` in `locales/<lang>/netwerken.json` | `assets/img/netwerken/<id>.<ext>` |
| `/blog/<slug>` | `locales/nl/blog/<slug>.json` | `assets/img/blog/<slug>.<ext>` |

Page components live in `src/pages/<Name>Components/` (`HomeComponents`, `BehandelingComponents`, `KlachtenComponents`, `BlogComponents`, `VergoedingComponents`, …). Shared ones (NavBar, Footer, NotFound) are in `GeneralComponents`. Put new components in the folder of the page they belong to. Import with the `@/` alias.

## Adding content

`npm run build` stops with a message naming the file when a step below is forgotten.

### A page
1. Create the component in `src/pages/<Name>Components/`.
2. Create `locales/{nl,en}/<name>.json` with `meta.title`, `meta.description` and `meta.nav` (the short label used in links).
3. Add one line to `router.js`: `{ path: `${LOCALE}/<url>`, name: '<name>', component: ..., meta: { footer: true } }`. `name` must equal the locale file name. `footer: true` puts the link in the footer; the navbar is edited by hand in `NavBar.vue`.

Head tags, the sitemap and llms.txt follow from that line. To change a URL, change only `path` in `router.js`, and add a redirect per language to `public/_redirects` if the old URL was live.

### A treatment
1. Copy an existing file to `locales/{nl,en}/behandelingen/<slug>.json`. `card` is the tile on the overview pages; the rest is the detail page.
2. Add `{ "slug": "<slug>", "icon": "bi-..." }` to `data/behandelingen.json` at the position where it should appear.
3. Optionally add `assets/img/behandelingen/<slug>.webp`; without one a placeholder is shown.

### A klacht (body region)
1. Copy `locales/{nl,en}/klachten/schouder.json` to `locales/{nl,en}/klachten/<slug>.json`.
2. Add `{ "slug", "icon", "treatments", "posts" }` to `data/klachten.json`. `treatments` are slugs from `data/behandelingen.json` (shown as cards on the klacht page, and the treatment pages link back); `posts` are slugs from `data/blog.json`.
3. Optionally add `assets/img/klachten/<slug>.webp`.

A klacht page has a hero, an intro, `recognize` ("Hoe herken je …": text, items, note) and `causes` ("Hoe ontstaan …": text and cards of `title` + `text`), followed by the treatment cards, related posts and CTA.

### A network
1. Add `{ "id", "name", "url" }` to `networks` in `data/site.json` at the position where it should appear. `id` is also the last part of the URL (`/netwerken/<id>`), `name` is the label in the navbar and footer, `url` is the network's own website.
2. Add the text under `networks.<id>` in `locales/{nl,en}/netwerken.json`, by copying an existing network: `meta` (`title`, `description`, `nav`), `title`, `paragraphs`, `link` (the text of the button to their website) and `sections` (each a `title` and `paragraphs`). The first paragraph is also the text on the overview page. These are vue-i18n messages, so the special characters below do need escaping.
3. Optionally add a logo or photo as `assets/img/netwerken/<id>.<ext>` (webp, jpg, jpeg, png or svg); without one a placeholder is shown.

The overview page, detail page, navbar and footer follow from `data/site.json`. The build checks only `meta.title`, `meta.description` and the internal links, so look at both languages in a browser for other missing text.

The sitemap and llms.txt are generated on every build; new pages, treatments, klachten, networks and posts appear in them automatically.

### A blog post
1. Copy an existing file to `locales/nl/blog/<slug>.json`.
2. Add `{ "slug", "datePublished", "treatmentSlug" }` at the top of `data/blog.json`. The order in this file is the order on the site, newest first. `treatmentSlug` is a slug from `data/behandelingen.json` or `null`.
3. Add `assets/img/blog/<slug>.<ext>`.

Body text, and the paragraphs and `approach.text` of treatments and the paragraphs and cause texts of klachten, support only `**bold**`, `[text](/internal-path)` and `[text](https://external-url)` (see `RichText.vue`); so do the network paragraphs in `netwerken.json`. Write internal links without the language prefix (`/contact`, not `/nl/contact`); `RichText.vue` adds it. They must point to an existing page.

## Things that are easy to get wrong

### Data and text
- `src/data/` holds what is not translated: `site.json` (name, address, phone, e-mail, socials, opening hours, networks (each with an `id`; its text is in `netwerken.json` and its optional logo or photo is `assets/img/netwerken/<id>.<ext>`), `partnerLinks` (the link buttons below the networks on the networks page), BIG number, `mapEmbed` (optional: the `src` of Google Maps' "Embed a map" code for the practice listing, used by the map on the home page), `zorgkaart` (the `id` and `url` of the practice on ZorgkaartNederland, used by the reviews pill in the floating dock), the links of the credential cards on the about page), `tarieven.json` (rates), `zorgverzekeraars.json` (insurer table), `behandelingen.json`, `klachten.json` and `blog.json` (which treatments, klachten and posts exist, in display order) and `llms.md` (the intro of the generated llms.txt).
- Never write the phone number, e-mail or address in a component. Use `import site from '@/data/site.json'`: `site.phone` is the visible number (`06 27500183`), `site.phoneIntl` goes in `tel:` links.
- Row labels in `tarieven.json` and notes in `zorgverzekeraars.json` carry their own `{ nl, en }` text.

### Links
- Link by route name, never by path: `:to="{ name: 'home' }"`, `{ name: 'contact' }`, `{ name: 'behandeling', params: { slug } }`, `{ name: 'blogpost', params: { slug } }`, `{ name: 'vergoedingen', hash: '#tarieven' }`. A name that does not exist fails the build. The current language is kept automatically; add `params: { locale }` only to link to the other language.

### Server rendering
Components run in Node during the build. Never touch `window`, `document` or `localStorage` outside `onMounted` or a `typeof` guard.

### Translations
- Dutch (`nl`) is the default and fallback; English (`en`) is the second language. The two folders must have identical key structure. Blog posts (`nl/blog/`) are Dutch only: `/en/blog/<slug>` shows the Dutch post in the English site, has the `/nl` URL as canonical and is not in the sitemap.
- `main.js` sets the vue-i18n locale from the URL on every navigation. `seo.js` adds the canonical and the `hreflang` links.
- A file `locales/nl/foo.json` becomes the namespace `foo.*`. `common.json` holds the text shared by all pages (footer, widgets, 404).
- Treatments, klachten and blog posts are not vue-i18n messages. Read them through `content.js` (`getTreatments(locale)`, `getTreatment(slug, locale)`, `getKlachten(locale)`, `getKlacht(slug, locale)`, `posts`, `getPost(slug)`) as plain objects: `treatment.hero.title`, `klacht.causes.items`, `post.title`. The special characters below need no escaping in those files.
- In vue-i18n messages the characters `@ { } |` are special. Write `{'@'}` for a literal `@`. Strings containing `|` (page titles) must be read with `tm()`, not `t()`; see `raw()` in `seo.js`.
- All visible text, including image `alt`, goes through i18n.

### Images
- The hero photo has two files: `background-TST_2.webp` for desktop and `background-TST_2-800.webp` (800px wide) for screens up to 768px. When the photo is replaced, replace both.
- Give every `<img>` a `width` and `height` so the page does not shift while it loads.

### CSS
- Only the Bootstrap utilities listed in `src/assets/bootstrap.scss` are generated. If a utility class has no effect, add its key to that map.
- PurgeCSS runs on build. A class name built by string concatenation must also appear literally somewhere in `src/`, or be added to the safelist in `vite.config.js`. Treatment icons in `data/behandelingen.json` are therefore written as the full class name (`bi-lungs`).
- Brand colours are CSS variables in `stylesheet.css`. `--main-ink` is the owner's chosen brand colour; do not change it.
- Long Dutch compound words overflow on phones. Headings hyphenate below 576px (rule in `stylesheet.css`); check new headings at 320–375px.

### Navigation and scrolling
- The header is sticky. `scrollBehavior` offsets hash links by the header height and waits for the mobile menu to finish closing first.
- The rates table (`#tarieven`) is on the `vergoedingen` page, not on the home page.

### Reviews
`ReviewsWidget.vue` uses two Trustindex widgets, both configured in the Trustindex dashboard:
- The pill in the floating dock first shows a static Google logo and label. Once the browser is idle it loads a small rating widget into the pill and swaps the logo for it; clicks pass through it to the pill.
- Clicking the pill opens a dialog and loads the full reviews widget into it on first open.

From 992px up the same pill and dialog also show ZorgkaartNederland: its logo and score on the pill, its widget beside the Google reviews in the dialog. The Trustindex header spans both; the offsets in the 992px media query follow the size of that header and the review cards. It loads only after consent for external media.

Keep the pill at the same height as the other dock buttons: 55px, and 48px below 576px.

### Contact form
EmailJS is configured through `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID_BUSINESS`, `VITE_EMAILJS_TEMPLATE_ID_CUSTOMER` and `VITE_EMAILJS_PUBLIC_KEY` in `.env` (not committed). Never submit the form with valid data while testing; it sends real e-mails.

## Conventions

- Keep changes small and in the existing style; no new dependencies without asking.
- Do not add code comments; the owner removes them.
- Dutch copy addresses the reader informally (`je`/`jouw`) except on the contact and information pages (`u`).
- Commit messages are short, imperative English sentences.
