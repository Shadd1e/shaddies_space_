import { NextResponse } from "next/server";
import { fetchTransaction, isValidPayment, validWebhookSignature } from "@/lib/payments/flutterwave";
import { productFromTxRef } from "@/lib/payments/products";
import { recordVerifiedPayment } from "@/lib/payments/record";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Flutterwave webhook (set the URL and secret hash in the Flutterwave dashboard).
 * The payload is never trusted on its own: we re-fetch the transaction from the
 * API and only record it if it really succeeded for the right amount.
 */
export async function POST(request) {
  if (!validWebhookSignature(request.headers.get("verif-hash"))) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  let event;
  try {
    event = await request.json();
  } catch {
    return new NextResponse("Bad request", { status: 400 });
  }

  const data = event?.data;
  if (event?.event !== "charge.completed" || !data?.id || !data?.tx_ref) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const product = productFromTxRef(data.tx_ref);
  if (!product) return NextResponse.json({ ok: true, ignored: true });

  try {
    const tx = await fetchTransaction({ transactionId: data.id });
    if (isValidPayment(tx, { txRef: data.tx_ref, product })) {
      await recordVerifiedPayment(tx, product);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Flutterwave webhook verification failed:", data.tx_ref, err?.message || err);
    // 500 so Flutterwave retries later.
    return new NextResponse("Verification failed", { status: 500 });
  }
}
