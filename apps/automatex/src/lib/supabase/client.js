import { AUTH_COOKIE_DOMAIN } from "@/config/site";
import { createBrowserClient } from "@supabase/ssr";

let client;
export function createClient() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error("Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  }
  if (!client) client = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    AUTH_COOKIE_DOMAIN ? { cookieOptions: { domain: AUTH_COOKIE_DOMAIN } } : undefined,
  );
  return client;
}
