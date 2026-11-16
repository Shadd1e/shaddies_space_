"use client";

import { useState } from "react";
import { LoaderCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui";
import { errorClass, fieldClass, labelClass } from "@/components/sections/build/fields";

/** Name + email → POST /api/checkout → redirect to Flutterwave's hosted checkout. */
export default function CheckoutForm({ product, label }) {
  const [form, setForm] = useState({ name: "", email: "", website: "" });
  const [state, setState] = useState({ loading: false, error: "" });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    setState({ loading: true, error: "" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product, ...form }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || "We couldn't start the payment. Please try again.");
      window.location.assign(data.url);
    } catch (err) {
      setState({ loading: false, error: err.message });
    }
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-[420px] flex-col gap-4 text-left">
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="checkout-website">Leave this field empty</label>
        <input id="checkout-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
      </div>
      <div>
        <label htmlFor="checkout-name" className={labelClass}>Your name</label>
        <input id="checkout-name" className={fieldClass} required maxLength={100} autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} />
      </div>
      <div>
        <label htmlFor="checkout-email" className={labelClass}>Email address</label>
        <input id="checkout-email" type="email" className={fieldClass} required maxLength={254} autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="Where we'll send your access" />
      </div>
      {state.error && (
        <p role="alert" className={errorClass}>
          {state.error}
        </p>
      )}
      <Button type="submit" disabled={state.loading} className="min-h-[52px] w-full text-base">
        {state.loading ? (
          <>
            <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Opening secure checkout…
          </>
        ) : (
          label
        )}
      </Button>
      <p className="flex items-center justify-center gap-2 text-xs text-muted">
        <Lock size={12} aria-hidden="true" /> Secure payment by Flutterwave
      </p>
    </form>
  );
}
