/**
 * Share copy (2026-12-06 대표님 지시).
 * A bare link gives no reason to tap, so each share carries one quiet sentence on what the
 * guide is for and when it helps. Pasted as plain text: no markdown, no exclamation marks,
 * nothing that reads like an advert or a smishing link.
 */
export const SHARE_COPY: Record<string, string> = {
  en: "Guides that start from the cause when a PC, printer or everyday device stops working. Worth a look before you call a repair shop.",
  ko: "PC·프린터·생활 오류가 났을 때 원인부터 짚어주는 해결 가이드예요. 수리 맡기기 전에 한번 찾아보면 도움이 됩니다.",
  ja: "パソコンやプリンター、家電の不調が起きたとき、原因から整理してくれる解決ガイドです。修理に出す前に一度見てみてください。",
  es: "Guías que empiezan por la causa cuando falla un ordenador, una impresora o un equipo de casa. Útil antes de llamar al técnico.",
  pt: "Guias que começam pela causa quando um computador, uma impressora ou um aparelho de casa falha. Útil antes de chamar a assistência.",
  de: "Anleitungen, die bei PC-, Drucker- oder Geräteproblemen zuerst die Ursache klären. Lohnt sich, bevor man eine Reparatur bezahlt.",
  fr: "Des guides qui commencent par la cause quand un ordinateur, une imprimante ou un appareil tombe en panne. Utile avant d’appeler un réparateur.",
  "zh-CN": "电脑、打印机或家电出问题时，先从原因讲起的排查指南。送修之前可以先看一看。",
  "zh-TW": "電腦、印表機或家電出問題時，先從原因講起的排查指南。送修之前可以先看一看。",
  hi: "कंप्यूटर, प्रिंटर या घरेलू उपकरण खराब होने पर पहले कारण समझाने वाली गाइड। मरम्मत वाले को बुलाने से पहले देख लेना काम आता है।",
  id: "Panduan yang mulai dari penyebab saat komputer, printer, atau perangkat rumah bermasalah. Berguna sebelum memanggil tukang servis.",
  it: "Guide che partono dalla causa quando un computer, una stampante o un elettrodomestico non funziona. Utile prima di chiamare un tecnico.",
  vi: "Hướng dẫn bắt đầu từ nguyên nhân khi máy tính, máy in hay thiết bị trong nhà gặp lỗi. Nên xem trước khi gọi thợ sửa.",
  ar: "أدلة تبدأ من السبب عند تعطل الحاسوب أو الطابعة أو جهاز منزلي. تستحق النظر قبل الاتصال بفني الصيانة.",
  ru: "Руководства, которые начинают с причины, когда не работает компьютер, принтер или бытовой прибор. Полезно заглянуть до вызова мастера.",
};

export function shareTextFor(locale: string): string {
  return SHARE_COPY[locale] ?? SHARE_COPY.en ?? "";
}

/** Text body followed by the address on its own line. */
export function buildShareText(locale: string, url: string): string {
  return `${shareTextFor(locale)}\n${url}`;
}
