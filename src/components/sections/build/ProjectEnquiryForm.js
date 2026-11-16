"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Button, Eyebrow } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { errorClass, fieldClass, labelClass } from "./fields";

const empty = { name: "", email: "", project: "", details: "", contactMethod: "email", phone: "", website: "" };
const SLOW_MS = 10000;

// Inline validation (docs/STATES.md §5: field errors inline, never only a banner).
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please tell us your name.";
  if (!form.email.trim()) errors.email = "Please add your email address.";
  else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "That email address doesn't look right.";
  if (!form.project.trim()) errors.project = "Give the project a short name or description.";
  if (form.details.trim().length < 20) errors.details = "A few more words, please (at least 20 characters).";
  if (form.contactMethod === "whatsapp" && !form.phone.trim()) errors.phone = "Add your WhatsApp number, including the country code.";
  return errors;
}

const ORDER = ["name", "email", "project", "details", "phone"];

/**
 * Enquiry form → POST /api/project-inquiries (Supabase + Brevo).
 * The parent can call ref.prefill({ project, details }) with planner answers.
 * Whatever happens, the visitor's details are never cleared unless they were saved.
 */
const ProjectEnquiryForm = forwardRef(function ProjectEnquiryForm(_props, ref) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" }); // idle | sending | slow | sent | error
  const [prefilled, setPrefilled] = useState(false);
  const fieldRefs = useRef({});
  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  useImperativeHandle(ref, () => ({
    prefill({ project, details }) {
      setForm((prev) => ({ ...prev, project: project.slice(0, 160), details: details.slice(0, 8000) }));
      setPrefilled(true);
      setErrors({});
      setStatus({ state: "idle", message: "" });
      requestAnimationFrame(() => fieldRefs.current.name?.focus({ preventScroll: true }));
    },
  }));

  async function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      fieldRefs.current[first]?.focus();
      return;
    }

    setStatus({ state: "sending", message: "" });
    const slowTimer = setTimeout(() => setStatus((s) => (s.state === "sending" ? { ...s, state: "slow" } : s)), SLOW_MS);
    try {
      const response = await fetch("/api/project-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 429) {
        throw new Error("You've sent a few enquiries in a short time. Please wait an hour and try again, or email us. Your details are still here.");
      }
      if (response.status >= 500 || response.status === 503) {
        throw new Error(`Something went wrong on our side. Your details are still here: try again, or email ${siteConfig.email}.`);
      }
      if (!response.ok) throw new Error(data.error || "Please check the form and try again. Your details are still here.");
      const message =
        data.emailDelivery === "sent"
          ? "Sent. A confirmation email is on its way, and we'll follow up using your preferred contact details."
          : "Received. Our confirmation email didn't go out, but we have your details and will be in touch.";
      setStatus({ state: "sent", message });
      setForm(empty);
      setPrefilled(false);
    } catch (error) {
      const offline = typeof navigator !== "undefined" && !navigator.onLine;
      const message =
        offline || error instanceof TypeError
          ? "You're offline. Your details are kept: send again when you're back online."
          : error.message;
      setStatus({ state: "error", message });
    } finally {
      clearTimeout(slowTimer);
    }
  }

  const busy = status.state === "sending" || status.state === "slow";

  // Small helper so every field gets its label, error and ARIA wiring the same way.
  const field = (key, label, input) => (
    <div>
      <label className={labelClass} htmlFor={`project-${key}`}>
        {label}
      </label>
      {input({
        id: `project-${key}`,
        ref: (el) => (fieldRefs.current[key] = el),
        "aria-invalid": errors[key] ? true : undefined,
        "aria-describedby": errors[key] ? `project-${key}-error` : undefined,
        className: `${fieldClass} ${errors[key] ? "border-[#ff8a8a]" : ""}`,
      })}
      {errors[key] && (
        <p id={`project-${key}-error`} className={`mt-2 ${errorClass}`}>
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-card border border-line bg-surface p-6 sm:p-8">
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="project-website">Leave this field empty</label>
        <input id="project-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
      </div>
      <div>
        <Eyebrow className="mb-2">Project enquiry</Eyebrow>
        <h3 className="text-xl font-semibold">Tell us about your project</h3>
        {prefilled && (
          <p role="status" className="mt-2 text-sm text-neon">
            Your answers from the explorer are filled in below. Add your name and email, then send.
          </p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {field("name", "Your name", (p) => (
          <input {...p} maxLength={100} autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="How should we address you?" />
        ))}
        {field("email", "Email address", (p) => (
          <input {...p} type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
        ))}
      </div>
      {field("project", "What are you looking to build?", (p) => (
        <input {...p} maxLength={160} value={form.project} onChange={(e) => set("project", e.target.value)} placeholder="A short project name or description" />
      ))}
      {field("details", "Tell us what you know so far", (p) => (
        <textarea
          {...p}
          className={`${p.className} min-h-36 resize-y`}
          maxLength={8000}
          value={form.details}
          onChange={(e) => set("details", e.target.value)}
          placeholder="The problem, who it affects, what you have tried and what you hope to achieve…"
        />
      ))}
      <div>
        <label className={labelClass} htmlFor="contact-method">Preferred way to follow up</label>
        <select id="contact-method" className={fieldClass} value={form.contactMethod} onChange={(e) => set("contactMethod", e.target.value)}>
          <option value="email">Email</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="either">Either is fine</option>
        </select>
      </div>
      {form.contactMethod === "whatsapp" &&
        field("phone", "WhatsApp number", (p) => (
          <input {...p} type="tel" maxLength={40} autoComplete="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Include your country code" />
        ))}
      <p className="text-xs leading-relaxed text-muted">
        Your details will only be used to review and respond to this enquiry. Please do not include passwords, payment
        details or other sensitive information.
      </p>

      <div aria-live="polite">
        {status.state === "slow" && <p className="text-sm text-soft">This is taking longer than usual. Hang on, your details are safe.</p>}
        {status.state === "sent" && <p className="text-sm text-neon">{status.message}</p>}
        {status.state === "error" && (
          <p role="alert" className={errorClass}>
            {status.message}
          </p>
        )}
      </div>
      <Button type="submit" disabled={busy} className="w-full sm:w-auto">
        {busy ? "Sending…" : "Send project details"}
      </Button>
    </form>
  );
});

export default ProjectEnquiryForm;
