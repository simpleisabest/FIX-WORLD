/**
 * Cloudflare Workers 진입점.
 *
 * 2026-12-10 전 사이트 SEO 100점 작업: OpenNext 워커 응답에 최신 보안 잠금 기준(HSTS)과
 * 공개 HTML 캐시 정책을 한 겹 더한다. Next가 이미 정한 헤더(개인화 화면의 private 등)는
 * 건드리지 않는다.
 */
import openNextWorker from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

const HSTS = "max-age=31536000; includeSubDomains";
const PUBLIC_HTML_CACHE = "public, max-age=600, s-maxage=1800, stale-while-revalidate=86400";

type Ctx = { waitUntil: (promise: Promise<unknown>) => void };
type Worker = { fetch: (request: Request, env: unknown, ctx: Ctx) => Promise<Response> };

export default {
  async fetch(request: Request, env: unknown, ctx: Ctx): Promise<Response> {
    const response = await (openNextWorker as Worker).fetch(request, env, ctx);
    const headers = new Headers(response.headers);
    headers.set("strict-transport-security", HSTS);

    // 공개 HTML 문서만 공용 캐시에 태운다. Next가 no-store/private 를 준 화면은 그대로 둔다.
    const contentType = headers.get("content-type") ?? "";
    const cacheControl = (headers.get("cache-control") ?? "").toLowerCase();
    if (
      request.method === "GET" &&
      response.status === 200 &&
      contentType.includes("text/html") &&
      !response.headers.has("set-cookie") &&
      !cacheControl.includes("no-store") &&
      !cacheControl.includes("private")
    ) {
      headers.set("cache-control", PUBLIC_HTML_CACHE);
    }
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};
