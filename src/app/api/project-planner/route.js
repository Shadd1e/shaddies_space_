import { NextResponse } from "next/server";

export const runtime = "nodejs";
// DeepSeek replies take several seconds; give the function room beyond Vercel's default.
export const maxDuration = 60;

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const TIMEOUT_MS = 30_000;
const LOG = "[project-planner]";

const SYSTEM_PROMPT =
  "You are the preliminary project discovery assistant for Shaddies.Space. Help a person shape an early idea into a practical first-pass exploration. Be thoughtful and specific, not salesy. Do not invent prices, timelines, capabilities, facts or guarantees. Do not claim this is a full specification or technical estimate. Explain uncertainty and assumptions. Recommend a human discovery conversation with Shaddies.Space at the end. Use these concise headings: THE IDEA, THE PROBLEM TO SOLVE, A POSSIBLE DIRECTION, FIRST VERSION (MVP), QUESTIONS TO RESOLVE, RISKS AND DEPENDENCIES, A GOOD NEXT STEP. Keep it around 500-700 words maximum. Use plain language.";

const fail = (error, status) => NextResponse.json({ error }, { status });

// Friendly failures for the explorer. "unavailable" = account/config problem
// (retrying won't help); "busy" = temporary, worth another try.
const UNAVAILABLE = "The idea explorer is taking a break. Send your answers below and Shaddie will reply personally.";
const BUSY = "The idea explorer is busy. Try again in a minute, or send your answers below.";
const unavailable = () => NextResponse.json({ error: UNAVAILABLE, reason: "unavailable" }, { status: 503 });
const busy = () => NextResponse.json({ error: BUSY, reason: "busy" }, { status: 503 });

// DeepSeek status → friendly response (https://api-docs.deepseek.com/quick_start/error_codes).
// 401 wrong key, 402 no balance, 400/422 bad model or parameters: needs the owner.
// 429 rate limit, 500/503/504 DeepSeek side: temporary.
const fromDeepSeekStatus = (status) => ([429, 500, 502, 503, 504].includes(status) ? busy() : unavailable());

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail("We could not read that request. Please try again.", 400);
  }

  const fields = ["idea", "problem", "audience", "outcome", "constraints"];
  const input = Object.fromEntries(
    fields.map((key) => [key, typeof body?.[key] === "string" ? body[key].trim().slice(0, 5000) : ""])
  );
  if (input.idea.length < 8 || input.problem.length < 8 || input.audience.length < 3 || input.outcome.length < 8) {
    return fail("Please complete the required idea, problem, audience and outcome fields.", 400);
  }

  const apiKey = (process.env.DEEPSEEK_API_KEY || "").trim();
  if (!apiKey) {
    console.error(`${LOG} DEEPSEEK_API_KEY is not set`);
    return unavailable();
  }
  const model = (process.env.DEEPSEEK_MODEL || "deepseek-flash").trim();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const started = Date.now();
  let response;
  try {
    response = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        temperature: 0.55,
        max_tokens: 1400,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `Explore this project idea:\n\nIdea: ${input.idea}\nProblem: ${input.problem}\nAudience: ${input.audience}\nDesired outcome: ${input.outcome}\nKnown tools, budget, timing or constraints: ${input.constraints || "Not specified"}`,
          },
        ],
      }),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (error) {
    clearTimeout(timer);
    if (error?.name === "AbortError") {
      console.error(`${LOG} DeepSeek timeout after ${TIMEOUT_MS}ms`);
    } else {
      console.error(`${LOG} DeepSeek network error:`, error?.name, error?.message);
    }
    return busy();
  }
  clearTimeout(timer);
  const elapsed = Date.now() - started;

  let data;
  try {
    data = await response.json();
  } catch {
    console.error(`${LOG} DeepSeek returned non-JSON`, { status: response.status, elapsedMs: elapsed });
    return response.ok ? busy() : fromDeepSeekStatus(response.status);
  }

  if (!response.ok) {
    console.error(`${LOG} DeepSeek error`, {
      status: response.status,
      // DeepSeek echoes the key's last characters in 401 messages; strip them.
      message: String(data?.error?.message ?? "").replace(/\*{2,}\S*/g, "[redacted]"),
      type: data?.error?.type,
      code: data?.error?.code,
      model,
      elapsedMs: elapsed,
    });
    return fromDeepSeekStatus(response.status);
  }

  const result = data?.choices?.[0]?.message?.content;
  if (!result) {
    console.error(`${LOG} DeepSeek empty content`, { finish: data?.choices?.[0]?.finish_reason, model, elapsedMs: elapsed });
    return busy();
  }
  return NextResponse.json({ result });
}
