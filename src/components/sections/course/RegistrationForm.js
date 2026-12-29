"use client";

import Image from "next/image";
import { useState } from "react";
import { Button, Card } from "@/components/ui";
import { errorClass, fieldClass, labelClass } from "@/components/sections/build/fields";
import { buildCourse } from "@/content/buildCourse";

const { bank, whatsapp, levels, name: course, priceLabel, brochure, book } = buildCourse;

export default function RegistrationForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", level: "", website: "" });
  const [state, setState] = useState({ loading: false, done: false, error: "" });
  const [copied, setCopied] = useState(false);
  const bind = (k) => ({ id: `reg-${k}`, value: form[k], required: true, className: fieldClass, onChange: (e) => setForm((f) => ({ ...f, [k]: e.target.value })) });

  async function submit(e) {
    e.preventDefault();
    setState({ loading: true, done: false, error: "" });
    try {
      const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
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
      <Card>
        <div role="status" className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold">You’re registered. Now pay {priceLabel}.</h3>
          <p className="text-body">Transfer to:</p>
          <p className="text-lg text-ink">
            <strong className="block text-3xl tracking-wide">{bank.number}</strong>
            {bank.name}
            <br />
            {bank.bank}
          </p>
          <Button variant="outline" onClick={copy}>{copied ? "Copied" : "Copy account number"}</Button>
          <Button href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`}>Send your receipt on WhatsApp</Button>
          <p className="text-sm text-muted">Your seat is confirmed once the payment is checked.</p>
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

  return (
    <form onSubmit={submit} className="flex w-full flex-col gap-4">
      <div aria-hidden="true" className="sr-only">
        <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} />
      </div>
      <div><label htmlFor="reg-name" className={labelClass}>Full name</label><input {...bind("name")} autoComplete="name" maxLength={100} /></div>
      <div><label htmlFor="reg-email" className={labelClass}>Email address</label><input {...bind("email")} type="email" autoComplete="email" /></div>
      <div><label htmlFor="reg-phone" className={labelClass}>WhatsApp number</label><input {...bind("phone")} type="tel" autoComplete="tel" /></div>
      <div>
        <label htmlFor="reg-level" className={labelClass}>Experience level</label>
        <select {...bind("level")}>
          <option value="">Choose one</option>
          {levels.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      {state.error && <p role="alert" className={errorClass}>{state.error}</p>}
      <Button type="submit" disabled={state.loading} className="min-h-[52px]">
        {state.loading ? "Saving…" : "Register and get payment details"}
      </Button>
    </form>
  );
}
