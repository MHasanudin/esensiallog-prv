"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Languages } from "lucide-react";

import { locales, localeNames, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";

const localeFlags: Record<Locale, string> = {
  en: "🇬🇧",
  id: "🇮🇩",
};

/** Icon-only language menu that swaps the locale segment of the current path. */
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
        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-brand-line bg-white text-[#5a6b87] transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
      >
        <Languages className="h-4 w-4" aria-hidden="true" />
      </button>

      {open ? (
        <div
          id="locale-menu"
          role="menu"
          aria-label={ui.localeSwitcher.label}
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-44 rounded-lg border border-brand-line bg-white p-1 shadow-xl"
        >
          {locales.map((item) => (
            <Link
              key={item}
              href={targetPath(item)}
              hrefLang={item}
              role="menuitem"
              aria-current={item === locale ? "true" : undefined}
              aria-label={`${ui.localeSwitcher.switchTo} ${localeNames[item]}`}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-[12px] font-semibold transition-colors ${
                item === locale
                  ? "bg-brand-mist text-brand-navy"
                  : "text-[#5a6b87] hover:bg-brand-mist hover:text-brand-blue"
              }`}
            >
              <span aria-hidden="true" className="text-base leading-none">
                {localeFlags[item]}
              </span>
              <span>
                {item === "en"
                  ? ui.localeSwitcher.english
                  : ui.localeSwitcher.indonesian}
              </span>
              {item === locale ? (
                <Check className="ml-auto h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
              ) : null}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
