// middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import getRewritePath from "@utils/get-rewrite-path";
import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { routing } from "./i18n/routing";

const redirectMap = {
  "tickets.ugcomedy.com": "/b/Underground",
  "tickets.hecklers.ca": "/b/hecklers",
  "tickets.ok-dope.com": "/b/ok-dope",
  "tickets.thecomedyshack.com": "/b/thecomedyshack",
  "tickets.comedyinn.com": "/e/jan2025a",
};

export function middleware(request: NextRequest) {
  const pathname = getPathnameWithLocale(request);

  if (request.nextUrl.pathname.endsWith("/manage-gift-cards-by-order")) {
    const segments = request.nextUrl.pathname.split("/");
    const orderId = segments[segments.length - 2];
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/store/gift-card/order/${orderId}`,
      301,
    );
  }

  let hostname = request.headers.get("host");
  // Handle /e/ and /x/ paths with
  if (
    (request.nextUrl.pathname.startsWith("/e/") ||
      request.nextUrl.pathname.startsWith("/x/") ||
      request.nextUrl.pathname.startsWith("/v/") ||
      request.nextUrl.pathname.startsWith("/b/") ||
      (request.nextUrl.pathname == "/" &&
        (hostname === process.env.NEXT_PUBLIC_ROOT_DOMAIN ||
          hostname === "n.jumpcomedy.com"))) &&
    request.nextUrl.searchParams.get("live_view_redirect") !== "true"
  ) {
    // Remove locale prefix for the redirect
    const newUrl = new URL(
      `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}${request.nextUrl.pathname}`,
    );
    // Copy all search params except live_view_redirect
    request.nextUrl.searchParams.forEach((value, key) => {
      if (key !== "live_view_redirect") {
        newUrl.searchParams.set(key, value);
      }
    });
    return NextResponse.redirect(newUrl);
  }

  if (
    hostname &&
    redirectMap[hostname as keyof typeof redirectMap] &&
    request.nextUrl.pathname === "/"
  ) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}${redirectMap[hostname as keyof typeof redirectMap]}`,
      301,
    );
  }

  // Clone the request headers so that we don't modify the original headers object
  const requestHeaders = new Headers(request.headers);

  // Check if the hosting platform provides the client's IP address and store it in a variable
  const ip = request.ip || "";

  // Add the client's IP address to the request headers using the 'x-forwarded-for' field
  requestHeaders.set("x-forwarded-for", ip);

  if (!hostname) {
    hostname = process.env.NEXT_PUBLIC_ROOT_DOMAIN as string;
  }
  const searchParams = request.nextUrl.searchParams.toString();
  // Get the pathname of the request (e.g. /, /about, /blog/first-post)
  const path = `${pathname}${
    searchParams.length > 0 ? `?${searchParams}` : ""
  }`;
  const rewritePath = getRewritePath(
    process.env.NEXT_PUBLIC_ROOT_DOMAIN as string,
    hostname,
    path,
  );
  console.log("Rewrite path ", rewritePath);
  return NextResponse.rewrite(new URL(rewritePath, request.url), {
    request: {
      headers: requestHeaders,
    },
  });
}

function getPathnameWithLocale(request: NextRequest) {
  const cookie_locale = request.cookies.get("locale")?.value as any;
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });
  let languages = new Negotiator({ headers }).languages();
  let locales = routing.locales;
  let locale = routing.defaultLocale;
  try {
    locale = cookie_locale ? cookie_locale : match(languages, locales, locale);
  } catch (e: any) {
    console.log("Could not get locale info so using default");
  }
  const url = request.nextUrl;
  let pathname = url.pathname;
  const pathnameHasLocale = locales.some(
    (locale: string) =>
      pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );
  if (!pathnameHasLocale) {
    pathname = `/${locale}${pathname}`;
  }
  return pathname;
}

export const config = {
  matcher: [
    /*
     * Match all paths except for:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. /_static (inside /public)
     * 4. all root files inside /public (e.g. /favicon.ico)
     */
    "/((?!api/|_next/|_static/|domains|components|_vercel|[\\w-]+\\.\\w+).*)",
  ],
};
