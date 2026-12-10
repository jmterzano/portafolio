import { createHash } from "node:crypto";
import {
  createMiniJuanInstructions,
  getDemoAnswer,
  getSafetyMessage,
  hasPromptInjectionSignal,
  MINI_JUAN_LIMITS,
  normalizeMessage,
  sanitizeHistory,
} from "../../shared/miniJuanRules.js";

// This limiter is intentionally lightweight and holds no conversation content.
// The OpenAI project hard-spend limit remains the mandatory production guardrail.
const requestWindows = new Map();

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function numberFromEnv(name, fallback, min, max) {
  const parsed = Number.parseInt(process.env[name] ?? "", 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(parsed, min), max);
}

function isAllowedOrigin(request, context) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const allowed = new Set();
  const requestOrigin = new URL(request.url).origin;
  allowed.add(requestOrigin);

  [context?.site?.url, process.env.URL, process.env.DEPLOY_PRIME_URL, process.env.SITE_URL]
    .filter(Boolean)
    .forEach((url) => {
      try {
        allowed.add(new URL(url).origin);
      } catch {
        // An invalid optional URL must not weaken the origin check.
      }
    });

  return allowed.has(origin);
}

function getRateKey(ip) {
  return createHash("sha256").update(`${process.env.MINI_JUAN_RATE_SALT ?? "mini-juan"}:${ip ?? "unknown"}`).digest("hex");
}

function reserveRequestSlot(ip, limit) {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const key = getRateKey(ip);
  const current = requestWindows.get(key);

  for (const [storedKey, storedValue] of requestWindows) {
    if (now - storedValue.startedAt > windowMs) requestWindows.delete(storedKey);
  }

  if (!current || now - current.startedAt > windowMs) {
    requestWindows.set(key, { startedAt: now, count: 1 });
    return { allowed: true, retryAfter: 0 };
  }

  if (current.count >= limit) {
    return { allowed: false, retryAfter: Math.ceil((windowMs - (now - current.startedAt)) / 1000) };
  }

  current.count += 1;
  requestWindows.set(key, current);
  return { allowed: true, retryAfter: 0 };
}

async function moderateInput(message, apiKey) {
  if (process.env.MINI_JUAN_ENABLE_MODERATION === "false") return { flagged: false };

  const response = await fetch("https://api.openai.com/v1/moderations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model: "omni-moderation-latest", input: message }),
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error("moderation_unavailable");
  }

  const body = await response.json();
  return { flagged: Boolean(body.results?.[0]?.flagged) };
}

function toInputMessage(item) {
  return {
    role: item.role,
    content: [{ type: "input_text", text: item.content }],
  };
}

export default async (request, context) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { Allow: "POST, OPTIONS", "Cache-Control": "no-store" } });
  }

  if (request.method !== "POST") {
    return json({ message: "Method not allowed." }, 405);
  }

  if (!isAllowedOrigin(request, context)) {
    return json({ message: "Origin not allowed." }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 24000) {
    return json({ message: "Request too large." }, 413);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ message: "A JSON request body is required." }, 400);
  }

  const locale = payload?.locale === "en" ? "en" : "es";
  const rawMessage = typeof payload?.message === "string" ? payload.message : "";
  const message = normalizeMessage(rawMessage);
  const history = sanitizeHistory(payload?.history);

  if (!message) {
    return json({ message: locale === "en" ? "Write a question first." : "Escribí una pregunta primero." }, 400);
  }

  if (rawMessage.length > MINI_JUAN_LIMITS.maxInputCharacters || history.some((item) => hasPromptInjectionSignal(item.content)) || hasPromptInjectionSignal(message)) {
    return json({ message: getSafetyMessage(locale) }, 400);
  }

  if (process.env.MINI_JUAN_DEMO_MODE === "true") {
    return json({ answer: getDemoAnswer(message, locale), mode: "demo" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL;
  if (!apiKey || !model) {
    return json(
      {
        message:
          locale === "en"
            ? "Mini Juan is not configured for live mode yet. Use local demo mode while OPENAI_API_KEY and OPENAI_MODEL are configured in Netlify."
            : "Mini Juan todavía no está configurado para el modo en vivo. Usá el modo demo local mientras se configuran OPENAI_API_KEY y OPENAI_MODEL en Netlify.",
      },
      503,
    );
  }

  const maxRequests = numberFromEnv(
    "MINI_JUAN_MAX_REQUESTS_PER_HOUR",
    MINI_JUAN_LIMITS.maxRequestsPerHour,
    1,
    30,
  );
  const rate = reserveRequestSlot(context?.ip, maxRequests);
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({ message: locale === "en" ? "Mini Juan has reached this hour's request limit. Please try again later." : "Mini Juan alcanzó el límite de consultas de esta hora. Probá de nuevo más tarde." }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          "Retry-After": String(rate.retryAfter),
        },
      },
    );
  }

  try {
    const moderation = await moderateInput(message, apiKey);
    if (moderation.flagged) {
      return json({ message: locale === "en" ? "I can't help with that request, but I can answer questions about Juan's professional profile." : "No puedo ayudar con esa consulta, pero sí responder preguntas sobre el perfil profesional de Juan." }, 422);
    }
  } catch {
    return json({ message: locale === "en" ? "Mini Juan's safety check is temporarily unavailable. Please try again shortly." : "El control de seguridad de Mini Juan no está disponible temporalmente. Probá nuevamente en unos instantes." }, 503);
  }

  const maxOutputTokens = numberFromEnv(
    "MINI_JUAN_MAX_OUTPUT_TOKENS",
    MINI_JUAN_LIMITS.maxOutputTokens,
    80,
    500,
  );
  const input = [...history, { role: "user", content: message }].map(toInputMessage);

  let upstream;
  try {
    upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        instructions: createMiniJuanInstructions(locale),
        input,
        max_output_tokens: maxOutputTokens,
        stream: true,
      }),
      signal: AbortSignal.timeout(30000),
    });
  } catch {
    return json({ message: locale === "en" ? "Mini Juan couldn't reach the AI service. Please try again shortly." : "Mini Juan no pudo conectarse al servicio de IA. Probá nuevamente en unos instantes." }, 503);
  }

  if (!upstream.ok || !upstream.body) {
    const status = upstream.status === 429 ? 429 : 503;
    return json({ message: status === 429 ? (locale === "en" ? "Mini Juan is busy right now. Please wait a moment before trying again." : "Mini Juan está ocupado en este momento. Esperá un instante antes de volver a intentar.") : (locale === "en" ? "Mini Juan is temporarily unavailable. Please try again shortly." : "Mini Juan no está disponible temporalmente. Probá nuevamente en unos instantes.") }, status);
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
      "X-Content-Type-Options": "nosniff",
    },
  });
};

export const config = {
  path: "/api/mini-juan",
};
