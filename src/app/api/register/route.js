import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { buildCourse } from "@/content/buildCourse";
import { emailShell, sendBrevoEmail } from "@/lib/email/brevo";

export const runtime = "nodejs";

const BROCHURE = "/downloads/build-software-brochure-7k3qx9.pdf";
const json = (body, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const safe = (v) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Nigerian local numbers (080…) become international (23480…).
const toIntl = (v) => {
  const d = v.replace(/\D/g, "");
  return d.length === 11 && d.startsWith("0") ? `234${d.slice(1)}` : d;
};

export async function POST(request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Forbidden." }, 403);
  try {
    const body = await request.json();
    if (text(body.website, 10)) return json({ error: "Invalid request." }, 400);
    const name = text(body.name, 100);
    const email = text(body.email, 254).toLowerCase();
    const phone = toIntl(text(body.phone, 30));
    const level = buildCourse.levels.includes(body.level) ? body.level : "";
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 10 || phone.length > 15 || !level) {
      return json({ error: "Please fill in every field with a valid email and WhatsApp number." }, 400);
    }

    const message = `Hi ${name}, your payment for ${buildCourse.name} is confirmed. Download your brochure: ${siteConfig.url}${BROCHURE}`;
    const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    await sendBrevoEmail({
      to: process.env.COURSE_REGISTRATION_TO || "nshadrachn@gmail.com",
      replyTo: email,
      subject: `New course registration: ${name}`,
      htmlContent: emailShell(`<h1 style="font-size:22px">New registration (payment not yet checked)</h1><p>${safe(name)}<br>${safe(email)}<br>+${phone}<br>${safe(level)}</p><p>After you see the money in your Moniepoint account, <a href="${link}">send the confirmation on WhatsApp</a>.</p>`),
      textContent: `New registration (payment not yet checked)\n${name}\n${email}\n+${phone}\n${level}\n\nAfter the money arrives, send the confirmation: ${link}`,
    });
    return json({ ok: true });
  } catch (err) {
    console.error("Registration failed:", err?.message);
    return json({ error: `We couldn’t send your registration. Please try again, or email ${siteConfig.email}.` }, 500);
  }
}
