# Design Notes

## Current interface

The public site is an English-only Vite and React explorer. `src/Site.jsx` is the shell: sticky navigation, theme control, mobile menu, and client-side route changes. `src/App.jsx` is the Blueprint explorer (summary, filters, initiative cards). `src/UpdatesPage.jsx` is the About page. `src/SiteFooter.jsx` and `src/BackToTop.jsx` appear on both routes. `src/SiteControls.jsx` supplies the pillar pill, theme toggle, and environment badge. `LanguageToggle` exists in that file and is not mounted.

`index.html` sets the first-paint theme and intro state and reserves the compact
navbar layout in critical CSS, then `scripts/prerender.mjs` writes the static routes.
Styling lives in `src/index.css`.

## Site copy source of truth

English site title, home tagline, meta description, and About lead are owned only by [`data/site.json`](../data/site.json) (`title`, `tagline`, `description`, `about_lead`). `src/siteCopy.js` loads that file for the app and build scripts. Do not hand-type those strings in source or docs.

| Field | Surfaces |
| --- | --- |
| `title` | Header and footer brand, `og:site_name`, JSON-LD `WebSite.name`, nav `aria-label` |
| `tagline` | Explorer hero intro (`copy.header.intro`) and footer note (with baseline notice) |
| `description` | Home route meta / `og` / `twitter` descriptions on the tracker route |
| `about_lead` | About (`/updates/`) page intro (`copy.methodologyPage.intro`) |

The home document title is `SITE_DOCUMENT_TITLE` in `src/siteCopy.js`: `Sarawak Digital Economy Blueprint 2030: 106 initiatives, 5 pillars`. It is written into `<title>`, Open Graph, and Twitter titles. The visible brand title remains `data/site.json` `title`.

`index.html` uses `__SITE_*__` placeholders for first paint; prerender and client `documentMetadata` replace them from route metadata and `siteCopy`. `npm run check:site` fails CI when canonical wording appears outside `data/site.json`.

## About this site page

`src/UpdatesPage.jsx` renders the seven Blueprint outcomes, Table 4.2 phase targets, and the naming note from `src/blueprintData.js` and `src/localization.js`, then `copy.methodologyPage.sections`. The About header shows the page title `About this site` and the intro only. The browser tab title for `/updates/` and `/bm/updates/` is `About | Sarawak Digital Economy Blueprint 2030`. The About header does not show a `2023 Blueprint baseline · Site updated` line. `LAST_UPDATED` remains the dataset date used by the sitemap and JSON-LD. Each About section is `[title, text]`, optionally with a string `id` as the third entry (for example `data-use`). The Source section cites *Sarawak Digital Economy Blueprint 2030* (Economic Planning Unit Sarawak and Sarawak Multimedia Authority, first published in 2023). The explorer does not host that PDF under `public/` or elsewhere in the repository, and the Source section does not link an external PDF file.

The type stack is `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Inter is named in CSS and is not a self-hosted file; the browser uses it when it is installed and otherwise uses the system fallbacks.

Light mode uses a white page (`#ffffff`) and SDE cobalt `#3155c6`. Dark mode uses `#121212` with brand `#8ca5ff`. Pillar accents identify Blueprint structure only:

| Pillar id | Accent |
| --- | --- |
| `pillar-1` | `#6366f1` |
| `pillar-2` | `#b45309` |
| `pillar-3` | `#0d9488` |
| `pillar-4` | `#7c3aed` |
| `pillar-5` | `#2563eb` |

## Direction

