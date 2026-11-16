"use client";

import { useRef } from "react";
import { Container } from "@/components/ui";
import ProjectEnquiryForm from "./ProjectEnquiryForm";
import ProjectPlanner, { PLANNER_STEPS } from "./ProjectPlanner";

// Planner answers (+ brief) → the enquiry's "details" text.
function toDetails(answers, brief) {
  const lines = PLANNER_STEPS.filter((s) => answers[s.key]?.trim()).map((s) => `${s.label}: ${answers[s.key].trim()}`);
  if (brief) lines.push("", "First-pass brief from the explorer:", brief.trim());
  return lines.join("\n\n");
}

/**
 * One flow: the idea explorer and the enquiry form share state, so the
 * planner's answers pre-fill the form instead of being a second, separate form.
 * plannerIntro / enquiryIntro are the server-rendered left columns.
 */
export default function BuildFlow({ plannerIntro, enquiryIntro }) {
  const formRef = useRef(null);

  const handleUse = (answers, brief) => {
    const firstLine = answers.idea.trim().split("\n")[0];
    formRef.current?.prefill({ project: firstLine, details: toDetails(answers, brief) });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("project-enquiry")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      <section id="plan-an-idea" aria-labelledby="plan-h" className="scroll-mt-20 bg-bg">
        <Container className="grid items-start gap-10 py-20 md:py-24 lg:grid-cols-[.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28">{plannerIntro}</div>
          <ProjectPlanner onUse={handleUse} />
        </Container>
      </section>
      <section id="project-enquiry" aria-labelledby="enquiry-h" className="scroll-mt-20 border-t border-line bg-bg-2">
        <Container className="grid items-start gap-12 py-20 md:py-24 lg:grid-cols-[.85fr_1.15fr]">
          <div>{enquiryIntro}</div>
          <ProjectEnquiryForm ref={formRef} />
        </Container>
      </section>
    </>
  );
}
