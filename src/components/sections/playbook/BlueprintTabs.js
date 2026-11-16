"use client";

import { useRef, useState } from "react";
import { cx } from "@/components/ui";

/**
 * Tool categories as accessible tabs (role=tablist, arrow keys / Home / End).
 * categories: [{ id, category, tools: [] }]
 */
export default function BlueprintTabs({ categories }) {
  const [active, setActive] = useState(categories[0]?.id);
  const tabs = useRef({});

  const focusTab = (index) => {
    const c = categories[(index + categories.length) % categories.length];
    setActive(c.id);
    tabs.current[c.id]?.focus();
  };

  const onKeyDown = (e, index) => {
    const keys = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: categories.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      focusTab(keys[e.key]);
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="Blueprint tool categories" className="mb-6 flex flex-wrap gap-2.5">
        {categories.map((c, i) => {
          const on = c.id === active;
          return (
            <button
              key={c.id}
              ref={(el) => (tabs.current[c.id] = el)}
              id={`tab-${c.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`panel-${c.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(c.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cx(
                "min-h-[44px] rounded-full border px-5 py-2.5 text-[15px] transition-colors",
                on ? "border-neon bg-neon font-bold text-bg" : "border-neon/40 font-semibold text-ink hover:border-neon",
              )}
            >
              {c.category}
            </button>
          );
        })}
      </div>
      {categories.map((c) => (
        <div
          key={c.id}
          id={`panel-${c.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${c.id}`}
          hidden={c.id !== active}
          tabIndex={0}
          className="rounded-card border border-line bg-surface p-7"
        >
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {c.tools.map((tool) => (
              <li key={tool} className="flex gap-3 text-[15px] leading-normal text-body">
                <span aria-hidden="true" className="text-neon">✓</span>
                {tool}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs text-muted">A sample from this category. All 100 tools come with the Blueprint.</p>
        </div>
      ))}
    </div>
  );
}
