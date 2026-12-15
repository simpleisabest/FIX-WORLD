import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { preferredLocaleFromAcceptLanguage, safeLocale } from "@/lib/preferred-locale";

/**
 * 표준 경로 /privacy 는 방문자의 브라우저 언어 문서로 보낸다.
 * 문서의 정본 주소는 /{locale}/privacy 이고, 여기서는 그 주소로만 넘긴다.
 */
export default async function RootPrivacyPage() {
  const acceptLanguage = (await headers()).get("accept-language");
  redirect(`/${safeLocale(preferredLocaleFromAcceptLanguage(acceptLanguage))}/privacy`);
}
