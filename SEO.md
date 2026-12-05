# SEO Architecture

Index only unique, evidence-backed, useful pages. Taxonomy records and route capability do not create pages automatically. Each eligible page requires verified content, clear intent, canonical identity, locale quality, citations, freshness, internal links, and AUTO QA approval.

Use static generation or SSR with edge caching, semantic HTML, fast rendering, sitemaps split by content type/locale, canonical URLs, `hreflang`, appropriate structured data, and honest update dates. Avoid doorway pages, generated query permutations, copied manuals, and empty category pages.

Monitor coverage, crawl errors, valid impressions, resolution quality, citation freshness, and thin/duplicate detection. Google and Bing/IndexNow submission occurs only after publication approval; indexing is never treated as proof of quality.

## Growth architecture

Discovery spans SEO, AEO, GEO, AI Search, Google, Bing/IndexNow, and explicitly governed AI crawlers. Distribution uses contextual internal linking, FIX SHARE™ links, referral parameters, earned backlinks, localized OG share cards, QR, community participation, and technician sharing. Measure organic, direct, referral, and social traffic by safe-resolution quality—not raw visits. Retention centers on useful updates and the UNSOLVED LOOP™ return flow, with consent and easy opt-out.

## Official favicon

The approved 721×721 PNG `fix-world-favicon.png` remains unchanged; an identical source copy is preserved at `public/brand/fix-world-favicon-original.png`. Proportional Lanczos downscaling produces 16, 32, 48, 180, 192, and 512px PNGs in a source-fingerprinted directory under `public/brand/`. No symbol, color, text, or background changes are applied. `app/favicon.ico` contains 16/32/48px frames and uses Next.js file-based favicon metadata. Shared typed metadata connects sized PNG icons, the 180px Apple Touch Icon, and a minimal icon-only Web Manifest. Fingerprinted static paths provide normal asset versioning; no service worker, installation flow, or other PWA behavior is added. Existing logo, layout, translations, canonical/OG/title/description, and preview indexing policy are unchanged.

## Active global language architecture

All 15 locale pages have localized title/description/Open Graph metadata, exact `lang`, canonical URLs, and reciprocal links to all 15 locales plus `/en` as `x-default`. `/sitemap.xml` uses the same locale registry and absolute alternate URLs. Locale routes remain `noindex, nofollow` under the existing preview policy; Sitemap availability does not grant indexing or connect the production domain. Open Graph regional tags are presentation metadata and do not change the approved route identifiers.

## Universal Language Layer™ — 2026-10-08

Universal requests create no language routes or bulk pages. On-demand content defaults to noindex and is excluded from hreflang/Sitemap until full-locale promotion, human approval, full localization and local/live QA. Core 15 retains existing metadata/alternates/Sitemap and preview noindex policy; eligibility for future Core indexing is not permission to enable indexing now.

## Content routes and indexing — 2026-12-04

`/[locale]/fixes` (all 15 locales) and `/[locale]/fixes/[slug]` (English and Korean only)
serve the first approved category, Printers & Office. Both routes inherit the preview
`noindex, nofollow` policy; nothing about them is submitted for indexing.

- Canonical: `/{locale}/fixes` and `/{locale}/fixes/{slug}`.
- Article alternates: `en`/`ko` only, because those are the only published versions. Other
  locales link to the published language rather than serving machine-translated copies.
- `sitemap.xml` still lists locale roots only. Adding content URLs to the Sitemap is deferred
  until indexing is approved; a Sitemap entry would otherwise contradict the robots meta.
- The index page is server-rendered because it filters by `?topic=`; article pages are static.
- No structured data is emitted while pages are `noindex`. FAQ/HowTo markup without visible
  matching content is a policy risk we do not take.
- Dates come from each record's `retrieved` value (real check date), never from render time.

## Indexing opened — 2026-12-05 (owner instruction #9554)

Every published page is now meant to be found: all 15 locale roots, `/[locale]/fixes` and
`/[locale]/fixes/[slug]` serve `index, follow` with `googleBot` `max-image-preview:large` and
`max-snippet:-1`. The guide section under `/blog` keeps the `index, follow` policy it received
on 2026-12-05.

- `app/robots.ts` serves `/robots.txt` with `Allow: /` and the Sitemap URL; the host directive
  names `https://fixworld.app`.
- Every locale page emits JSON-LD: an `Organization` (BIZAITO, postal address, business
  registration `496-11-03655`, e-commerce registration `2026-Seoul-Gangseo-3402`) and a
  `WebSite` with the page's `inLanguage`. Guide pages keep Article/HowTo/FAQPage markup.
- `sitemap.xml` still lists the 15 locale roots, `/blog` and every guide post. Listing
  `/[locale]/fixes` URLs is a separate change and is not done here.
- The browser QA scripts assert the index/follow policy instead of the retired preview noindex.
- The operator identity paragraphs (`.footer__operator-line`, from `lib/operator.json`) are legal
  disclosure rather than translatable UI copy, so the rendered language gate skips that one
  class; every other rendered string is still checked.

