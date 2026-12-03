import type { Locale } from "@/i18n/config";

import * as en from "./site.en";
import * as id from "./site.id";

/** One locale's copy and content. Both locale modules must expose the same shape. */
export type SiteContent = typeof id;

export const siteContent: Record<Locale, SiteContent> = {
  en: { ...en },
  id: { ...id },
};

export function getSiteContent(locale: Locale): SiteContent {
  return siteContent[locale];
}
