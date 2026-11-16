import { AUTH_COOKIE_DOMAIN } from "@/config/site";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    ...(AUTH_COOKIE_DOMAIN ? { cookieOptions: { domain: AUTH_COOKIE_DOMAIN } } : {}),
    cookies: {
      getAll() { return cookieStore.getAll(); },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch (_) {
          // Server Components cannot write cookies; middleware refreshes the session.
        }
      },
    },
  });
}
