import { describe, expect, it } from "vitest";

import { defaultLocale, isLocale, localeHref } from "@/i18n/config";

describe("locale config", () => {
  it("uses English as the default locale", () => {
    expect(defaultLocale).toBe("en");
  });

  it("recognizes only supported locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("id")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("prefixes internal paths with the locale", () => {
    expect(localeHref("en")).toBe("/en");
    expect(localeHref("id", "/tracking")).toBe("/id/tracking");
    expect(localeHref("en", "/#faq")).toBe("/en/#faq");
  });
});
