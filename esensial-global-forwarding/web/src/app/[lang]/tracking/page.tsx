import type { Metadata } from "next";

import { TrackingSearch } from "@/components/tracking-search";
import { getSiteContent } from "@/content/site";
import { defaultLocale, isLocale } from "@/i18n/config";
import { localizedMetadata } from "@/i18n/metadata";
import { getUiDictionary } from "@/i18n/ui";
import { getSampleShipments } from "@/lib/tracking";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/tracking">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;

  return localizedMetadata({
    locale,
    path: "/tracking",
    title: getUiDictionary(locale).tracking.title,
    description: getSiteContent(locale).copy.trackingIntro,
  });
}

export default async function TrackingPage({
  params,
}: PageProps<"/[lang]/tracking">) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const labels = getUiDictionary(locale).tracking;

  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(960px,calc(100%-2rem))] text-center">
        <p className="eyebrow justify-center">{labels.eyebrow}</p>
        <h1 className="section-title">{labels.title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-brand-steel">
          {getSiteContent(locale).copy.trackingIntro}
        </p>
        <TrackingSearch shipments={getSampleShipments(locale)} />
      </section>
    </main>
  );
}
