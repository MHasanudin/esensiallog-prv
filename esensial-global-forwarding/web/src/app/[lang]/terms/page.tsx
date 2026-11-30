import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSiteContent } from "@/content/site";
import { defaultLocale, isLocale, localeHref } from "@/i18n/config";
import { localizedMetadata } from "@/i18n/metadata";
import { getUiDictionary } from "@/i18n/ui";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const labels = getUiDictionary(locale).legal;

  return localizedMetadata({
    locale,
    path: "/terms",
    title: labels.termsTitle,
    description: getSiteContent(locale).termsSections[0]?.body ?? labels.termsTitle,
  });
}

export default async function TermsPage({
  params,
}: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const labels = getUiDictionary(locale).legal;
  const sections = getSiteContent(locale).termsSections;

  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(860px,calc(100%-2rem))]">
        <p className="eyebrow">{labels.termsEyebrow}</p>
        <h1 className="section-title">{labels.termsTitle}</h1>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-brand-steel">
          {labels.lastUpdated}
        </p>

        <div className="mt-8 grid gap-5 rounded-xl border border-brand-line bg-white p-7 sm:p-10">
          {sections.map((section) => (
            <article key={section.title} className="border-b border-brand-line pb-5 last:border-b-0 last:pb-0">
              <h2 className="text-base font-bold text-brand-navy">{section.title}</h2>
              <p className="mt-2 text-xs leading-7 text-brand-steel sm:text-[13px]">{section.body}</p>
            </article>
          ))}
        </div>

        <Button asChild variant="outline" className="mt-8">
          <Link href={localeHref(locale, "/")}>
            <ArrowLeft className="h-4 w-4" /> {labels.backHome}
          </Link>
        </Button>
      </section>
    </main>
  );
}
