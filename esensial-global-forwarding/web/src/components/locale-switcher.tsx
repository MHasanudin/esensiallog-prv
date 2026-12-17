"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";

import { locales, localeNames, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";

function FlagIcon({ locale, className = "h-3.5 w-5" }: { locale: Locale; className?: string }) {
  if (locale === "id") {
    return (
      <svg
        viewBox="0 0 20 14"
        className={`shrink-0 overflow-hidden rounded-[2.5px] shadow-[0_0_0_1px_rgba(0,2,29,0.12)] ${className}`}
        aria-hidden="true"
      >
        <rect width="20" height="7" fill="#E11D2E" />
        <rect y="7" width="20" height="7" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 14"
      className={`shrink-0 overflow-hidden rounded-[2.5px] shadow-[0_0_0_1px_rgba(0,2,29,0.12)] ${className}`}
      aria-hidden="true"
    >
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0L20 14M20 0L0 14" stroke="#FFFFFF" strokeWidth="2.8" />
      <path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4.4" />
      <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.6" />
    </svg>
  );
}

/** Compact language dropdown with vector flags, active locale code, and keyboard/outside-click support. */
export function LocaleSwitcher() {
  const { locale, ui } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onOutsideInteraction(event: MouseEvent | TouchEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onOutsideInteraction);
    document.addEventListener("touchstart", onOutsideInteraction);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideInteraction);
      document.removeEventListener("touchstart", onOutsideInteraction);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function targetPath(next: Locale) {
    const segments = pathname.split("/");
    segments[1] = next;
    return segments.join("/") || `/${next}`;
  }

  return (
    <div ref={rootRef} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={ui.localeSwitcher.label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="locale-menu"
        className={`inline-flex h-10 items-center gap-2 rounded-md border px-3 text-xs font-bold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 ${
          open
            ? "border-brand-blue/40 bg-brand-mist text-brand-navy shadow-xs"
            : "border-brand-line bg-white text-brand-navy hover:border-brand-blue/35 hover:bg-brand-mist/70"
        }`}
      >
        <FlagIcon locale={locale} className="h-3.5 w-[19px]" />
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-navy">
          {locale.toUpperCase()}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-brand-steel transition-transform duration-200 ${
            open ? "rotate-180 text-brand-blue" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id="locale-menu"
          role="menu"
          aria-label={ui.localeSwitcher.label}
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 origin-top-right rounded-xl border border-brand-line bg-white p-1.5 shadow-[0_14px_36px_rgba(0,2,29,0.12)]"
        >
          <div className="px-2.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-steel">
            {ui.localeSwitcher.label}
          </div>
          {locales.map((item) => {
            const active = item === locale;
            return (
              <Link
                key={item}
                href={targetPath(item)}
                hrefLang={item}
                role="menuitem"
                aria-current={active ? "true" : undefined}
                aria-label={`${ui.localeSwitcher.switchTo} ${localeNames[item]}`}
                onClick={() => setOpen(false)}
                className={`mt-0.5 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors first:mt-0 ${
                  active
                    ? "bg-brand-blue/[0.08] text-brand-blue"
                    : "text-[#33415c] hover:bg-brand-mist hover:text-brand-navy"
                }`}
              >
                <FlagIcon locale={item} className="h-3.5 w-5" />
                <span className="flex-1">
                  {item === "en"
                    ? ui.localeSwitcher.english
                    : ui.localeSwitcher.indonesian}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase ${
                    active ? "font-bold text-brand-blue" : "text-brand-steel"
                  }`}
                >
                  {item.toUpperCase()}
                </span>
                {active ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-brand-blue" aria-hidden="true" />
                ) : (
                  <span className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
