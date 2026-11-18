import { NextResponse } from "next/server";
import { emailShell, sendBrevoEmail } from "@/lib/email/brevo";
import { hashRequestIp, makeVerificationCode, normalizeEmail, requestIp, validEmail, verificationHash } from "@/lib/email/verification";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

// Same answer whether or not an account exists, so this can't be used to find out who has one.
const SENT = "If an account uses that email, we've sent a six-digit code. It expires in 10 minutes.";

export async function POST(request) {
  try {
    let body;
    try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
    const email = normalizeEmail(body?.email);
    if (!validEmail(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

    const admin = createAdminClient();
    const code = makeVerificationCode();
    const codeHash = verificationHash(email, code);

    // Always issue (and rate-limit) a challenge, even for unknown emails, so the
    // response and limits look the same either way. A code for an email with no
    // account can never be used.
    const { data: allowed, error: rateError } = await admin.rpc("issue_email_challenge", {
      p_email: email,
      p_code_hash: codeHash,
      p_ip_hash: hashRequestIp(requestIp(request)),
      p_expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      p_purpose: "reset",
    });
    if (rateError) throw rateError;
    if (!allowed) {
      return NextResponse.json({ error: "You've asked for a lot of codes in a short time. Please wait an hour, then try again." }, { status: 429 });
    }

    const { data: userId, error: lookupError } = await admin.rpc("auth_user_id_by_email", { p_email: email });
    if (lookupError) throw lookupError;

    if (userId) {
      try {
        await sendBrevoEmail({
          to: email,
          subject: "Your Shaddies.Space password reset code",
          htmlContent: emailShell(`<p style="color:#987a42;font-size:12px;letter-spacing:.12em;font-weight:bold">PASSWORD RESET</p><h1 style="font-size:26px;margin:8px 0 14px">Here's your code.</h1><p style="line-height:1.6;color:#555">Use this code to choose a new password for your Shaddies.Space account.</p><div style="margin:26px 0;padding:18px;background:#f6f3eb;border-radius:12px;text-align:center;font-size:34px;font-weight:bold;letter-spacing:10px">${code}</div><p style="color:#666;font-size:13px">This code expires in 10 minutes. If you didn't ask to reset your password, you can ignore this email. Your password stays the same.</p>`),
          textContent: `Your Shaddies.Space password reset code is ${code}. It expires in 10 minutes. If you didn't ask for this, ignore this email; your password stays the same.`,
        });
      } catch (deliveryError) {
        // Don't leave a live code behind when the email didn't go out.
        await admin.from("email_verification_challenges").delete().eq("email", email).eq("code_hash", codeHash).is("consumed_at", null);
        throw deliveryError;
      }
    }

    return NextResponse.json({ ok: true, message: SENT }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Password reset code failed:", error?.message || "unknown error");
    const notConfigured = !process.env.BREVO_API_KEY || !process.env.BREVO_SENDER_EMAIL || !process.env.EMAIL_VERIFICATION_SECRET || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY);
    return NextResponse.json(
      { error: notConfigured ? "Password reset isn't switched on yet. Please contact support@shaddies.space." : "We couldn't send your code just now. Please try again in a minute." },
      { status: notConfigured ? 503 : 502 },
    );
  }
}
