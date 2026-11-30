import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

/** Pick the first supported language from the browser's Accept-Language header. */
function getPreferredLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";

  for (const part of header.split(",")) {
    const tag = part.split(";")[0]?.trim().toLowerCase() ?? "";
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    // Forward the active locale so global-not-found can localize unmatched paths.
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", firstSegment);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const locale = getPreferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Pages only: skip _next internals, assets and the SEO route handlers.
    `/((?!api|_next|_vercel|images|fonts|robots\\.txt|sitemap\\.xml|favicon\\.ico|.*\\..*).*)`,
  ],
};
