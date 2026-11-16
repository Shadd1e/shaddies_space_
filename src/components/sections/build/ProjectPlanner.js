"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, LoaderCircle, RotateCcw, Send, Sparkles } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { errorClass, fieldClass, labelClass } from "./fields";

export const PLANNER_STEPS = [
  { key: "idea", label: "Idea", title: "Start with the idea", prompt: "What are you thinking of building?", placeholder: "Describe the idea in your own words. It does not need to be fully formed.", type: "textarea" },
  { key: "problem", label: "Problem", title: "The problem behind it", prompt: "What problem should this solve?", placeholder: "What is frustrating, slow, expensive or currently difficult?", type: "textarea" },
  { key: "audience", label: "Who it's for", title: "Who is it for?", prompt: "Who would use or benefit from it?", placeholder: "Customers, staff, a community, your own team…", type: "text" },
  { key: "outcome", label: "Outcome", title: "The outcome you want", prompt: "What would success look like?", placeholder: "What should become easier, faster or possible?", type: "textarea" },
  { key: "constraints", label: "Constraints", title: "Anything else to consider?", prompt: "Share any tools, budget, timing or constraints you already know.", placeholder: "Optional: existing tools, integrations, deadline, budget, or what you are unsure about.", type: "textarea", optional: true },
];

const empty = Object.fromEntries(PLANNER_STEPS.map((s) => [s.key, ""]));

/**
 * Five-step idea explorer. `onUse(answers, brief)` hands the answers (and the
 * generated brief, if any) to the enquiry form, so there is one flow.
 */
export default function ProjectPlanner({ onUse }) {
  const [answers, setAnswers] = useState(empty);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const current = PLANNER_STEPS[step];
  const last = step === PLANNER_STEPS.length - 1;
  const update = (value) => setAnswers((prev) => ({ ...prev, [current.key]: value }));
  const canContinue = current.optional || answers[current.key].trim().length >= 8;

  async function generate() {
    setLoading(true);
    setError("");
    setResult("");
    try {
      const response = await fetch("/api/project-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The project outline could not be generated. Please try again.");
      setResult(data.result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const reset = () => {
    setAnswers(empty);
    setResult("");
    setError("");
    setStep(0);
  };

  if (result) {
    return (
      <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon/15 text-neon">
            <Sparkles size={19} aria-hidden="true" />
          </span>
          <div>
            <Eyebrow className="mb-1">Your first-pass project brief</Eyebrow>
            <h3 className="font-semibold">A place to start.</h3>
          </div>
        </div>
        <div className="whitespace-pre-wrap text-sm leading-7 text-ink">{result}</div>
        <div className="mt-7 rounded-xl bg-bg-2 p-5">
          <p className="mb-1 font-semibold text-ink">Want to take this further?</p>
          <p className="mb-4 text-sm text-soft">
            This is an early exploration, not a final specification or estimate. Send it over and we&rsquo;ll work out what
            it would take to build properly.
          </p>
          <Button onClick={() => onUse(answers, result)}>
            Use this in my enquiry <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
        <button type="button" onClick={reset} className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover:text-ink">
          <RotateCcw size={14} aria-hidden="true" /> Start another idea
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <Eyebrow className="mb-1">Project idea explorer</Eyebrow>
          <h3 className="text-xl font-semibold">{current.title}</h3>
        </div>
        <span className="shrink-0 font-mono text-xs text-muted">
          {String(step + 1).padStart(2, "0")} / {String(PLANNER_STEPS.length).padStart(2, "0")}
        </span>
      </div>
      <div
        className="mb-8 grid grid-cols-5 gap-1.5"
        role="progressbar"
        aria-label="Explorer progress"
        aria-valuemin={1}
        aria-valuemax={PLANNER_STEPS.length}
        aria-valuenow={step + 1}
      >
        {PLANNER_STEPS.map((s, i) => (
          <span key={s.key} className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-neon" : "bg-bg-2"}`} />
        ))}
      </div>

      <label className={labelClass} htmlFor={`planner-${current.key}`}>
        {current.prompt}
      </label>
      {current.type === "textarea" ? (
        <textarea
          id={`planner-${current.key}`}
          className={`${fieldClass} min-h-36 resize-y`}
          value={answers[current.key]}
          onChange={(e) => update(e.target.value)}
          placeholder={current.placeholder}
        />
      ) : (
        <input
          id={`planner-${current.key}`}
          className={fieldClass}
          value={answers[current.key]}
          onChange={(e) => update(e.target.value)}
          placeholder={current.placeholder}
        />
      )}
      <p className="mt-3 text-xs text-muted">
        {current.optional ? "You can leave this blank." : "A few honest sentences are enough. You can refine the idea later."}
      </p>
      {error && (
        <p role="alert" className={`mt-4 ${errorClass}`}>
          {error} You can still send your answers below.
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          <ArrowLeft size={16} aria-hidden="true" /> Back
        </Button>
        {!last ? (
          <Button disabled={!canContinue} onClick={() => setStep((s) => s + 1)}>
            Continue <ArrowRight size={16} aria-hidden="true" />
          </Button>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" disabled={!canContinue} onClick={() => onUse(answers, "")}>
              <Send size={16} aria-hidden="true" /> Send as my enquiry
            </Button>
            <Button disabled={!canContinue || loading} onClick={generate}>
              {loading ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Thinking…
                </>
              ) : (
                <>
                  <Sparkles size={16} aria-hidden="true" /> Explore my idea
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
