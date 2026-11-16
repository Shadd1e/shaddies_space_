// docs/STATES.md §7: force failures to test error states.
// SIMULATE_FAILURES=submit,payment (comma list). Ignored in production.
export function simulated(kind) {
  if (process.env.VERCEL_ENV === "production") return false;
  return (process.env.SIMULATE_FAILURES || "").split(",").map((s) => s.trim()).includes(kind);
}
