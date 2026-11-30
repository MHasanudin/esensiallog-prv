"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

import { localeHref, type Locale } from "@/i18n/config";
import { getUiDictionary, type UiDictionary } from "@/i18n/ui";

interface I18nValue {
  locale: Locale;
  ui: UiDictionary;
  href: (path?: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const value = useMemo<I18nValue>(
    () => ({
      locale,
      ui: getUiDictionary(locale),
      href: (path = "/") => localeHref(locale, path),
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used inside an I18nProvider");
  }
  return value;
}
