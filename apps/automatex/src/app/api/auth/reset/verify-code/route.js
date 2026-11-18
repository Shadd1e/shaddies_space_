import { NextResponse } from "next/server";
import { emailShell, sendBrevoEmail } from "@/lib/email/brevo";
import { normalizeEmail, validEmail, verificationHash } from "@/lib/email/verification";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

// STATES.md §3: a clear message for each case, plus what to do next.
const CODE_ERRORS = {
  wrong: { status: 400, error: "That code isn't right. Check the email and try again." },
  expired: { status: 400, error: "That code has expired. Ask for a new one below." },
  locked: { status: 429, error: "Too many wrong tries for this code. Ask for a new one below." },
};

export async function POST(request) {
  try {
    let body;
    try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
    const email = normalizeEmail(body?.email);
    const code = typeof body?.code === "string" ? body.code.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    if (!validEmail(email) || !/^\d{6}$/.test(code)) return NextResponse.json({ error: "Enter your email address and the six-digit code." }, { status: 400 });
    if (password.length < 10 || password.length > 72) return NextResponse.json({ error: "Your new password must be between 10 and 72 characters long." }, { status: 400 });

    const admin = createAdminClient();
    const { data: result, error: verifyError } = await admin.rpc("consume_email_challenge", {
      p_email: email,
      p_code_hash: verificationHash(email, code),
      p_purpose: "reset",
    });
    if (verifyError) throw verifyError;
    if (result !== "ok") {
      const e = CODE_ERRORS[result] || CODE_ERRORS.wrong;
      return NextResponse.json({ error: e.error, reason: result }, { status: e.status });
    }

    const { data: userId, error: lookupError } = await admin.rpc("auth_user_id_by_email", { p_email: email });
    if (lookupError) throw lookupError;
    // A code is only ever emailed to existing accounts, so this means the code was guessed for an unknown email.
    if (!userId) return NextResponse.json({ error: CODE_ERRORS.wrong.error, reason: "wrong" }, { status: 400 });

    const { error: updateError } = await admin.auth.admin.updateUserById(userId, { password });
    if (updateError) throw updateError;

    // Sign in on this browser. Uses the shared cookie domain, so the session works on both sites.
    const supabase = await createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    try {
      await sendBrevoEmail({
        to: email,
        subject: "Your Shaddies.Space password was changed",
        htmlContent: emailShell(`<h1 style="font-size:26px;margin:8px 0 14px">Password changed.</h1><p style="line-height:1.7;color:#555">The password for your Shaddies.Space account was just changed. If this was you, there's nothing else to do.</p><p style="line-height:1.7;color:#555">If it wasn't you, reply to this email or write to support@shaddies.space straight away.</p>`),
        textContent: "The password for your Shaddies.Space account was just changed. If this wasn't you, contact support@shaddies.space straight away.",
      });
    } catch (emailError) {
      console.error("Password changed email failed:", emailError?.message || "unknown error");
    }

    if (signInError) {
      return NextResponse.json({ ok: true, signedIn: false, message: "Your password has been changed. Sign in with your new password." }, { headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json({ ok: true, signedIn: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Password reset failed:", error?.message || "unknown error");
    return NextResponse.json({ error: "We couldn't change your password just now. Your code may still work, so please try again in a minute." }, { status: 500 });
  }
}
