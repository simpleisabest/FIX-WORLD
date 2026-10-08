# UI and UX

The front should feel simple under stress: one primary input, progressive disclosure, plain language, and clear stop/escalate states. Never use confidence styling that implies certainty.

Every fix view includes identity context, symptoms, confidence, official evidence, freshness, BEFORE YOU FIX™, numbered reversible steps, expected result, rollback, hazard level, and outcome controls. Authentication does not interrupt search or diagnosis; it appears only for community writing/comments.

Monetization must not obscure safety, reorder fixes without evidence, imitate system warnings, or block essential resolution. Sponsored content, if ever approved, is labeled and isolated from ranking. Accessibility targets WCAG 2.2 AA, keyboard navigation, semantic structure, adequate touch targets, reduced motion, and localized error messages.

## Frontend MVP behavior

The homepage follows Header → Hero → What's wrong? → Main Search → Quick Inputs → Trust → Trending → Categories → BEFORE YOU FIX → Step-by-Step → Success Data Empty State → Footer. Empty search input receives localized feedback and input focus. Category selection seeds the local search field and focuses it without sending data or creating category pages. Quick input controls disclose unavailability without collecting files. Footer navigation reaches relevant sections and expandable community, privacy, and terms notices. The mobile menu supports Escape and restores focus; a skip link reaches the main landmark. Search and diagnosis have no login, sign-in, or join controls.

## Official logo placement

Header top-left and footer left use the same approved complete horizontal logo, linking to `/`. The 3:1 aspect ratio and tagline are preserved; mobile header actions wrap below the full logo. Desktop navigation appears from 1100px to avoid crowding the brand. The footer logo sits on a white panel without modifying the image. All other homepage sections and behavior are retained.

## Official favicon

The approved 721×721 PNG `fix-world-favicon.png` remains unchanged; an identical source copy is preserved at `public/brand/fix-world-favicon-original.png`. Proportional Lanczos downscaling produces 16, 32, 48, 180, 192, and 512px PNGs in a source-fingerprinted directory under `public/brand/`. No symbol, color, text, or background changes are applied. `app/favicon.ico` contains 16/32/48px frames and uses Next.js file-based favicon metadata. Shared typed metadata connects sized PNG icons, the 180px Apple Touch Icon, and a minimal icon-only Web Manifest. Fingerprinted static paths provide normal asset versioning; no service worker, installation flow, or other PWA behavior is added. Existing logo, layout, translations, canonical/OG/title/description, and preview indexing policy are unchanged.

## White footer alignment

Footer now matches the white Header: Deep Navy primary text/navigation, neutral gray secondary/copyright text, Technology Blue hover/expansion indicators, and light gray dividers. The approved logo and its aspect ratio remain unchanged. Brand copy sits directly below the left-aligned logo. Community, Privacy, and Terms disclosures appear once within footer navigation, preserving their content and anchor IDs with keyboard-accessible native details controls. Spacing is compact; links and summaries retain 44px touch targets. Header, homepage body, and all brand assets are unchanged.

## Footer contact

Official contact appears below the existing footer logo and brand description, using `Contact` in English and `상담·문의` in Korean. The email is stored once in `lib/brand-config.ts`; translations contain only the label, allowing all 15 target locales to reuse the same address. The mailto link has a localized accessible name, 44px touch target, and restrained styling on the existing white footer. Header, Hero, logos, favicon, main layout, and footer navigation remain unchanged.

## Hero trust message readability

The English/Korean Hero trust message now uses 1.35rem (1.8× its former 0.75rem), weight 700, and the existing deeper Technology Blue shade used by the search hover state for stronger contrast. Its Green Status Dot and centered alignment are retained; 20–28px spacing separates it from the main headline. Text wraps naturally on narrow screens. Type hierarchy remains Main Headline > What's wrong? > Trust Message > description. Other Hero controls, logo, search, and layout are unchanged.

## Global locale controls and RTL

All 15 language choices are available from a shared native disclosure in Header and Footer, showing the current native language and an active check. Escape closes it and restores focus. Arabic reverses meaningful layout/icons using logical properties, while official brand art stays intact and model/code/URL input remains verbatim. Full UI dictionaries share one homepage layout. Unknown routes do not silently show English. No breadcrumb exists in this homepage; no artificial breadcrumb or ad UI was added.

## Customer-facing copy — 2026-10-08

Hero search guidance says “Enter a symptom or error code to find the right solution.” in English and “증상이나 오류 코드를 입력하면 해결 방법을 찾을 수 있습니다.” in Korean, with equivalent guidance in every Core locale. Development-stage status copy and the footer technical-runtime line are removed. Copyright contains the brand and localized rights notice only; the existing white footer, contact and navigation remain intact.

Submitting input explicitly states that diagnosis cannot yet be provided here and that input was not sent or saved. Quick inputs state unavailability without collecting files. Community, Privacy and Terms explain actual availability and safe use without development labels. Privacy distinguishes unsent troubleshooting input/files from the language preference saved on the current device. More Languages invites a preferred language selection; unavailable translations retain the current language with a clear localized notice. These copy changes do not activate diagnosis, uploads, community contributions or translation transport.

## Language display integrity — 2026-10-08

Universal options retain their native language names and show language codes instead of English-only subtitles; searching by native/English name or code still works. Current language, active choice and unavailable/request notices stay localized to the explicit Core route. Brand art, white footer/contact, page layout, Arabic direction, disabled ads and the diagnosis-unavailable behavior are retained. Locale-aware source/DOM gates cover interaction notices as well as the initial screen. The inactive ad slot label is localized without enabling ads.
