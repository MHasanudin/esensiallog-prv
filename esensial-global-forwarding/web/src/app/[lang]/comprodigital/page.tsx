import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { defaultLocale, isLocale, localeHref, type Locale } from "@/i18n/config";
import { localizedMetadata } from "@/i18n/metadata";

const copy: Record<Locale, { eyebrow: string; title: string; body: string; backHome: string }> = {
  en: {
    eyebrow: "Company profile",
    title: "Compro Digital",
    body: "This page is the digital company profile of Esensial Global Forwarding. Content will be published here soon.",
    backHome: "Back to Home",
  },
  id: {
    eyebrow: "Profil perusahaan",
    title: "Compro Digital",
    body: "Halaman ini adalah company profile digital Esensial Global Forwarding. Konten akan segera dipublikasikan di sini.",
    backHome: "Kembali ke Beranda",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/comprodigital">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const labels = copy[locale];

  return localizedMetadata({
    locale,
    path: "/comprodigital",
    title: labels.title,
    description: labels.body,
  });
}

export default async function ComproDigitalPage({
  params,
}: PageProps<"/[lang]/comprodigital">) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const labels = copy[locale];

  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(860px,calc(100%-2rem))]">
        <p className="eyebrow">{labels.eyebrow}</p>
        <h1 className="section-title">{labels.title}</h1>

        <div className="mt-8 rounded-xl border border-brand-line bg-white p-7 sm:p-10">
          <p className="text-xs leading-7 text-brand-steel sm:text-[13px]">{labels.body}</p>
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
