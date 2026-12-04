import Link from "next/link";
import { lang } from "next/root-params";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSiteContent } from "@/content/site";
import { defaultLocale, isLocale, localeHref } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";

export default async function NotFound() {
  const current = await lang();
  const locale = isLocale(current) ? current : defaultLocale;
  const labels = getUiDictionary(locale).notFound;

  return (
    <main className="grid min-h-[70vh] place-items-center bg-brand-mist px-6 py-20 text-center">
      <div className="max-w-xl">
        <p className="eyebrow justify-center">{labels.eyebrow}</p>
        <h1 className="section-title">{labels.title1}<br />{labels.title2}</h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-brand-steel">{getSiteContent(locale).copy.notFound}</p>
        <Button asChild className="mt-8"><Link href={localeHref(locale, "/")}><ArrowLeft className="h-4 w-4" /> {labels.backHome}</Link></Button>
      </div>
    </main>
  );
}
