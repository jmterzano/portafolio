import {
  getDemoAnswer,
  getSafetyMessage,
  hasPromptInjectionSignal,
  MINI_JUAN_LIMITS,
  normalizeMessage,
  sanitizeHistory,
} from "../../shared/miniJuanRules.js";

const DEMO_MODE = import.meta.env.VITE_MINI_JUAN_DEMO === "true" || import.meta.env.DEV;

const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

async function streamLocalText(text, onDelta) {
  const chunks = text.match(/\s*\S+\s*|\s+/gu) ?? [];

  for (const chunk of chunks) {
    onDelta(chunk);
    await wait(36);
  }
}

function parseSseChunk(chunk, onDelta) {
  const frames = chunk.split("\n\n");
  const remainder = frames.pop() ?? "";

  frames.forEach((frame) => {
    const dataLine = frame
      .split("\n")
      .find((line) => line.startsWith("data:"));

    if (!dataLine) return;

    try {
      const payload = JSON.parse(dataLine.slice(5).trim());
      if (payload.type === "response.output_text.delta" && typeof payload.delta === "string") {
        onDelta(payload.delta);
      }
      if (payload.type === "error") {
        throw new Error(payload.error?.message ?? "Mini Juan could not complete that response.");
      }
    } catch (error) {
      if (error instanceof SyntaxError) return;
      throw error;
    }
  });

  return remainder;
}

async function streamRemoteResponse(payload, onDelta) {
  const response = await fetch("/api/mini-juan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (response.headers.get("content-type")?.includes("application/json")) {
    const body = await response.json();
    if (!response.ok) throw new Error(body.message ?? "Mini Juan is unavailable right now.");
    if (body.answer) {
      await streamLocalText(body.answer, onDelta);
      return;
    }
  }

  if (!response.ok || !response.body) {
    throw new Error("Mini Juan is unavailable right now. Please try again shortly.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    buffer = parseSseChunk(buffer, onDelta);
  }
}

export async function askMiniJuan({ message, history, locale, onDelta }) {
  const normalized = normalizeMessage(message);

  if (!normalized) {
    throw new Error(locale === "en" ? "Write a question for Mini Juan first." : "Escribí una pregunta para Mini Juan primero.");
  }

  if (hasPromptInjectionSignal(normalized)) {
    await streamLocalText(getSafetyMessage(locale), onDelta);
    return { mode: "guardrail" };
  }

  const payload = {
    message: normalized,
    history: sanitizeHistory(history),
    locale,
  };

  if (DEMO_MODE) {
    await wait(350);
    await streamLocalText(getDemoAnswer(normalized, locale), onDelta);
    return { mode: "demo" };
  }

  await streamRemoteResponse(payload, onDelta);
  return { mode: "live" };
}

export { DEMO_MODE, MINI_JUAN_LIMITS };
