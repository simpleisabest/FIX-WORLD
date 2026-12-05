# Monetization Principles

## Current state — AdSense wiring (2026-12-05)

Publisher identity is **always served**. Every page carries
`<meta name="google-adsense-account" content="ca-pub-6775676862232694">` and loads
`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6775676862232694`
(`async`, `crossOrigin="anonymous"`). Site ownership verification and the AdSense crawler
require both on every page (owner brief 2026-12-05).

Ad **units** remain fail-closed. Nothing is placed, reserved or pushed until an operator
enables the flag *and* supplies a real numeric slot id.

| Piece | Location | Behaviour |
|---|---|---|
| Publisher identity | `lib/ad-config.ts` | `pub-6775676862232694`, derived `ca-` client id, script URL |
| Ads account meta | `lib/ad-config.ts` → `adsenseAccountMeta` | `google-adsense-account` on all three root layouts |
| ads.txt | `app/ads.txt/route.ts` → `/ads.txt` | Static `google.com, pub-6775676862232694, DIRECT, f08c47fec0942fa0` |
| Script loader | `components/adsense-script.tsx` | Always loads `adsbygoogle.js` on every page |
| Placement | `components/ad-slot.tsx` | One slot, `after-content`, after the article body; gated |
| Environment | `.env.example` | `NEXT_PUBLIC_ADSENSE_ENABLED=false`, `NEXT_PUBLIC_ADSENSE_SLOT_AFTER_CONTENT=` |

The unit gate is fail-closed: `adsEnabled = NEXT_PUBLIC_ADSENSE_ENABLED === "true" && slot !== ""`.
With the default environment the DOM contains no `<ins class="adsbygoogle">` and no empty
reserved space; only the loader script and the account meta tag are present.

### Operator checklist (사람이 직접 수행)

1. AdSense에서 `fixworld.app`(또는 배포 도메인)을 사이트로 추가하고 소유 확인을 마친다.
   (`/ads.txt`와 `google-adsense-account` 메타태그는 이미 게시되어 있다.)
2. 승인 후 광고 단위를 만들어 숫자 `data-ad-slot` 값을 받는다.
3. Vercel 환경 변수에 `NEXT_PUBLIC_ADSENSE_ENABLED=true`, `NEXT_PUBLIC_ADSENSE_SLOT_AFTER_CONTENT=<slot>`을 넣고 재배포한다.
4. `/ads.txt`가 200으로 게시자 ID를 반환하는지, 페이지에 광고가 본문 아래 한 곳만 있는지 확인한다.
5. 색인 개방(2026-12-05 대표 지시 #9554) 이후 모든 공개 페이지는 `index, follow`이며, 광고 수익화는 색인 노출과 별개로 광고주 승인·설정에 따라 켜고 끈다.

Policy constraints that still apply: ads cannot be placed above the answer, inside the
diagnosis or safety region, or disguised as warnings; no ad may sit between a user and an
emergency or safety instruction; the guide text remains usable without ads, signup or payment.

## Non-negotiables

Safety and answer ordering cannot be purchased. Essential diagnosis remains usable without
signup or payment. Ads, affiliates, sponsorships and referrals must stay labeled,
privacy-minimized and separated from evidence/confidence scoring. Dark patterns, disguised
warnings, forced registration and paywalled emergency guidance are prohibited.

Every further proposal includes user impact, conflict-of-interest controls, regional rules,
performance, privacy and unit economics. AUTO QA must prove monetization does not obscure
actions or reduce safe completion.
