import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { createPaymentLink, flutterwaveConfigured, newTxRef } from "@/lib/payments/flutterwave";
import { getProduct } from "@/lib/payments/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Same-origin browser requests only.
function sameOrigin(request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/**
 * POST { product, name, email } → { url } (Flutterwave hosted checkout).
 * The amount always comes from the server-side product list.
 */
export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: "Forbidden." }, 403);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  if (typeof body?.website === "string" && body.website.trim()) return json({ error: "Invalid request." }, 400);

  const product = getProduct(body?.product);
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 100) : "";
  const email = typeof body?.email === "string" ? body.email.trim().slice(0, 254).toLowerCase() : "";
  if (!product) return json({ error: "That product isn't available." }, 400);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return json({ error: "Please enter your name and a valid email address." }, 400);

  if (!flutterwaveConfigured()) {
    return json({ error: `Online checkout isn't switched on yet. Email ${siteConfig.email} to reserve your seat.` }, 503);
  }

  try {
    const txRef = newTxRef(product.code);
    const origin = (process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
    const url = await createPaymentLink({
      txRef,
      product,
      customer: { name, email },
      redirectUrl: `${origin}/payment/success?provider=flutterwave`,
    });
    return json({ url });
  } catch (err) {
    console.error("Checkout init failed:", err?.message || err);
    return json({ error: `We couldn't start the payment. Please try again, or email ${siteConfig.email}.` }, 502);
  }
}
