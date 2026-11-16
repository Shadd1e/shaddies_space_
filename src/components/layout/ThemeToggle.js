"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun, X } from "lucide-react";

const KEY = "ss-theme"; // the visitor's explicit choice: "light" | "dark"
const HINT_KEY = "ss-theme-hint"; // set once the first-visit hint has been seen

const read = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* private mode: the choice just won't be remembered */
  }
};
const current = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const apply = (t) => {
  document.documentElement.dataset.theme = t;
};

/**
 * Light/dark switch.
 * - Until the visitor chooses, the site follows their device setting (and keeps
 *   following it if they change it).
 * - Their choice is remembered on this device.
 * - First visit: a small hint points the switch out once.
 * The icon and label are chosen with CSS (light: variant) so server and client
 * HTML always match.
 */
export default function ThemeToggle() {
  const [hint, setHint] = useState(null); // null | "light" | "dark" (theme in use when shown)
  const hideTimer = useRef(null);

  const dismissHint = () => {
    write(HINT_KEY, "1");
    setHint(null);
    clearTimeout(hideTimer.current);
  };

  useEffect(() => {
    // Follow the device setting while the visitor hasn't chosen.
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      if (!read(KEY)) apply(mq.matches ? "light" : "dark");
    };
    mq.addEventListener?.("change", onChange);

    // First visit: recommend the switch once, shortly after load.
    let showTimer;
    if (!read(KEY) && !read(HINT_KEY)) {
      showTimer = setTimeout(() => {
        setHint(current());
        hideTimer.current = setTimeout(dismissHint, 12000);
      }, 1500);
    }
    return () => {
      mq.removeEventListener?.("change", onChange);
      clearTimeout(showTimer);
      clearTimeout(hideTimer.current);
    };
  }, []);

  const toggle = () => {
    const next = current() === "light" ? "dark" : "light";
    apply(next);
    write(KEY, next);
    if (hint) dismissHint();
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggle}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-line-strong hover:text-neon"
      >
        {/* Dark theme shows the sun (switch to light); light theme shows the moon. */}
        <Sun size={19} aria-hidden="true" className="light:hidden" />
        <Moon size={19} aria-hidden="true" className="hidden light:block" />
        <span className="sr-only light:hidden">Switch to light mode</span>
        <span className="sr-only hidden light:inline">Switch to dark mode</span>
      </button>

      {hint && (
        <div
          role="status"
          className="absolute right-0 top-[calc(100%+12px)] z-[60] w-[260px] rounded-2xl border border-line-strong bg-surface p-4 text-left shadow-glow"
        >
          <span aria-hidden="true" className="absolute -top-[7px] right-4 h-3 w-3 rotate-45 border-l border-t border-line-strong bg-surface" />
          <div className="flex items-start gap-3">
            <p className="text-sm leading-snug text-body">
              We matched your device&rsquo;s <strong className="text-ink">{hint} mode</strong>. Prefer{" "}
              {hint === "light" ? "dark" : "light"}? Tap this button anytime to switch.
            </p>
            <button
              type="button"
              onClick={dismissHint}
              className="-mr-2 -mt-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted hover:text-ink"
            >
              <X size={16} aria-hidden="true" />
              <span className="sr-only">Dismiss tip</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
