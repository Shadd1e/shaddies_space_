import { NextResponse } from "next/server";

/**
 * Maintenance switch (docs/STATES.md §1). Set MAINTENANCE_MODE=true in the
 * hosting environment to show /maintenance for every page (503) and pause the
 * APIs. Does nothing otherwise.
 */
export function middleware(request) {
  if (process.env.MAINTENANCE_MODE !== "true") return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname === "/maintenance") return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "We're making improvements. Please try again shortly." },
      { status: 503, headers: { "Retry-After": "600" } },
    );
  }
  const url = request.nextUrl.clone();
  url.pathname = "/maintenance";
  return NextResponse.rewrite(url, { status: 503, headers: { "Retry-After": "600" } });
}

export const config = {
  // Skip static assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|og/|logos/|sw.js|offline.html|.*\\.(?:png|jpg|jpeg|svg|webp|ico|woff2)$).*)"],
};
