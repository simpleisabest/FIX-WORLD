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

Official Globe + Wrench logo and favicon files must be supplied before graphical brand assets are committed. Until then the MVP uses an accessible text brand link and does not invent a replacement symbol.

The frontend MVP keeps the supplied design tokens, uses 44px navigation/control targets and an explicit search focus indicator, and supports a 320px viewport. Official logo/favicon assets were not present in the 2026-10-08 workspace, so their integration remains pending; the existing text brand and empty favicon are temporary fallbacks, not official graphical assets.
