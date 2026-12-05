# 문서–코드 정합성 표 (2026-12-04)

이 표는 저장소 문서가 주장하는 동작과 실제 코드·검증 결과를 1:1로 맞춘 기록입니다.
"검증" 열의 PASS는 이 작업 환경에서 실제로 실행한 결과이고, 실행하지 못한 항목은 그렇게 적었습니다.

| # | 문서가 말하는 것 | 코드 위치 | 검증 방법 | 결과 |
|---|---|---|---|---|
| 1 | 15개 Core 로케일이 하나의 레지스트리에서 생성된다 | `lib/i18n.ts`, `app/[locale]/page.tsx`, `app/sitemap.ts` | `npm run build` 라우트 목록, `/sitemap.xml` `<loc>` 개수 | PASS — 15개 로케일, sitemap 15개 |
| 2 | 2026-12-05 색인 개방 이후 모든 공개 페이지는 `index, follow` | `app/[locale]/layout.tsx`, `app/(root)/layout.tsx`, `app/robots.ts` | 렌더 HTML의 robots meta | PASS — 2026-12-05 PR #3에서 전 페이지 index/follow |
| 3 | 게시자 태그·로더는 전 페이지에 실리며, 광고 단위는 운영자가 켜고 숫자 슬롯을 넣어야만 렌더된다 (2026-12-05 개정) | `lib/ad-config.ts`, `components/ad-slot.tsx`, `components/adsense-script.tsx` | env 미설정 상태의 HTML에서 `google-adsense-account`·`adsbygoogle.js` 확인, `ins.adsbygoogle` 부재 확인 | PASS — 메타·로더 존재, 광고 요소 0건 |
| 4 | ads.txt는 실제 발급된 게시자 ID를 그대로 제공한다 | `app/ads.txt/route.ts` | `GET /ads.txt` | PASS — `google.com, pub-6775676862232694, DIRECT, f08c47fec0942fa0` |
| 5 | 프린터·스캐너 카테고리에 검증된 가이드가 있다 | `content/fixes/{hp,canon,brother,epson}.json`, `lib/content.ts` | 빌드 산출물의 `/fixes`·`/fixes/[slug]` | PASS — 17개 가이드 × en/ko = 34개 문서, 인덱스 15개 |
| 6 | 가이드의 출처는 공식 제조사 문서이고, 확인일이 기록된다 | 각 레코드의 `sources[]`, `retrieved` | 17개 URL 상태 확인 + 본문 판독 | PASS — 17개 모두 판독 완료(HP/Brother는 자동 요청 차단, 리더로 확인) |
| 7 | 가이드 본문은 영어·한국어만 발행하고 기계번역을 쓰지 않는다 | `content/*.json`의 `en`/`ko` 블록, `lib/content.ts` `contentLocales` | `/ja/fixes` 렌더 확인 | PASS — 13개 로케일은 안내문 + 원문 제목(발행 언어 표기) |
| 8 | 검색창은 실제 승인 콘텐츠를 찾는다 | `components/home-page.tsx` (로컬 필터), `lib/content.ts` `searchIndex` | 빌드/타입체크, HTML에 결과 영역 | 코드 반영 — 입력값은 전송·저장되지 않음 |
| 9 | 분류 탐색이 동작한다 | `app/[locale]/fixes/page.tsx` `?topic=`, 카드 필터 | `?topic=paper-jam` 렌더 | PASS — 해당 주제만 표시 |
| 10 | 상세 문서는 관련 문서로 이어진다 | `components/fix-article.tsx`, `relatedFixes()` | 문서 HTML의 관련 목록 | PASS — 동일 주제·동일 제조사 우선 |
| 11 | RADAR는 발견만 하고 게시하지 않는다 | `radar/collect.mjs`, `radar/sources.json`, `radar/workflows/radar-collect.yml` | 실제 1회 실행, `content/` 변경 0건 | PASS — 40건 reviewer queue, 자동 게시 없음 |
| 12 | RADAR에 킬스위치·예산·레이트리밋·실패로그가 있다 | `radar/collect.mjs`, `radar/README.md` | `RADAR_DISABLED=1`, `RADAR_DRY_RUN=1` 실행 | PASS — 네트워크 요청 0건 / 파일 미기록 |
| 13 | 소스 allowlist는 robots·약관을 확인한 뒤에만 추가한다 | `radar/sources.json` `sources`/`rejected` | robots.txt 실측, 거부 사유 기록 | PASS — 1개 승인, 5개 거부(403/주소 제한) |
| 14 | 언어 누출·폴백 금지 게이트가 모든 사전 값과 소스를 검사한다 | `scripts/language-leakage-qa.mjs`, `scripts/i18n-policy.mjs` | `node scripts/language-leakage-qa.mjs --static-only` | PASS — 15개 로케일 1,980개 값 |
| 15 | 새 페이지는 렌더 시나리오 없이 등록될 수 없다 | `scripts/i18n-policy.mjs` `coveredPages`, `scripts/language-leakage-dom.mjs` | `--static-only` 실행 | PASS — 신규 2개 페이지 시나리오 등록 |
| 16 | 색인 개방은 콘텐츠·정책 페이지가 갖춰진 뒤 별도 승인으로만 한다 | `app/sitemap.ts`, `SEO.md` | sitemap 구성 확인 | 유지 — sitemap은 로케일 루트만, 신규 문서 미포함 |
| 17 | 로컬 브라우저 QA가 릴리스 게이트를 대체하지 않는다 | `scripts/auto-qa.mjs`, `.github/workflows/frontend-i18n-qa.yml` | CI `local-i18n-gate` 실행 | PASS — 이 PR의 CI에서 브라우저 스위트 전체 통과(19분 50초) |

