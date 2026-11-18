"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";

const SUPPORT_EMAIL = "support@shaddies.space";
const RESEND_WAIT = 60; // seconds before "Resend" unlocks (STATES.md §3)

function safeNextPath() { try { const value = new URLSearchParams(window.location.search).get("next"); return value && value.startsWith("/") && !value.startsWith("//") ? value : "/course"; } catch { return "/course"; } }

// Network failures reach us as TypeError from fetch; never show the raw text.
function friendly(err, fallback) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return "You're offline. Check your connection, then try again.";
  if (err instanceof TypeError) return "We couldn't reach the server. Check your connection, then try again.";
  return err?.message || fallback;
}

async function postJson(url, body) {
  const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  let data = {};
  try { data = await response.json(); } catch { /* empty body */ }
  return { response, data };
}

// Counts down from RESEND_WAIT whenever `startKey` changes.
function useCountdown(startKey) {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!startKey) return undefined;
    setLeft(RESEND_WAIT);
    const id = setInterval(() => setLeft((s) => (s <= 1 ? (clearInterval(id), 0) : s - 1)), 1000);
    return () => clearInterval(id);
  }, [startKey]);
  return [left, setLeft];
}

const tabClass = (on) => `min-h-[44px] rounded-lg py-2.5 text-sm font-medium text-[color:var(--text)] ${on ? "bg-[color:var(--card,rgba(255,255,255,.10))]" : "bg-transparent"}`;
const linkButton = "w-full min-h-[44px] text-sm disabled:opacity-50";

function ResendBlock({ left, resends, loading, onResend }) {
  return (
    <div className="space-y-2 text-center">
      {left > 0 ? (
        <p className="text-sm text-[color:var(--muted)]" aria-live="polite">You can ask for a new code in {left}s.</p>
      ) : (
        <>
          <p className="text-sm text-[color:var(--muted)]">Didn&rsquo;t get it? Check your spam folder, or resend.</p>
          <button type="button" onClick={onResend} disabled={loading} className={`${linkButton} text-[color:var(--neon)]`}>{loading ? "SENDING…" : "Resend code"}</button>
        </>
      )}
      {resends >= 2 && (
        <p className="text-sm text-[color:var(--muted)]">Still nothing? Email <a href={`mailto:${SUPPORT_EMAIL}`} className="underline text-[color:var(--neon)]">{SUPPORT_EMAIL}</a> and we&rsquo;ll help you get in.</p>
      )}
    </div>
  );
}

