import { en } from "@/lib/i18n/en";
import { zh } from "@/lib/i18n/zh";
import type { Locale } from "@/lib/i18n/types";

export { type Locale } from "@/lib/i18n/types";

export const messagesByLocale = {
  en,
  zh,
} as const satisfies Record<Locale, typeof en>;

export const defaultLocale: Locale = "en";
