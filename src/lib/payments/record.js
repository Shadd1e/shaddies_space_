import "server-only";
import { emailShell, sendBrevoEmail } from "@/lib/email/brevo";
import { createAdminClient } from "@/lib/supabase/admin";

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const formatAmount = (amount, currency = "NGN") =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 0 }).format(Number(amount));

/**
 * Save a verified payment once (keyed by tx_ref). Returns true only the first
 * time, so the confirmation email is sent exactly once no matter whether the
 * success page or the webhook gets here first.
 * Never throws: recording problems are logged, the buyer still sees their receipt.
 */
export async function recordVerifiedPayment(tx, product) {
  try {
    const admin = createAdminClient();
    const { data, error } = await admin
      .from("payments")
      .upsert(
        {
          provider: "flutterwave",
          tx_ref: tx.tx_ref,
          transaction_id: String(tx.id),
          product: product.id,
          amount: Number(tx.amount),
          currency: tx.currency,
          status: "successful",
          customer_email: tx.customer?.email?.toLowerCase() || null,
          customer_name: tx.customer?.name || null,
          paid_at: tx.created_at || new Date().toISOString(),
        },
        { onConflict: "tx_ref", ignoreDuplicates: true },
      )
      .select("id");
    if (error) throw error;
    const isNew = Array.isArray(data) && data.length > 0;
    if (isNew) await sendConfirmation(tx, product);
    return isNew;
  } catch (err) {
    console.error("Payment recording failed:", tx?.tx_ref, err?.message || err);
    return false;
  }
}

async function sendConfirmation(tx, product) {
  const to = tx.customer?.email;
  if (!to || !process.env.BREVO_API_KEY || !process.env.BREVO_SENDER_EMAIL) return;
  const steps = product.nextSteps();
  const html = steps
    .map(
      (s) =>
        `<li style="margin-bottom:14px"><strong>${esc(s.title)}</strong><br><span style="color:#555">${esc(s.text)}</span>${
          s.href ? `<br><a href="${esc(s.href)}">${esc(s.cta)}</a>` : s.fallback ? `<br><span style="color:#555">${esc(s.fallback)}</span>` : ""
        }</li>`,
    )
    .join("");
  const text = steps.map((s) => `- ${s.title}: ${s.text}${s.href ? ` ${s.href}` : ""}`).join("\n");
  const amount = formatAmount(tx.amount, tx.currency);
  try {
    await sendBrevoEmail({
      to,
      subject: `You're in: ${product.name}`,
      htmlContent: emailShell(
        `<h1 style="font-size:24px">Payment confirmed.</h1><p style="line-height:1.7;color:#555">Thanks${tx.customer?.name ? `, ${esc(tx.customer.name)}` : ""}. We received ${esc(amount)} for <strong>${esc(product.name)}</strong> (reference ${esc(tx.tx_ref)}).</p><p style="line-height:1.7;color:#555">Here's what happens next:</p><ol style="padding-left:18px;line-height:1.6">${html}</ol><p style="color:#555">Questions? Reply to this email or write to support@shaddies.space.</p>`,
      ),
      textContent: `Payment confirmed. We received ${amount} for ${product.name} (reference ${tx.tx_ref}).\n\nNext steps:\n${text}\n\nQuestions? support@shaddies.space`,
    });
  } catch (err) {
    console.error("Payment confirmation email failed:", tx.tx_ref, err?.message || err);
  }
}
