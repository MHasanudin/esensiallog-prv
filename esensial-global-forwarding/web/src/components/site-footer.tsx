import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { getSiteContent } from "@/content/site";
import { localeHref, locales, localeNames, type Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { copy } = getSiteContent(locale);
  const ui = getUiDictionary(locale).footer;
  const href = (path: string) => localeHref(locale, path);

  return (
    <footer className="bg-[#000112] pb-7 pt-16 text-[#9aadd0]">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
          <div>
            <Logo theme="dark" />
            <p className="mt-5 max-w-[320px] text-[11px] leading-6 text-[#889ec4]">{copy.footerAbout}</p>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#dce5f7]">{ui.servicesHeading}</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#7f93b8]">
              <li><Link href={href("/#layanan")} className="transition-colors hover:text-white">Esensial Ocean</Link></li>
              <li><Link href={href("/#layanan")} className="transition-colors hover:text-white">Esensial Air</Link></li>
              <li><Link href={href("/#layanan")} className="transition-colors hover:text-white">Esensial Land</Link></li>
              <li><Link href={href("/#layanan-tambahan")} className="transition-colors hover:text-white">{ui.customsLink}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#dce5f7]">{ui.companyHeading}</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#7f93b8]">
              <li><Link href={href("/#tentang")} className="transition-colors hover:text-white">{ui.aboutLink}</Link></li>
              <li><Link href={href("/#control-tower")} className="transition-colors hover:text-white">{ui.controlTowerLink}</Link></li>
              <li><Link href={href("/#jaringan")} className="transition-colors hover:text-white">{ui.networkLink}</Link></li>
              <li><Link href={href("/#bukti")} className="transition-colors hover:text-white">{ui.projectsLink}</Link></li>
              <li><Link href={href("/#cara-kerja")} className="transition-colors hover:text-white">{ui.processLink}</Link></li>
              <li><Link href={href("/#faq")} className="transition-colors hover:text-white">{ui.faqLink}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#dce5f7]">{ui.officeHeading}</h2>
            <address className="not-italic text-[11px] leading-5 text-[#7f93b8]">
              {ui.addressLines.map((line) => <p key={line}>{line}</p>)}
              <p className="mt-1.5 text-[#889ec4]">{copy.headOfficeHours}</p>
            </address>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] leading-5 text-[#889ec4]">
              <a
                href={copy.headOfficeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c8d6ef] transition-colors hover:text-white"
              >
                {ui.mapsLink}
              </a>
              <Link href={href("/#quote")} className="text-[#60a5fa] transition-colors hover:text-white">
                {ui.quoteLink}
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[8px] tracking-wide text-[#8499bf] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Esensial Global Forwarding</span>
          <div className="flex flex-wrap gap-5">
            <Link href={href("/privacy")} className="transition-colors hover:text-white">{ui.privacyLink}</Link>
            <Link href={href("/terms")} className="transition-colors hover:text-white">{ui.termsLink}</Link>
            <Link href={href("/#quote")} className="transition-colors hover:text-white">{ui.contactLink}</Link>
            <span className="flex gap-3">
              {locales.map((item) => (
                <Link
                  key={item}
                  href={localeHref(item, "/")}
                  hrefLang={item}
                  aria-current={item === locale ? "true" : undefined}
                  aria-label={localeNames[item]}
                  className="transition-colors hover:text-white"
                >
                  {item.toUpperCase()}
                </Link>
              ))}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
