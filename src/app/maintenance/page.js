import StatePage from "@/components/StatePage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Back shortly",
  robots: { index: false },
};

// docs/STATES.md §1. Shown for every page while MAINTENANCE_MODE=true (see src/middleware.js).
// Optional MAINTENANCE_UNTIL, e.g. "around 3pm WAT", adds the expected time.
export default function MaintenancePage() {
  const until = process.env.MAINTENANCE_UNTIL;
  return (
    <StatePage
      eyebrow="Maintenance"
      title="We're making improvements."
      text={until ? `We'll be back ${until}. Thanks for your patience.` : "We'll be back shortly. Thanks for your patience."}
    />
  );
}
