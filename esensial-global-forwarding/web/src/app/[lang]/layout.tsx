import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteContent } from "@/content/site";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { siteName, siteUrl } from "@/i18n/metadata";

import "./../globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;

  return {
    metadataBase: new URL(siteUrl),
    title: siteName,
    description: getSiteContent(locale).copy.heroSubtitle,
    applicationName: siteName,
  };
}

export const viewport: Viewport = {
  themeColor: "#00021d",
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        <I18nProvider locale={lang}>
          <SiteHeader navigation={getSiteContent(lang).navigation} />
          {children}
          <SiteFooter locale={lang} />
        </I18nProvider>
      </body>
    </html>
  );
}