export default function SignInPage() {
  // mode: signin | signup | reset. stage: details | code
  const [mode, setMode] = useState("signin");
  const [stage, setStage] = useState("details");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [sentAt, setSentAt] = useState(0);
  const [resends, setResends] = useState(0);
  const [left, setLeft] = useCountdown(sentAt);

  function resetFeedback() { setMessage(""); setError(false); }
  function fail(text) { setError(true); setMessage(text); }

  async function signIn(event) {
    event.preventDefault(); setLoading(true); resetFeedback();
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (authError) {
        // STATES.md §3: one generic message; never say which part is wrong.
        if (authError.status === 429) return fail("You've tried a lot in a short time. Please wait a few minutes, then try again.");
        if (authError.status === 400 || authError.code === "invalid_credentials") return fail("That email and password don't match.");
        throw authError;
      }
      window.location.assign(safeNextPath());
    } catch (err) {
      fail(err instanceof TypeError || navigator.onLine === false ? friendly(err) : "We couldn't sign you in just now. Please try again in a minute.");
    } finally { setLoading(false); }
  }

  // --- Create account -------------------------------------------------------
  async function sendRegistrationCode(event) {
    event?.preventDefault(); setLoading(true); resetFeedback();
    try {
      const { response, data } = await postJson("/api/auth/register/send-code", { email: email.trim() });
      if (!response.ok) throw new Error(data.error || "We could not send your code.");
      const again = stage === "code";
      setStage("code"); setSentAt(Date.now()); if (again) setResends((n) => n + 1);
      setMessage(again ? "A new code has been sent. The previous code no longer works." : "Your verification code has been sent. It expires in 10 minutes.");
    } catch (err) { fail(friendly(err, "We could not send your code. Try again.")); }
    finally { setLoading(false); }
  }

  async function verifyRegistrationCode(event) {
    event.preventDefault(); setLoading(true); resetFeedback();
    try {
      const { response, data } = await postJson("/api/auth/register/verify-code", { email: email.trim(), code, password });
      if (!response.ok) throw new Error(data.error || "We could not verify that code.");
      if (response.status === 201) {
        changeMode("signin");
        setMessage(data.error || "Your account was created. Sign in with your new password.");
        return;
      }
      window.location.assign(safeNextPath());
    } catch (err) { fail(friendly(err, "That code could not be verified. Request a new one and try again.")); }
    finally { setLoading(false); }
  }

  // --- Forgot password ------------------------------------------------------
  async function sendResetCode(event) {
    event?.preventDefault(); setLoading(true); resetFeedback();
    try {
      const { response, data } = await postJson("/api/auth/reset/send-code", { email: email.trim() });
      if (!response.ok) throw new Error(data.error || "We couldn't send your code.");
      const again = stage === "code";
      setStage("code"); setSentAt(Date.now()); setCode(""); if (again) setResends((n) => n + 1);
      setMessage(again ? "If an account uses that email, a new code is on its way. The previous code no longer works." : data.message);
    } catch (err) { fail(friendly(err, "We couldn't send your code. Try again in a minute.")); }
    finally { setLoading(false); }
  }

  async function verifyResetCode(event) {
    event.preventDefault(); setLoading(true); resetFeedback();
    try {
      const { response, data } = await postJson("/api/auth/reset/verify-code", { email: email.trim(), code, password });
      if (!response.ok) {
        // Expired or locked codes can't be retried: let them ask for a new one straight away.
        if (data.reason === "expired" || data.reason === "locked") { setCode(""); setLeft(0); }
        throw new Error(data.error || "We couldn't change your password.");
      }
      if (data.signedIn) { window.location.assign(safeNextPath()); return; }
      changeMode("signin");
      setMessage(data.message || "Your password has been changed. Sign in with your new password.");
    } catch (err) { fail(friendly(err, "We couldn't change your password. Try again in a minute.")); }
    finally { setLoading(false); }
  }

  function changeMode(nextMode) {
    setMode(nextMode); setStage("details"); setCode(""); setPassword(""); setSentAt(0); setResends(0); resetFeedback();
  }

  const heading = { signin: "Welcome back.", signup: "Create your account.", reset: "Reset your password." }[mode];
  const intro = {
    signin: "Sign in with the email address and password you registered with.",
    signup: "Create one account for Shaddies.Space. We'll email you a six-digit code, then you can set up your password and continue.",
    reset: stage === "code"
      ? "Enter the code from your email and choose a new password. Your course progress is safe."
      : "Enter the email you signed up with. We'll send you a six-digit code to set a new password. Your course progress stays as it is.",
  }[mode];

  const codeField = (id) => (
    <div>
      <p className="text-sm mb-3 text-[color:var(--muted)]">Enter the six-digit code sent to <strong className="text-[color:var(--text)]">{email}</strong>.</p>
      <label className="field-label" htmlFor={id}>{mode === "reset" ? "Reset code" : "Verification code"}</label>
      <input id={id} className="field-control text-center tracking-[.35em] text-xl" inputMode="numeric" autoComplete="one-time-code" maxLength={6} minLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" />
    </div>
  );

  const newPasswordField = (id, label) => (
    <div>
      <label className="field-label" htmlFor={id}>{label}</label>
      <input id={id} className="field-control" type="password" required minLength={10} maxLength={72} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 10 characters" aria-describedby={`${id}-hint`} />
      <p id={`${id}-hint`} className="text-xs mt-2 text-[color:var(--muted)]">Use at least 10 characters. Your password is never emailed.</p>
    </div>
  );

  return <><Navbar /><main className="page-shell px-5 sm:px-6 py-20"><div className="max-w-md mx-auto"><div className="surface-card p-6 sm:p-8">
    <p className="eyebrow mb-4">Your learning account</p>
    <h1 className="text-3xl font-semibold mb-3 text-[color:var(--text)]">{heading}</h1>
    <p className="text-sm leading-relaxed mb-7 text-[color:var(--muted)]">{intro}</p>

    {mode !== "reset" && <div className="grid grid-cols-2 gap-2 p-1 rounded-xl mb-7 bg-[color:var(--surface,rgba(127,127,127,.10))]">
      <button type="button" onClick={() => changeMode("signin")} aria-pressed={mode === "signin"} className={tabClass(mode === "signin")}>Sign in</button>
      <button type="button" onClick={() => changeMode("signup")} aria-pressed={mode === "signup"} className={tabClass(mode === "signup")}>Create account</button>
    </div>}

    {mode === "signin" && <form onSubmit={signIn} className="space-y-5">
      <div><label className="field-label" htmlFor="signin-email">Email address</label><input id="signin-email" className="field-control" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label className="field-label" htmlFor="signin-password">Password</label>
          <button type="button" onClick={() => changeMode("reset")} className="min-h-[44px] -my-3 text-[13px] font-semibold text-[color:var(--neon)]">Forgot password?</button>
        </div>
        <input id="signin-password" className="field-control" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />
      </div>
      <button className="btn btn-primary" disabled={loading}>{loading ? "SIGNING IN…" : "SIGN IN"}</button>
    </form>}

    {mode === "signup" && stage === "details" && <form onSubmit={sendRegistrationCode} className="space-y-5">
      <div><label className="field-label" htmlFor="signup-email">Email address</label><input id="signup-email" className="field-control" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
      {newPasswordField("signup-password", "Choose a password")}
      <button className="btn btn-primary" disabled={loading}>{loading ? "SENDING CODE…" : "EMAIL ME A VERIFICATION CODE"}</button>
    </form>}

    {mode === "signup" && stage === "code" && <form onSubmit={verifyRegistrationCode} className="space-y-5">
      {codeField("signup-code")}
      <button className="btn btn-primary" disabled={loading || code.length !== 6}>{loading ? "VERIFYING…" : "VERIFY EMAIL & CREATE ACCOUNT"}</button>
      <ResendBlock left={left} resends={resends} loading={loading} onResend={() => sendRegistrationCode()} />
      <button type="button" onClick={() => { setStage("details"); setCode(""); resetFeedback(); }} className={`${linkButton} text-[color:var(--muted)]`}>Back to account details</button>
    </form>}

    {mode === "reset" && stage === "details" && <form onSubmit={sendResetCode} className="space-y-5">
      <div><label className="field-label" htmlFor="reset-email">Email address</label><input id="reset-email" className="field-control" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
      <button className="btn btn-primary" disabled={loading}>{loading ? "SENDING CODE…" : "EMAIL ME A RESET CODE"}</button>
      <button type="button" onClick={() => changeMode("signin")} className={`${linkButton} text-[color:var(--muted)]`}>Back to sign in</button>
    </form>}

    {mode === "reset" && stage === "code" && <form onSubmit={verifyResetCode} className="space-y-5">
      {codeField("reset-code")}
      {newPasswordField("reset-password", "New password")}
      <button className="btn btn-primary" disabled={loading || code.length !== 6}>{loading ? "SAVING…" : "SET NEW PASSWORD & SIGN IN"}</button>
      <ResendBlock left={left} resends={resends} loading={loading} onResend={() => sendResetCode()} />
      <button type="button" onClick={() => changeMode("signin")} className={`${linkButton} text-[color:var(--muted)]`}>Back to sign in</button>
    </form>}

    {message && <p role={error ? "alert" : "status"} className={`text-sm mt-5 ${error ? "text-[#d65b5b]" : "text-[color:var(--neon)]"}`}>{message}</p>}
    <p className="text-xs leading-relaxed mt-8 text-[color:var(--muted)]">By continuing, you agree to our <Link href="/privacy" className="underline text-[color:var(--neon)]">site privacy notice</Link>. For Automate X, also read the <Link href="/privacy" className="underline text-[color:var(--neon)]">course privacy note</Link>. Your account works across Shaddies.Space and its learning experience.</p>
  </div></div></main><Footer /></>;
}
