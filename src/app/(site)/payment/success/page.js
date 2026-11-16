import { CheckCircle2, CircleAlert } from "lucide-react";
import { Button, Card, Eyebrow, Section } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { fetchTransaction, flutterwaveConfigured, isValidPayment } from "@/lib/payments/flutterwave";
import { productFromTxRef } from "@/lib/payments/products";
import { formatAmount, recordVerifiedPayment } from "@/lib/payments/record";
import { simulated } from "@/lib/simulate";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Payment",
  robots: { index: false, follow: false },
};

const param = (v) => (Array.isArray(v) ? v[0] : v) || "";

/**
 * Verifies the payment with Flutterwave on the server. Never trusts the URL's
 * status, and never shows "success" before the server confirms (STATES.md §5).
 */
async function verify(searchParams) {
  const txRef = param(searchParams.tx_ref) || param(searchParams.reference);
  const transactionId = param(searchParams.transaction_id);
  const status = param(searchParams.status);

  if (!txRef && !transactionId) return { state: "missing" };
  if (status === "cancelled") return { state: "cancelled", txRef };
  if (!flutterwaveConfigured() || simulated("payment")) return { state: "unverified", txRef };

  // Our own checkouts carry an SS-<product>- reference. Anything else is an older
  // Flutterwave payment link (before this site's checkout existed).
  const product = productFromTxRef(txRef);
  if (!product && !transactionId) return { state: "unknown", txRef };

  try {
    const tx = await fetchTransaction({ transactionId, txRef });
    if (tx?.status === "pending") return { state: "pending", txRef: tx.tx_ref || txRef };
    if (tx?.status === "failed" || tx?.status === "cancelled") return { state: "failed", txRef: tx.tx_ref || txRef };
    if (!product) {
      return tx?.status === "successful" ? { state: "legacy", tx } : { state: "unverified", txRef };
    }
    if (!isValidPayment(tx, { txRef, product })) return { state: "unverified", txRef };
    await recordVerifiedPayment(tx, product);
    return { state: "paid", tx, product };
  } catch (err) {
    console.error("Payment verification failed:", txRef, err?.message || err);
    return { state: err?.notFound ? "unknown" : "unverified", txRef };
  }
}

// docs/STATES.md §5 + §6: short heading, one sentence, say whether money/work is safe.
const messages = {
  missing: {
    title: "No payment to check here.",
    text: "This page confirms payments after checkout. If you've just paid, check your email for a confirmation, or get in touch and we'll look it up.",
  },
  cancelled: {
    title: "Your payment was cancelled.",
    text: "No money was taken. You can try again whenever you're ready.",
    retry: true,
  },
  failed: {
    title: "Your payment didn't go through.",
    text: "No money was taken. You can try again, or use a different card or bank.",
    retry: true,
  },
  pending: {
    title: "Your payment is still processing.",
    text: "Bank transfers can take a little while. We'll email you as soon as it's confirmed, so there's no need to pay again.",
  },
  unknown: {
    title: "We couldn't find that payment.",
    text: "If you were charged, send us the reference below and we'll sort it out quickly.",
  },
  unverified: {
    title: "We couldn't confirm this yet.",
    text: "Sometimes a payment takes a few minutes to clear. Refresh this page shortly. If you were charged and it still doesn't confirm, send us the reference below.",
  },
};

