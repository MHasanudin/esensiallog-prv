import type { Metadata } from "next";

import { localeHref, type Locale } from "@/i18n/config";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://esensiallog.vercel.app";

export const siteName = "Esensial Global Forwarding";

/** Build localized canonical + hreflang metadata for a page. */
export function localizedMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const canonical = localeHref(locale, path);
  const pageTitle = `${title} | ${siteName}`;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical,
      languages: {
        en: localeHref("en", path),
        id: localeHref("id", path),
        "x-default": localeHref("en", path),
      },
    },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      type: "website",
    },
  };
}
