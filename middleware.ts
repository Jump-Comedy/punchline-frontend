// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import getRewritePath from "@utils/get-rewrite-path";

export function middleware(request: NextRequest) {
  // Clone the request headers so that we don't modify the original headers object
  const requestHeaders = new Headers(request.headers);

  // Check if the hosting platform provides the client's IP address and store it in a variable
  const ip = request.ip || "";

  // Add the client's IP address to the request headers using the 'x-forwarded-for' field
  requestHeaders.set("x-forwarded-for", ip);
  let hostname = request.headers.get("host");
  if (!hostname) {
    hostname = process.env.NEXT_PUBLIC_ROOT_DOMAIN as string;
  }
  const url = request.nextUrl;
  const searchParams = request.nextUrl.searchParams.toString();
  // Get the pathname of the request (e.g. /, /about, /blog/first-post)
  const path = `${url.pathname}${
    searchParams.length > 0 ? `?${searchParams}` : ""
  }`;
  const rewritePath = getRewritePath(
    process.env.NEXT_PUBLIC_ROOT_DOMAIN as string,
    hostname,
    path,
  );
  return NextResponse.rewrite(new URL(rewritePath, request.url), {
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    /*
     * Match all paths except for:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. /admin
     * 4. /_static (inside /public)
     * 5. all root files inside /public (e.g. /favicon.ico)
     */
    "/((?!api/|_next/|admin|_static/|domains|_vercel|[\\w-]+\\.\\w+).*)",
  ],
};
