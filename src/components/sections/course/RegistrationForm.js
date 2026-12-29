"use client";

import Image from "next/image";
import { useState } from "react";
import { Button, Card } from "@/components/ui";
import { errorClass, fieldClass, labelClass } from "@/components/sections/build/fields";
import { buildCourse } from "@/content/buildCourse";

const { bank, whatsapp, levels, name: course, priceLabel, brochure, book } = buildCourse;

// Form IDs are public Formspree endpoints and are safe to keep in client code.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mpprbkwy";

const steps = [
  { key: "name", eyebrow: "A quick introduction", title: "First, what should we call you?", hint: "Your name helps us make your registration personal.", placeholder: "Your full name", type: "text", autoComplete: "name" },
  { key: "email", eyebrow: "Keep in touch", title: "Where should we send your details?", hint: "We'll use this email for your registration and confirmation updates.", placeholder: "you@example.com", type: "email", autoComplete: "email" },
  { key: "phone", eyebrow: "One more way to reach you", title: "What's your WhatsApp number?", hint: "Use the number you check regularly. We'll contact you here about your registration.", placeholder: "0801 234 5678", type: "tel", autoComplete: "tel" },
  { key: "level", eyebrow: "Let's meet you where you are", title: "How familiar are you with building software?", hint: "There's no wrong answer. This just helps us understand where you're starting from.", type: "select" },
];