V2 is selected in the initial HTML so the old layout cannot appear before
React starts. The navigation logo and favicon use the PCDS S-shaped path and
three rising bars in SDE cobalt blue (#3155c6), on a transparent background.
The source is archived in `assets/brand/pcds-mark-source.png`; the favicon
generator preserves its alpha mask and applies the environment colour.
Environment icon colours remain distinct. Do not replace the mark with a square.

## Social preview

Production Open Graph and Twitter card images use `public/social-preview-production.png` (1200×630 PNG). `index.html` and `scripts/prerender.mjs` point `og:image`, `og:image:secure_url`, and `twitter:image` at that file with a `?v=` cache-buster (`20261113a` for the approved blue card). Keep `og:image:type` as `image/png` and dimensions `1200`×`630`. Preview and development builds keep their own `social-preview-*.png` assets.

Retain the proven PCDS tracker shell while changing the content model from project delivery to Blueprint exploration. The site should feel like a companion within the Sarawak Development Monitor family, but it must have its own SDE 2030 identity and avoid implying government affiliation.

The interface now uses the PCDS V2 visual system as its reference: a compact
sticky navigation bar, SDE cobalt-blue accent colour, centred explorer hero, bordered
summary band, rounded cards, and a responsive menu. This is an interface port.
It does not import PCDS data, wording, or status claims.

Hero description paragraphs in `.tracker-description` share one font size (17px
desktop, 16px at 760px and below). The second paragraph keeps only its top margin;
it does not use a smaller font-size override.

The primary navbar (`concept-nav` / `concept-nav--ready`) paints in its compact ready
state on first paint with no load or brand-entrance animation. Logo, Explorer /
About links, and theme utilities are visible immediately. Hero and page content
entrances remain as documented under Motion refinement.

## Information hierarchy

1. Full Blueprint identity and independent-explorer explanation in the shared Sarawak Development Monitor header rhythm
2. Four-column summary strip for pillars, roadmap phases, actions, and initiatives
3. Pillar, roadmap-phase, and search controls
4. Expandable initiative cards
5. Hero-aligned product summary, About navigation, and independent attribution footer

## Cards

The collapsed card prioritises:

- a PCDS-style split classification pill in the top-left card slot, labelled `Pillar` plus the initiative's pillar name
- initiative title
- short, medium, or long horizon
- original timeline in a compact start-to-end range badge
- the complete original Blueprint target, with multi-part targets shown as compact bullet lists

Two initiatives share the Blueprint title `Data Centre and Services` (`sdb-p1-s4-i11` and `sdb-p5-s2-i87`). The collapsed card distinguishes them with the pillar pill, horizon, timeline, and original target. Printed Blueprint pages stay in the baseline dataset and are not shown on the cards.

The split pillar pill is display-only while the dedicated pillar control above the cards is the primary filter. Its interactive morph implementation remains available behind a local feature constant for possible future reuse. The pill is a sibling of the disclosure button, not nested inside it, and each of the five pillars has a stable accent colour that never represents delivery status.

## Discovery controls

The primary controls follow the PCDS tracker pattern. Pillars appear as a horizontally scrollable pill strip, beginning with the compact `All` state and ending with the roadmap-phase picker. Overflow is handled inside the strip with contextual previous and next controls, never by widening the page. At desktop widths the phase picker sits at the end of that strip, so it can sit out of view until the reader scrolls the strip sideways. At 760px and below, the strip remains first and the full-width search field stacks beneath it.

The search field shows the magnifying-glass icon with no visible placeholder text. The input keeps the accessible name `Search`. Matching covers initiative name, objective, description, strategic action, pillar, target, intended outcomes, lead agencies, original timeline, and horizon. The search input uses a 16px text size at mobile widths and on coarse touch pointers so focusing it does not trigger iOS Safari's automatic page zoom. The viewport remains normally scalable, preserving pinch zoom.

The roadmap-phase picker's closed default reads `Phase`; opening the native select exposes `All roadmap phases` and the three dated Blueprint phases. A specific selection replaces the generic closed label. In dark mode, the closed pill retains the dark theme while the operating system's light native popup uses `CanvasText` option colours so every row remains legible.

The default card order is short term, medium term, then long term. Within each horizon, cards are ordered by estimated target display height so long multi-part targets pair with similarly sized targets and shorter cards pair together. Equal-weight targets retain their original Blueprint order.

The roadmap-phase filter presents the Blueprint's 2025, 2027, and 2030 phase names while retaining the source dataset's short, medium, and long classifications as its stable filter keys. Initiative timeline badges remain separate because an initiative's published timeline is not always identical to its horizon classification.

The timeline badge shows its start and end years around compact rounded segments, with one segment for each elapsed year interval. Every segment uses the same neutral treatment because the graphic represents duration, not completed progress. Its accessible label retains the full original timeline wording. Horizon badges use a neutral dot so they read as taxonomy rather than delivery status.

Applying a pillar or roadmap-phase filter briefly fades the current card grid out, then reveals the filtered cards with a short lead-in, a capped stagger, and a restrained scale transition. Filtering collapses any expanded card first. Reduced-motion preferences bypass the transition.

Collapsed desktop cards equalise within each two-card row: the taller target list sets the row height, the paired card stretches to match, and both target callouts remain anchored to the bottom. Rows containing an expanded card return to natural heights. One-column mobile cards always remain content-driven.

The expanded card keeps the horizon and timeline in the persistent header, then presents lead agencies and strategic action, followed by objective, description, intended outcomes, and the full original target without repeating collapsed information. The Blueprint Target panel's left accent uses the same pillar colour as the classification pill. Printed pages remain Chapter 5 references (89–154) in the baseline dataset and are not shown on the cards. Current implementation evidence is outside this phase of the explorer. The interface must not show a progress bar or completed-milestone count.

Where a later public name differs from the 2023 Blueprint, the expanded card keeps the Blueprint name and adds a short naming note. SIOC remains Sarawak Integrated Operation Centre on the card; later 13MP text uses Sarawak Intelligent Operations Centre. PEDi cards keep the 2023 name and note the later NADI rename.

## Baseline commitments on About

The About (`/updates/`) page lists the seven headline outcomes from Section 4.5 (printed pages 77–78), including the published RM and job figures, and the Table 4.2 roadmap phase targets for 2025, 2027, and 2030 (printed page 82). Both lists are labelled as original 2023 commitments from the Sarawak Digital Economy Blueprint 2030, and they are not current progress. The same page carries the SIOC / PEDi naming note. The About header does not show a baseline freshness line. The Source section remains a bibliographic citation of the Sarawak Digital Economy Blueprint 2030 without a hosted PDF or an InvestSarawak file link. The explorer hero and footer share the tagline from `data/site.json`.

## Colour and interaction

- Retain the accessible dark and light themes.
- Use the SDE cobalt-blue accent system (`#3155c6`) while retaining the SDE favicon and all SDE-specific content.
- Give each pillar a stable accent colour.
- Match the PCDS card rhythm: two-column desktop grid, compact top-right chevron, bordered target callout, subtle hover lift, and one-column mobile cards.
- Preserve visible focus states, reduced-motion support, and keyboard-accessible expansion. Keyboard focus on an initiative card draws a 3px brand `:focus-visible` outline on the card, because the card clips the inner trigger outline. The skip link is the first tab stop on the explorer, before the primary navigation, and jumps to `#initiatives`.
- Keep filters compact and usable at 320px without clipped labels or horizontal page overflow; filter overflow belongs inside the horizontal strip.
- Use badges for Blueprint taxonomy, not delivery status or decorative gamification.
- Count summary values into place on initial load, while exposing final totals to assistive technology and bypassing animation for reduced-motion preferences.
- Reset a refreshed page to the top using the same explicit reload-scroll handling as the PCDS tracker.
- After the reader moves beyond the opening viewport, show a localized Back to top control in the lower-right corner on both routes. Desktop retains the text-plus-arrow treatment; at 760px and below it becomes a 40px arrow-only button while keeping the localized accessible label. Respect reduced-motion preferences when scrolling.

## Motion refinement

Collapsed initiative cards reserve at least 30px between the category row and
title (10px grid gap plus 20px title-row padding). Long target text must not
remove this gap. Dark-mode neutral text colours match PCDS; SDE retains blue
accents. Timeline marks use the PCDS icon colour, without implying completion.

The head script selects the first-visit or return-visit state before paint.
Critical CSS in `index.html` reserves the compact navbar so the logo and utilities
are not hidden before the main stylesheet loads. The explorer introduction still
uses the live pcds2030.com motion settings, not a shortened alternative.
The title uses the four-word cycle with SDE words: Pillars, Actions, Initiatives,
Explorer. Words start 1400ms apart; letters start 28ms apart. Copy, date, summary,
filters, cards, and footer start at 300, 380, 460, 560, 660, and 740ms.
Return visits skip the word cycle, with an 800ms title entrance and section delays
of 120, 180, 180, 260, 340, and 340ms.
The summary starts its 1.4-second count with its entrance.
Reduced motion skips decorative transitions.

Cards reveal individually as they approach the desktop viewport (64px early,
12px rise). Mobile cards reveal 16px inside the viewport with a 20px rise.
Filtering and keyboard focus reveal affected cards. Expanded details use a
short height transition; collapsed details are inert and hidden from assistive
technology. Reduced motion bypasses decorative animation.

Escape closes the mobile menu and returns focus to its button. The menu also
closes when the viewport changes to desktop width. Dark backgrounds use neutral
grey surfaces with SDE blue accents.

## Language availability

The public navigation is English-only. It does not show a language control
until the BM interface has completed review. Source-derived initiative text
remains English until reviewed translations exist.

## Custom 404 page

GitHub Pages serves `dist/404.html` for unknown paths, including nested URLs, so every local asset and in-page link on that file must be root-absolute (`/…`). `scripts/prerender.mjs` writes that file after the static routes: same shared shell (header, footer, theme boot, analytics loader), a single `Page not found` heading, one short explanation, and a Home link. The not-found main reuses the About page's narrow left-aligned header column so the heading, body line, and Home link share one alignment. It sets `<meta name="robots" content="noindex">`, is kept out of `STATIC_ROUTES` / `sitemap.xml`, and does not add synthetic analytics events. Unknown client paths resolve to the same not-found view so hydration matches when Pages serves `404.html` under a nested address. `npm run check:seo` asserts the file exists with that heading, `noindex`, the analytics include, absolute local URLs, and sitemap exclusion. `npm run preview:start` serves `dist/` with the same 404 fallback so nested missing paths can be checked locally.

## Environments

Production is published from `main` through GitHub Pages at `sde2030.com`. Cloudflare remains the registrar and DNS provider. The Pages workflow is [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml). `scripts/write-cname.mjs` can write `preview.sde2030.com` for a preview build; a dedicated Preview workflow is not in the repository yet. Preview and development prerenders set `noindex, nofollow`. Production prerenders allow indexing. The dedicated `404.html` page is always `noindex`, in every build mode.

## Analytics

IDs, the internal-traffic cookie name, Cloudflare `spa`, and production hostnames live in [`data/analytics.json`](../data/analytics.json) (fleet kit shape `version: 1`). [`scripts/lib/analytics-registry.mjs`](../scripts/lib/analytics-registry.mjs) validates that file; [`scripts/sync-analytics-loader.mjs`](../scripts/sync-analytics-loader.mjs) generates a single loader at [`public/analytics-loader.js`](../public/analytics-loader.js) before each build. The shared template [`index.html`](../index.html) references that script once with `data-sn-analytics-loader` in `<head>`.

| Field | Value |
| --- | --- |
| `version` | `1` |
| `internal_cookie` | `sde2030_ga_internal` |
| `spa` | `true` |
| Primary host | `sde2030.com` |
| `aliases` | `["www.sde2030.com"]` |
| `ga4_measurement_id` | `G-B1HCKG6RX6` |
| `cf_beacon_token` | `bba02bd0b70e4b3d9a1acd6390a9a4c6` |

Google Analytics 4 loads only when `location.hostname` is `sde2030.com` or `www.sde2030.com`. Preview hosts, GitHub Pages artifact URLs, localhost, and any other hostname never load GA.

Internal QA and cloud-agent traffic should not pollute public metrics. Visiting production with `?internal=1` (or `?internal=true`) sets a first-party cookie named `sde2030_ga_internal` with `Max-Age` of one year (`Path=/`, `SameSite=Lax`, and `Secure` on HTTPS). The same set path also accepts `1` followed by exactly one stray trailing character from `` ` ``, `.`, `)`, or `]` (for example `?internal=1%60` or `?internal=1.`). Values such as `10`, `1x`, two trailing backticks, or `2` are ignored. `?internal=0` or `?internal=false` clears that cookie (and any listed `legacy_internal_cookies` names). While the cookie value is `1`, the loader passes `traffic_type: 'internal'` in the `gtag('config', …)` call. Behaviour helpers live in [`scripts/lib/ga-analytics.mjs`](../scripts/lib/ga-analytics.mjs). `npm run check:analytics` validates the registry, generated loader, helpers, and—after `npm run build:production`—every HTML file under `dist/` via [`scripts/check-analytics-dist.mjs`](../scripts/check-analytics-dist.mjs) (exactly one `data-sn-analytics-loader`, IDs and tokens from the registry only, cookie names match the registry).

The Cloudflare Web Analytics beacon (`static.cloudflareinsights.com`, SPA mode per registry) is injected by `analytics-loader.js` after `DOMContentLoaded` (or immediately when `document.body` exists). It loads on all hosts for normal visitors, but it is **not** injected when the `sde2030_ga_internal` cookie is set, so internal and QA visits are excluded from Cloudflare analytics as well as tagged separately in GA4. `scripts/prerender.mjs` uses the HTML template, so every prerendered route inherits the loader. The site sets no Content Security Policy; if one is added, it must allow `https://www.googletagmanager.com`, `https://*.google-analytics.com`, `https://static.cloudflareinsights.com` and `https://cloudflareinsights.com`.
