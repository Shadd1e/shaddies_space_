import StatePage from "@/components/StatePage";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

// docs/STATES.md §1: wrong or old URL with no redirect.
export default function NotFound() {
  return (
    <StatePage
      eyebrow="404"
      title="This page drifted out of orbit."
      text="The link may be old, or the page has moved. Everything else is still here."
      actions={[
        { label: "Go home", href: "/" },
        { label: "Learn", href: "/learn" },
        { label: "Projects", href: "/projects" },
      ]}
    />
  );
}