## 이번 작업에서 실제로 실행한 검증

- `npm run typecheck` — PASS
- `npm run lint` (biome) — PASS
- `npm run build` — PASS (정적 70개 페이지, `/en/fixes` 등 신규 라우트 포함)
- `node scripts/language-leakage-qa.mjs --static-only` — PASS (15 로케일, 1,980 값, 소스 감사 0건)
- HTTP 확인: `/en/fixes` `/ko/fixes` `/ja/fixes` `/ar/fixes` 200, `/en/fixes/[slug]`·`/ko/fixes/[slug]` 200, 미지원 로케일 문서 404, `/ads.txt` 200, `/sitemap.xml` 15개 로케일
- `node radar/collect.mjs` — 1회 실행 성공(1,560 URL → 후보 80 → queue 40), `RADAR_DISABLED=1`·`RADAR_DRY_RUN=1` 동작 확인

## 실행 위치와 이유

- **로컬에서 실행한 것**: typecheck, lint, build, i18n 정적 게이트, qa:translation, qa:universal-domain, HTTP 라우트 확인, RADAR 실행.
- **로컬에서 실행하지 못한 브라우저 QA**: 이 컨테이너의 Chromium이 `libnspr4`, `libnss3` 등 시스템 라이브러리를 요구하는데 패키지 관리자가 없어 설치할 수 없습니다. 대신 CI에서 실행했습니다.
- **CI 결과(2026-12-04)**: `frontend-i18n-gate` PASS — 19분 50초. 정적 게이트, 15개 로케일 × 390/768/1440 렌더 누출, 콘텐츠 15개 로케일 시나리오, 브라우저·Universal·customer-copy·225쌍 언어 전환 스위트 모두 통과.
- **실제 배포·색인**: 하지 않았습니다(PR만 생성). 라이브 `fix-world.vercel.app`은 병합 후 별도 승인으로 배포해야 합니다.

## 남은 차이(의도된 것)

- `/[locale]/fixes`는 `searchParams` 기반 주제 필터 때문에 동적 렌더(ƒ)입니다. 나머지 문서 페이지는 정적 생성입니다.
- 한국어 가이드는 공식 영문 문서를 한국어로 옮긴 편집본이며, 원문 인용이 아니라 요약·절차 재구성입니다. 의료·법률 검토 대상은 아닙니다.
