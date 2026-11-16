import "server-only";
import { randomBytes, timingSafeEqual } from "node:crypto";

const API = "https://api.flutterwave.com/v3";

export const flutterwaveConfigured = () => Boolean(process.env.FLW_SECRET_KEY);

async function flw(path, init = {}) {
  const key = process.env.FLW_SECRET_KEY;
  if (!key) throw new Error("Flutterwave is not configured.");
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...(init.headers || {}) },
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.status !== "success") {
    const err = new Error(`Flutterwave ${path} failed (${response.status}): ${String(data.message || "").slice(0, 200)}`);
    err.status = response.status;
    err.notFound = response.status === 404 || /no transaction/i.test(String(data.message || ""));
    throw err;
  }
  return data.data;
}

// Unguessable reference: SS-<product code>-<timestamp>-<random>
export const newTxRef = (code) => `SS-${code}-${Date.now().toString(36)}-${randomBytes(6).toString("hex")}`.toUpperCase();

/** Flutterwave Standard: returns the hosted payment link. */
export async function createPaymentLink({ txRef, product, customer, redirectUrl }) {
  const data = await flw("/payments", {
    method: "POST",
    body: JSON.stringify({
      tx_ref: txRef,
      amount: product.amount,
      currency: product.currency,
      redirect_url: redirectUrl,
      customer: { email: customer.email, name: customer.name },
      customizations: { title: "Shaddies.Space", description: product.name },
      meta: { product: product.id },
    }),
  });
  return data.link;
}

/** Look a transaction up by id (preferred) or by our tx_ref. */
export async function fetchTransaction({ transactionId, txRef }) {
  if (transactionId && /^\d+$/.test(String(transactionId))) {
    return flw(`/transactions/${transactionId}/verify`);
  }
  if (txRef) return flw(`/transactions/verify_by_reference?tx_ref=${encodeURIComponent(txRef)}`);
  throw new Error("No transaction reference supplied.");
}

/**
 * A payment counts only if Flutterwave says it succeeded, for the reference we
 * issued, in the right currency, for at least the product's price.
 */
export function isValidPayment(tx, { txRef, product }) {
  return (
    tx &&
    tx.status === "successful" &&
    (!txRef || tx.tx_ref === txRef) &&
    tx.currency === product.currency &&
    Number(tx.amount) >= product.amount
  );
}

/** Webhook check: the `verif-hash` header must equal our secret hash. */
export function validWebhookSignature(header) {
  const secret = process.env.FLW_WEBHOOK_HASH;
  if (!secret || typeof header !== "string") return false;
  const a = Buffer.from(header);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}
