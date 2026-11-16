"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Button, Eyebrow } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { errorClass, fieldClass, labelClass } from "./fields";

const empty = { name: "", email: "", project: "", details: "", contactMethod: "email", phone: "", website: "" };

/**
 * Enquiry form → POST /api/project-inquiries (Supabase + Brevo).
 * The parent can call ref.prefill({ project, details }) with planner answers.
 */
const ProjectEnquiryForm = forwardRef(function ProjectEnquiryForm(_props, ref) {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ loading: false, message: "", error: false });
  const [prefilled, setPrefilled] = useState(false);
  const nameRef = useRef(null);
  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  useImperativeHandle(ref, () => ({
    prefill({ project, details }) {
      setForm((prev) => ({ ...prev, project: project.slice(0, 160), details: details.slice(0, 8000) }));
      setPrefilled(true);
      setStatus({ loading: false, message: "", error: false });
      requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
    },
  }));

  async function submit(e) {
    e.preventDefault();
    setStatus({ loading: true, message: "", error: false });
    try {
      const response = await fetch("/api/project-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your enquiry could not be submitted.");
      const confirmation =
        data.emailDelivery === "sent"
          ? "Your project details have been submitted. A confirmation email is on its way, and we'll follow up using your preferred contact details."
          : `Your project details have been saved. Email confirmation is temporarily unavailable; if you do not hear from us, contact ${siteConfig.email}.`;
      setStatus({ loading: false, message: confirmation, error: false });
      setForm(empty);
      setPrefilled(false);
    } catch (error) {
      setStatus({ loading: false, message: error.message, error: true });
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-card border border-line bg-surface p-6 sm:p-8">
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
        <div>
          <label className={labelClass} htmlFor="project-name">Your name</label>
          <input ref={nameRef} id="project-name" className={fieldClass} required maxLength={100} autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="How should we address you?" />
        </div>
        <div>
          <label className={labelClass} htmlFor="project-email">Email address</label>
          <input id="project-email" type="email" className={fieldClass} required maxLength={254} autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="project-title">What are you looking to build?</label>
        <input id="project-title" className={fieldClass} required maxLength={160} value={form.project} onChange={(e) => set("project", e.target.value)} placeholder="A short project name or description" />
      </div>
      <div>
        <label className={labelClass} htmlFor="project-details">Tell us what you know so far</label>
        <textarea id="project-details" className={`${fieldClass} min-h-36 resize-y`} required minLength={20} maxLength={8000} value={form.details} onChange={(e) => set("details", e.target.value)} placeholder="The problem, who it affects, what you have tried and what you hope to achieve…" />
      </div>
      <div>
        <label className={labelClass} htmlFor="contact-method">Preferred way to follow up</label>
        <select id="contact-method" className={fieldClass} value={form.contactMethod} onChange={(e) => set("contactMethod", e.target.value)}>
          <option value="email">Email</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="either">Either is fine</option>
        </select>
      </div>
      {form.contactMethod === "whatsapp" && (
        <div>
          <label className={labelClass} htmlFor="project-phone">WhatsApp number</label>
          <input id="project-phone" className={fieldClass} type="tel" required maxLength={40} autoComplete="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Include your country code" />
        </div>
      )}
      <p className="text-xs leading-relaxed text-muted">
        Your details will only be used to review and respond to this enquiry. Please do not include passwords, payment
        details or other sensitive information.
      </p>
      {status.message && (
        <p role={status.error ? "alert" : "status"} className={status.error ? errorClass : "text-sm text-neon"}>
          {status.message}
        </p>
      )}
      <Button type="submit" disabled={status.loading} className="w-full sm:w-auto">
        {status.loading ? "Sending…" : "Send project details"}
      </Button>
    </form>
  );
});

export default ProjectEnquiryForm;
