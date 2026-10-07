# Design System

## Principles

Calm, legible, trustworthy, accessible, and globally adaptable. Safety meaning is communicated by text and icon as well as color.

## Foundations

- Semantic tokens for background, surface, text, border, action, success, caution, danger, and focus.
- Responsive type and spacing scales; no hard-coded locale-dependent widths.
- Components support long translations, RTL feasibility, keyboard use, screen readers, and reduced motion.
- MVP tokens use Deep Navy, Technology Blue, Cyan, Safety Orange, Success Green, white, and light blue. Search remains the strongest call to action; decoration, gradients, glass effects, and motion remain restrained.

## Core components

Search input, machine/error identity card, evidence citation, confidence meter, safety notice, step list, decision question, fix outcome, empty/unknown state, locale switcher, authentication prompt, moderation status, and share card. Component behavior and accessibility tests precede visual variants.

## Official horizontal logo

The approved original `fix-world-logo.png` is preserved unchanged (PNG, 3996×1332, 3:1). `public/brand/fix-world-logo-web.webp` is a 1440×480 WebP derivative made by proportional downscaling only. No cropping, recoloring, symbol/text/tagline editing, or regeneration is permitted. Header uses the complete image at 300px width; footer uses 280px on a white background panel. Mobile retains the complete image and gives header actions a second row. Width/height reserve image space; alt and link accessible name are `FIX WORLD`; both logo links point to `/`. Favicon was unchanged in the logo-only change; its subsequent integration is documented below.

## Official favicon

The approved 721×721 PNG `fix-world-favicon.png` remains unchanged; an identical source copy is preserved at `public/brand/fix-world-favicon-original.png`. Proportional Lanczos downscaling produces 16, 32, 48, 180, 192, and 512px PNGs in a source-fingerprinted directory under `public/brand/`. No symbol, color, text, or background changes are applied. `app/favicon.ico` contains 16/32/48px frames and uses Next.js file-based favicon metadata. Shared typed metadata connects sized PNG icons, the 180px Apple Touch Icon, and a minimal icon-only Web Manifest. Fingerprinted static paths provide normal asset versioning; no service worker, installation flow, or other PWA behavior is added. Existing logo, layout, translations, canonical/OG/title/description, and preview indexing policy are unchanged.

## White footer alignment

Footer now matches the white Header: Deep Navy primary text/navigation, neutral gray secondary/copyright text, Technology Blue hover/expansion indicators, and light gray dividers. The approved logo and its aspect ratio remain unchanged. Brand copy sits directly below the left-aligned logo. Community, Privacy, and Terms disclosures appear once within footer navigation, preserving their content and anchor IDs with keyboard-accessible native details controls. Spacing is compact; links and summaries retain 44px touch targets. Header, homepage body, and all brand assets are unchanged.
