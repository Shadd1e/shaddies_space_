import { AUTH_COOKIE_DOMAIN } from "@/config/site";
import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

export async function middleware(request) {
  // Cookie-authenticated course mutations must originate from this site.
  if (request.nextUrl.pathname.startsWith("/api/automatex/") && !["GET", "HEAD", "OPTIONS"].includes(request.method)) {
    const origin = request.headers.get("origin");
    const fetchSite = request.headers.get("sec-fetch-site");
    if (fetchSite === "cross-site") return new NextResponse("Forbidden", { status: 403 });
    if (origin) {
      try {
        if (new URL(origin).origin !== request.nextUrl.origin) return new NextResponse("Forbidden", { status: 403 });
      } catch {
        return new NextResponse("Forbidden", { status: 403 });
      }
    }
  }
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    ...(AUTH_COOKIE_DOMAIN ? { cookieOptions: { domain: AUTH_COOKIE_DOMAIN } } : {}),
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Refresh/validate the session cookie before protected course routes use it.
  await supabase.auth.getUser();
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
