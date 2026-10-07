import dictionaries from "./translations.json";
import type { Locale } from "./i18n";

export type Messages = typeof dictionaries.en;
// Every locale must implement the full English schema. Arrays are length-checked by QA.
export const messages: Record<Locale, Messages> = dictionaries;
export function getMessages(locale: Locale): Messages {
  // Deliberately no fallback: unsupported routes are rejected before rendering.
  return messages[locale];
}
