import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getSiteContent } from "@/content/site";
import { defaultLocale, isLocale, localeHref } from "@/i18n/config";
import { siteName } from "@/i18n/metadata";
import { getUiDictionary } from "@/i18n/ui";

import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const forwardedLocale = requestHeaders.get("x-locale") ?? "";
  const locale = isLocale(forwardedLocale) ? forwardedLocale : defaultLocale;

  return {
    title: `404 | ${siteName}`,
    description: getSiteContent(locale).copy.notFound,
    robots: { index: false, follow: false },
  };
}

// Locale is read from a request header, so this route cannot prerender a shell.
export const instant = false;

/**
 * Next.js skips the normal layout for URLs that match no route. Because the
 * root layout lives under [lang], this file renders the full document itself.
 */
export default async function GlobalNotFound() {
  const requestHeaders = await headers();
  const forwardedLocale = requestHeaders.get("x-locale") ?? "";
  const locale = isLocale(forwardedLocale) ? forwardedLocale : defaultLocale;
  const labels = getUiDictionary(locale).notFound;

  return (
    <html lang={locale}>
      <body>
        <main className="grid min-h-screen place-items-center bg-brand-mist px-6 py-20 text-center">
          <div className="max-w-xl">
            <p className="eyebrow justify-center">{labels.eyebrow}</p>
            <h1 className="section-title">
              {labels.title1}
              <br />
              {labels.title2}
            </h1>
            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-brand-steel">
              {getSiteContent(locale).copy.notFound}
            </p>
            <Link
              href={localeHref(locale, "/")}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-brand-line bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              <ArrowLeft className="h-4 w-4" /> {labels.backHome}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
