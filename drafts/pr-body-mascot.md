대표님 지시(2026-12-06)대로 **파비콘·앱 아이콘의 네모 박스 배경을 없애고 투명 PNG로 교체**, **탭 파비콘과 헤더 로고가 눈을 깜빡이며 숨 쉬는 동적 마스코트**로 바꿨습니다.

## 무엇이 바뀌었나

### 1) 투명 배경 PNG 아이콘 (사각 타일 제거)
- 기존 파비콘은 흰 사각 타일이 꽉 차 있었습니다(`favicon-32x32.png` 모서리 알파 255).
- 이제 `public/brand/mascot/` 에 **모서리 알파 0인 완전 투명 RGBA PNG** 6종(`16/32/48/180/192/512`)과 **3프레임 ICO**(16·32·48, 32bit)를 생성했습니다.
- `manifest.webmanifest` 는 `purpose: any` 만 사용합니다. maskable 타일을 넣으면 OS가 다시 사각 배경을 채우기 때문입니다.

### 2) 눈 깜빡임 + 호흡하는 마스코트
- `lib/mascot/spec.json` 한 파일에 캐릭터 도형(지구본 + 스패너, 큰 눈, 볼, 미소)을 선언적으로 정의했습니다.
- `scripts/mascot-icons.py` 가 같은 스펙으로 정적 PNG/ICO를 만들고, `lib/mascot/draw.ts` 가 같은 스펙을 캔버스에 그립니다. **정적 아이콘과 화면 속 캐릭터가 항상 동일**합니다.
- `components/brand/dynamic-favicon.tsx` — 캔버스 프레임을 3.4~6초 간격으로 `<link rel="icon">` 에 교체합니다. 눈 깜빡임(약 230ms)과 완만한 호흡이 실제 브라우저 탭에서 재생됩니다.
- `components/brand/mascot-mark.tsx` — 헤더·푸터 브랜드 마크도 같은 캔버스로 그려 blink/breathe 합니다. 흰 박스 배경 로고 이미지(300px)는 제거하고 마스코트 + 워드마크로 교체했습니다.
- `prefers-reduced-motion: reduce` 에서는 애니메이션을 켜지 않고 투명 PNG만 보여 줍니다.

### 3) 손대지 않은 것
- `ads.txt`, `/blog`, `sitemap.xml`, robots, JSON-LD, 사업자 정보, 각 페이지 메타데이터(제목·설명·canonical·robots)는 변경 없습니다.
- `/blog` 레이아웃과 Organization JSON-LD가 참조하는 로고 webp도 그대로입니다.

## 검증
- `npm run build` 통과 (prebuild 언어 누출 게이트 포함)
- `npx tsc --noEmit`, `biome lint` 통과
- `npm run qa:favicon` (en·ko, 라이트/다크): 투명 PNG 규격, ICO 3프레임, manifest, 정적 폴백, 4.5초 후에도 탭 아이콘 프레임이 계속 바뀌는지, 헤더·푸터 마스코트 존재까지 확인
- 390/768/1440 가로 스크롤 0, 헤더 브랜드 170~286px로 레이아웃 유지

## 참고
- `scripts/favicon-qa.mjs` 는 기존 "원본 파비콘 파일 보존" 검사 대신 **투명 배경·동적 아이콘 검사**로 갱신했습니다.
- `app/favicon.ico` 도 새 ICO로 교체했습니다(브라우저가 `/favicon.ico` 를 직접 요청하는 경우 대비).
