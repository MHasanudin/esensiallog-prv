"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, localeNames, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";

/** Swaps the locale segment of the current path, preserving the page and hash. */
export function LocaleSwitcher() {
  const { locale, ui } = useI18n();
  const pathname = usePathname();

  function targetPath(next: Locale) {
    const segments = pathname.split("/");
    segments[1] = next;
    return segments.join("/") || `/${next}`;
  }

  return (
    <div
      role="group"
      aria-label={ui.localeSwitcher.label}
      className="inline-flex items-center rounded-md border border-brand-line bg-white p-0.5"
    >
      {locales.map((item) => (
        <Link
          key={item}
          href={targetPath(item)}
          hrefLang={item}
          aria-current={item === locale ? "true" : undefined}
          aria-label={`${ui.localeSwitcher.switchTo} ${localeNames[item]}`}
          className={`rounded px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider transition-colors ${
            item === locale
              ? "bg-brand-navy text-white"
              : "text-[#5a6b87] hover:text-brand-blue"
          }`}
        >
          {item === "en" ? ui.localeSwitcher.english : ui.localeSwitcher.indonesian}
        </Link>
      ))}
    </div>
  );
}