export default function RegistrationForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", level: "", bot: "" });
  const [step, setStep] = useState(0);
  const [state, setState] = useState({ loading: false, done: false, error: "" });
  const [copied, setCopied] = useState(false);

  const current = steps[step];
  const progress = ((step + 1) / steps.length) * 100;
  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  function validateCurrent() {
    if (current.key === "name" && !form.name.trim()) return "Please enter your name to continue.";
    if (current.key === "email" && !/^\S+@\S+\.\S+$/.test(form.email.trim())) return "Please enter a valid email address.";
    if (current.key === "phone") {
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) return "Please enter a valid WhatsApp number.";
    }
    if (current.key === "level" && !form.level) return "Choose the option that best describes you.";
    return "";
  }

  function next() {
    const error = validateCurrent();
    if (error) {
      setState((old) => ({ ...old, error }));
      return;
    }
    setState((old) => ({ ...old, error: "" }));
    setStep((value) => Math.min(value + 1, steps.length));
  }

  function back() {
    setState((old) => ({ ...old, error: "" }));
    setStep((value) => Math.max(value - 1, 0));
  }

  async function submit(e) {
    e.preventDefault();
    setState({ loading: true, done: false, error: "" });
    try {
      const name = form.name.trim();
      const email = form.email.trim().toLowerCase();
      const digits = form.phone.replace(/\D/g, "");
      const phone = digits.length === 11 && digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 10 || phone.length > 15 || !levels.includes(form.level)) {
        throw new Error("Please check your answers and try again.");
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New ${course} registration: ${name}`,
          _replyto: email,
          _gotcha: form.bot,
          course,
          name,
          email,
          whatsapp: `+${phone}`,
          experience_level: form.level,
          payment_status: "Awaiting payment verification",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = Array.isArray(result.errors) ? result.errors.map((item) => item.message).join(" ") : "";
        throw new Error(detail || "We couldn't send your registration just now. Please try again, or message us on WhatsApp.");
      }
      setState({ loading: false, done: true, error: "" });
    } catch (err) {
      setState({ loading: false, done: false, error: err.message });
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(bank.number);
      setCopied(true);
    } catch {}
  }

  if (state.done) {
    const msg = `Hello, I have paid ${priceLabel} for ${course}. My name is ${form.name}. I am attaching my receipt.`;
    return (
      <Card className="registration-card registration-card--success">
        <div role="status" className="flex flex-col gap-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-neon">Registration received</p>
            <h3 className="text-2xl font-bold">You&apos;re on the list, {form.name.split(" ")[0]}.</h3>
            <p className="text-body">We&apos;ve received your details. You should receive an email acknowledging your registration. Once your payment has been checked, we&apos;ll send your payment confirmation by email and WhatsApp.</p>
            <p className="text-sm text-muted">If your confirmation is delayed, send us a WhatsApp message on <a className="font-semibold text-ink underline underline-offset-4" href="https://wa.me/2347016877385">07016877385</a> for expedited confirmation.</p>
          </div>
          <div className="border-t border-line pt-5">
            <h4 className="mb-2 text-lg font-bold">Next step: pay {priceLabel}</h4>
            <p className="text-body">Transfer to:</p>
            <p className="text-lg text-ink">
              <strong className="block text-3xl tracking-wide">{bank.number}</strong>
              {bank.name}<br />{bank.bank}
            </p>
            <Button variant="outline" onClick={copy}>{copied ? "Copied" : "Copy account number"}</Button>
            <p className="mt-3 text-sm text-muted">After transferring, send your receipt on WhatsApp so we can verify your payment.</p>
            <Button href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`}>Send your receipt on WhatsApp</Button>
          </div>
          <Button href={brochure} variant="outline" download>Download the brochure</Button>
          <div className="mt-2 border-t border-line pt-6">
            <h4 className="mb-4 text-lg font-bold">My book</h4>
            <Image src={book.image} alt={`${book.title} book cover`} width={551} height={547} sizes="240px" className="mb-4 h-auto w-full max-w-[240px] rounded-card" />
            <p className="font-semibold text-ink">{book.title}</p>
            <p className="mb-4 text-body">{book.blurb}</p>
            <Button href={book.href} target="_blank" rel="noopener noreferrer">Get the book on Selar</Button>
          </div>
        </div>
      </Card>
    );
  }

  if (step === steps.length) {
    const digits = form.phone.replace(/\D/g, "");
    const displayPhone = digits.length === 11 && digits.startsWith("0") ? `+234${digits.slice(1)}` : form.phone;
    return (
      <Card className="registration-card registration-card--review">
        <form onSubmit={submit} className="flex flex-col gap-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-neon">Almost there · Final check</p>
            <h3 className="text-2xl font-bold">Ready to take your next step?</h3>
            <p className="text-body">Take a moment to make sure everything is right.</p>
          </div>
          <dl className="divide-y divide-line rounded-card border border-line px-4">
            <div className="py-3"><dt className="text-xs text-muted">Name</dt><dd className="font-semibold text-ink">{form.name}</dd></div>
            <div className="py-3"><dt className="text-xs text-muted">Email</dt><dd className="font-semibold text-ink">{form.email}</dd></div>
            <div className="py-3"><dt className="text-xs text-muted">WhatsApp</dt><dd className="font-semibold text-ink">{displayPhone}</dd></div>
            <div className="py-3"><dt className="text-xs text-muted">Starting point</dt><dd className="font-semibold text-ink">{form.level}</dd></div>
          </dl>
          <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
            <label htmlFor="reg-website">Leave this field empty</label>
            <input id="reg-website" name="website" tabIndex={-1} autoComplete="off" value={form.bot} onChange={(e) => update("bot", e.target.value)} />
          </div>
          {state.error && <p role="alert" className={errorClass}>{state.error}</p>}
          <Button type="submit" disabled={state.loading} className="min-h-[52px]">{state.loading ? "Sending your registration…" : "Submit my registration"}</Button>
          <Button type="button" variant="outline" onClick={back} disabled={state.loading}>Back and make changes</Button>
          <p className="text-xs leading-relaxed text-muted">After submitting, we&apos;ll show you the payment details. Registration is complete once payment has been verified.</p>
        </form>
      </Card>
    );
  }

  return (
    <Card className="registration-card">
      <form onSubmit={(e) => { e.preventDefault(); next(); }} className="flex w-full flex-col gap-5">
        <div className="registration-progress space-y-3">
          <div className="flex items-center justify-between gap-3 text-xs text-muted">
            <span>STEP {step + 1} OF {steps.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="registration-progress-track" aria-hidden="true"><div className="registration-progress-fill" style={{ width: `${progress}%` }} /></div>
        </div>
        <div key={current.key} className="registration-step-panel space-y-2" aria-live="polite">
          <p className="registration-step-eyebrow text-sm font-semibold uppercase tracking-[0.14em]">{current.eyebrow}</p>
          <h3 className="registration-step-title text-2xl font-bold leading-tight">{current.title}</h3>
          <p className="text-body">{current.hint}</p>
        </div>
        <div className="space-y-2">
          <label htmlFor={`reg-${current.key}`} className={labelClass}>{current.key === "name" ? "Your full name" : current.key === "email" ? "Email address" : current.key === "phone" ? "WhatsApp number" : "Choose one"}</label>
          {current.type === "select" ? (
            <select id="reg-level" value={form.level} required className={fieldClass} onChange={(e) => update("level", e.target.value)}>
              <option value="">Select your starting point</option>
              {levels.map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
          ) : (
            <input
              id={`reg-${current.key}`}
              type={current.type}
              value={form[current.key]}
              required
              autoComplete={current.autoComplete}
              maxLength={current.key === "name" ? 100 : current.key === "email" ? 254 : 30}
              placeholder={current.placeholder}
              className={fieldClass}
              onChange={(e) => update(current.key, e.target.value)}
              autoFocus
            />
          )}
        </div>
        {state.error && <p role="alert" className={errorClass}>{state.error}</p>}
        <div className="flex flex-col gap-2">
          <Button type="submit" className="registration-continue min-h-[52px]">Continue <span aria-hidden="true">→</span></Button>
          {step > 0 && <Button type="button" variant="outline" onClick={back}>Go back</Button>}
        </div>
        <p className="registration-reassurance text-xs text-muted"><span aria-hidden="true">✦</span> Just a few quick steps. Your details are used to manage this course registration.</p>
      </form>
    </Card>
  );
}
