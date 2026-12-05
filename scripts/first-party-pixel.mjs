// 자체 재방문 픽셀의 first-party 경로인가 (게이트 예외 판정용).
export function isFirstPartyPixelUrl(url) {
  try {
    return new URL(url).pathname === "/api/pixel/event";
  } catch {
    return false;
  }
}

// 자체 재방문 픽셀은 first-party `POST /api/pixel/event` 로만 보낸다(lib/pixel/client.ts).
// 본문은 이벤트 이름·쿼리 없는 경로·고정 메타데이터 허용 키뿐이고(개인정보 차단),
// 입력값은 어디로도 나가지 않는다. 그래서 이 한 요청만 "비-GET 전송" 게이트에서 제외하고
// 모든 다른 비-GET 요청과 외부 호스트는 그대로 실패시킨다.
export function isFirstPartyPixelPost(url, method) {
  return method === "POST" && isFirstPartyPixelUrl(url);
}

// 수집 지점이 스스로 건 호출량 제한(429)은 페이지 오류가 아니다. 다른 4xx/5xx는 그대로 오류다.
export function isPixelRateLimited(status, url) {
  return status === 429 && isFirstPartyPixelUrl(url);
}
