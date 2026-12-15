// Private, one-shot FARMCAST EA Gemini diagnostics.
// Requires a separate Preview-only FARMCAST_AI_DIAGNOSTICS_TOKEN.
// Never accepts prompts, farmer data, images, or returns provider response bodies.
import { timingSafeEqual } from "node:crypto";

const MODEL = "gemini-3.5-flash-lite";
const WINDOW_MS = 60_000;
const lastRunByInstance = new Map();

function reply(res, status, payload) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.status(status).json(payload);
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a || ""));
  const right = Buffer.from(String(b || ""));
  return left.length === right.length && left.length > 0 && timingSafeEqual(left, right);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { ok: false, code: "METHOD_NOT_ALLOWED" });
  }

  const expected = process.env.FARMCAST_AI_DIAGNOSTICS_TOKEN || "";
  if (expected.length < 32) {
    return reply(res, 503, {
      ok: false,
      code: "DIAGNOSTICS_NOT_CONFIGURED",
      message: "Private diagnostics are not configured for this deployment."
    });
  }

  const auth = req.headers.authorization || "";
  const supplied = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!safeEqual(supplied, expected)) {
    return reply(res, 401, { ok: false, code: "UNAUTHORIZED" });
  }

  const now = Date.now();
  const lastRun = lastRunByInstance.get("global") || 0;
  if (now - lastRun < WINDOW_MS) {
    res.setHeader("Retry-After", String(Math.ceil((WINDOW_MS - (now - lastRun)) / 1000)));
    return reply(res, 429, { ok: false, code: "DIAGNOSTIC_COOLDOWN" });
  }
  lastRunByInstance.set("global", now);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return reply(res, 200, {
      ok: false,
      model: MODEL,
      checks: { diagnosticsAuth: true, geminiKeyConfigured: false, providerGeneration: "not_tested" },
      code: "MISSING_GEMINI_API_KEY"
    });
  }

  const started = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);

  try {
    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey.trim()
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "Reply only with OK." }] }],
          generationConfig: { temperature: 0, maxOutputTokens: 4 }
        }),
        signal: controller.signal
      }
    );

    const durationMs = Date.now() - started;
    if (!upstream.ok) {
      const status = upstream.status;
      let code = "GEMINI_PROVIDER_ERROR";
      if (status === 401 || status === 403) code = "GEMINI_AUTH_OR_ACCESS";
      else if (status === 404) code = "GEMINI_MODEL_UNAVAILABLE";
      else if (status === 429) code = "GEMINI_QUOTA_OR_RATE_LIMIT";
      else if (status >= 500) code = "GEMINI_PROVIDER_UNAVAILABLE";
      // Intentionally do not read or log the provider response body.
      return reply(res, 200, {
        ok: false,
        model: MODEL,
        durationMs,
        checks: { diagnosticsAuth: true, geminiKeyConfigured: true, providerGeneration: "failed" },
        providerHttpStatus: status,
        code
      });
    }

    let data;
    try { data = await upstream.json(); } catch { data = null; }
    const parts = data?.candidates?.[0]?.content?.parts;
    const generatedText = Array.isArray(parts)
      ? parts.some(part => typeof part?.text === "string" && part.text.trim().length > 0)
      : false;

    return reply(res, 200, {
      ok: generatedText,
      model: MODEL,
      durationMs,
      checks: {
        diagnosticsAuth: true,
        geminiKeyConfigured: true,
        providerGeneration: generatedText ? "passed" : "empty_response"
      },
      providerHttpStatus: 200,
      code: generatedText ? "AI_PROVIDER_OK" : "EMPTY_PROVIDER_RESPONSE"
    });
  } catch (error) {
    const timedOut = error?.name === "AbortError";
    return reply(res, 200, {
      ok: false,
      model: MODEL,
      durationMs: Date.now() - started,
      checks: { diagnosticsAuth: true, geminiKeyConfigured: true, providerGeneration: "failed" },
      code: timedOut ? "GEMINI_DIAGNOSTIC_TIMEOUT" : "GEMINI_CONNECTION_FAILED"
    });
  } finally {
    clearTimeout(timeout);
  }
}
