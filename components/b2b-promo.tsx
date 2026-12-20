import { B2B_PROMO_COPY as C } from "@/lib/b2b-promo-copy";

/**
 * 운영사 안내 박스 1장 — 2026-12-20 대표님 최종 확정(`[#132649]`~`[#132693]`·`[#133112]`).
 *
 * NEORA-PARTNER에 확정 배포된 `b2b-promo` 4줄 포스터 운영사 안내 박스를 대표님 직할 사이트
 * 푸터 법적 고지 바로 위에 그대로 복제한 컴포넌트다. (회원 사이트 0건)
 *  · 4줄 좌우 꽉 차는 포스터 락업: 24시간 / 365일 / 100% / 무인 자동화 ("사업" 단어 0건)
 *  · 오토액션 4색 팔레트 + container-type: inline-size + 줄별 cqw
 *  · 소제목 정확히 2줄(<br/>), 본문 3문단, 좌우 2버튼(390px 각각 1줄 고정)
 *  · 이 사이트는 15개 로케일 UI 문구 게이트가 있어 한국어 화면에서만 쓴다.
 */
export function B2bPromo() {
  return (
    <section aria-labelledby="b2b-inquiry-title" className="b2b-promo">
      <div className="b2b-poster">
        <span className="b2b-poster-line b2b-poster-1">{C.line1}</span>
        <span className="b2b-poster-line b2b-poster-2">{C.line2}</span>
        <span className="b2b-poster-line b2b-poster-3">{C.line3}</span>
        <span className="b2b-poster-line b2b-poster-4">
          <span className="b2b-word-muin">{C.wordMuin}</span> <span className="b2b-word-auto">{C.wordAuto}</span>
        </span>
      </div>
      <h2 id="b2b-inquiry-title" className="b2b-promo-title">
        {C.title1}
        <br />
        {C.title2}
      </h2>
      <p className="b2b-promo-p">{C.p1}</p>
      <p className="b2b-promo-p">{C.p2}</p>
      <p className="b2b-promo-p b2b-promo-strong">{C.p3}</p>
      <div className="b2b-promo-btns">
        <a
          href="https://autoaction.site/autoaction"
          target="_blank"
          rel="noopener noreferrer"
          className="b2b-btn-demo"
        >
          {C.ctaDemo}
        </a>
        <a
          href="https://neora.ceoportal.net"
          target="_blank"
          rel="noopener noreferrer"
          className="b2b-btn-ghost"
        >
          {C.ctaNeora}
        </a>
      </div>
    </section>
  );
}