// Plan §7.8: generic confirmation for every product.
export default async function PaymentSuccessPage({ searchParams }) {
  const result = await verify(searchParams);

  if (result.state === "legacy") {
    const { tx } = result;
    return (
      <Section tone="stars" labelledBy="pay-h">
        <Card featured className="mx-auto flex max-w-[640px] flex-col items-start gap-5">
          <CheckCircle2 size={36} className="text-neon" aria-hidden="true" />
          <Eyebrow className="mb-0">Payment received</Eyebrow>
          <h1 id="pay-h" className="text-[clamp(28px,3.4vw,40px)] font-bold leading-tight tracking-[-0.02em]">
            Thank you, your payment went through.
          </h1>
          <p className="text-base leading-relaxed text-body">
            We received {formatAmount(tx.amount, tx.currency)}. We&rsquo;ll be in touch by email with your next steps. If you
            don&rsquo;t hear from us within a day, send us the reference below.
          </p>
          <p className="font-mono text-xs text-muted">
            Reference: <span className="text-ink">{tx.tx_ref}</span>
          </p>
          <Button href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Payment ${tx.tx_ref}`)}`}>
            Email {siteConfig.email}
          </Button>
        </Card>
      </Section>
    );
  }

  if (result.state !== "paid") {
    const m = messages[result.state];
    return (
      <Section tone="stars" labelledBy="pay-h">
        <Card className="mx-auto flex max-w-[640px] flex-col items-start gap-5">
          <CircleAlert size={36} className="text-neon" aria-hidden="true" />
          <h1 id="pay-h" className="text-[clamp(28px,3.4vw,40px)] font-bold leading-tight tracking-[-0.02em]">
            {m.title}
          </h1>
          <p className="text-base leading-relaxed text-body">{m.text}</p>
          {result.txRef && (
            <p className="font-mono text-xs text-muted">
              Reference: <span className="text-ink">{result.txRef}</span>
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            {m.retry && <Button href="/learn/automation-playbook#join">Try again</Button>}
            <Button
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Payment ${result.txRef || ""}`.trim())}`}
              variant={m.retry ? "outline" : "primary"}
            >
              Email {siteConfig.email}
            </Button>
            {!m.retry && (
              <Button href="/learn/automation-playbook" variant="outline">
                Back to the Playbook
              </Button>
            )}
          </div>
        </Card>
      </Section>
    );
  }

  const { tx, product } = result;
  const steps = product.nextSteps();

  return (
    <Section tone="stars" labelledBy="pay-h">
      <div className="mx-auto max-w-[760px]">
        <Card featured className="mb-8 flex flex-col items-start gap-5">
          <CheckCircle2 size={40} className="text-neon" aria-hidden="true" />
          <Eyebrow className="mb-0">Payment confirmed</Eyebrow>
          <h1 id="pay-h" className="text-[clamp(30px,3.8vw,46px)] font-bold leading-tight tracking-[-0.02em]">
            You&rsquo;re in{tx.customer?.name ? `, ${tx.customer.name.split(" ")[0]}` : ""}.
          </h1>
          <dl className="grid w-full gap-4 border-t border-line pt-5 sm:grid-cols-3">
            <div>
              <dt className="mb-1 font-mono text-[11px] tracking-[0.14em] text-muted">BOUGHT</dt>
              <dd className="font-semibold text-ink">{product.name}</dd>
            </div>
            <div>
              <dt className="mb-1 font-mono text-[11px] tracking-[0.14em] text-muted">AMOUNT</dt>
              <dd className="font-semibold text-ink">{formatAmount(tx.amount, tx.currency)}</dd>
            </div>
            <div>
              <dt className="mb-1 font-mono text-[11px] tracking-[0.14em] text-muted">REFERENCE</dt>
              <dd className="break-all font-mono text-sm text-ink">{tx.tx_ref}</dd>
            </div>
          </dl>
          {tx.customer?.email && (
            <p className="text-sm text-muted">
              A confirmation is on its way to <span className="text-ink">{tx.customer.email}</span>.
            </p>
          )}
        </Card>

        <h2 className="mb-5 text-2xl font-bold">What happens next</h2>
        <ol className="flex flex-col gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-5 rounded-card border border-line bg-surface p-6">
              <span className="font-mono text-sm text-neon">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-1 flex-col gap-2">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-soft">{s.text}</p>
                {s.href ? (
                  <Button href={s.href} className="mt-1 self-start">
                    {s.cta}
                  </Button>
                ) : (
                  s.fallback && <p className="text-sm text-muted">{s.fallback}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-muted">
          Questions? Email <a href={`mailto:${siteConfig.email}`} className="font-semibold">{siteConfig.email}</a>.
        </p>
      </div>
    </Section>
  );
}
