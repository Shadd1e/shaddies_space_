"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Container, cx } from "@/components/ui";

export const FILTERS = [
  { id: "all", label: "All work" },
  { id: "ventures", label: "Ventures" },
  { id: "client", label: "Client work" },
];

const valid = (v) => (FILTERS.some((f) => f.id === v) ? v : "all");

export function FilterPills({ active = "all", onPick }) {
  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2.5">
      {FILTERS.map((f) => {
        const on = active === f.id;
        return (
          <button
            key={f.id}
            type="button"
            aria-pressed={on}
            onClick={onPick ? () => onPick(f.id) : undefined}
            className={cx(
              "min-h-[44px] rounded-full border px-5 py-3 text-[15px] transition-colors",
              on ? "border-neon bg-neon font-bold text-bg" : "border-neon/40 font-semibold text-ink hover:border-neon",
            )}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Page header (intro + filter pills) followed by the two server-rendered sections.
 * The choice lives in the URL (?filter=ventures|client) so it can be shared.
 */
export function ProjectsLayout({ intro, ventures, client, active = "all", onPick }) {
  return (
    <>
      <header className="bg-bg bg-stars">
        <Container className="pb-16 pt-20 md:pt-[104px]">
          {intro}
          <FilterPills active={active} onPick={onPick} />
        </Container>
      </header>
      <div hidden={active === "client"}>{ventures}</div>
      <div hidden={active === "ventures"}>{client}</div>
    </>
  );
}

export default function ProjectFilter(props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const active = valid(params.get("filter"));

  const onPick = (id) => {
    router.replace(id === "all" ? pathname : `${pathname}?filter=${id}`, { scroll: false });
  };

  return <ProjectsLayout {...props} active={active} onPick={onPick} />;
}
