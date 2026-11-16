import { LoaderCircle } from "lucide-react";
import { Card, Section } from "@/components/ui";

// docs/STATES.md §5: shown while the server checks the payment with Flutterwave.
export default function VerifyingPayment() {
  return (
    <Section tone="stars" labelledBy="pay-h">
      <Card className="mx-auto flex max-w-[640px] flex-col items-start gap-5" aria-busy="true">
        <LoaderCircle size={36} className="animate-spin text-neon motion-reduce:animate-none" aria-hidden="true" />
        <h1 id="pay-h" className="text-[clamp(28px,3.4vw,40px)] font-bold leading-tight tracking-[-0.02em]">
          Confirming your payment…
        </h1>
        <p className="text-base leading-relaxed text-body" role="status">
          This usually takes a few seconds. Please keep this page open.
        </p>
      </Card>
    </Section>
  );
}
