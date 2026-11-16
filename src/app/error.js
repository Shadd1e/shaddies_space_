"use client";

import { useEffect } from "react";
import StatePage from "@/components/StatePage";

// docs/STATES.md §1: unexpected render or server error. No technical details shown.
export default function Error({ error, reset }) {
  useEffect(() => {
    // Lands in the server/browser logs (Vercel). Users never see it.
    console.error("Page error:", error?.digest || "", error?.message || error);
  }, [error]);

  return (
    <StatePage
      title="Something broke on our side."
      text="It's not you, and nothing you entered was lost. Try again, or head back home."
      actions={[
        { label: "Try again", onClick: () => reset() },
        { label: "Go home", href: "/" },
      ]}
    />
  );
}
