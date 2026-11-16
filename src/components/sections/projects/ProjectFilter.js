"use client";

import { useEffect, useState } from "react";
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

/**
 * Reads ?filter= after mount and writes it back with history.replaceState.
 * (useSearchParams would make Next.js drop the prerendered HTML and re-render
 * the page in the browser, which delays the largest paint.)
 */
export default function ProjectFilter(props) {
  const [active, setActive] = useState("all");

  useEffect(() => {
    const sync = () => setActive(valid(new URLSearchParams(window.location.search).get("filter")));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const onPick = (id) => {
    setActive(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("filter");
    else url.searchParams.set("filter", id);
    window.history.replaceState(window.history.state, "", url);
  };

  return <ProjectsLayout {...props} active={active} onPick={onPick} />;
}
