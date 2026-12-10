import { useEffect, useMemo, useRef, useState } from "react";
import { askMiniJuan, DEMO_MODE, MINI_JUAN_LIMITS } from "../lib/miniJuanClient.js";
import MiniJuanAvatar from "./MiniJuanAvatar.jsx";

function createWelcome(content) {
  return { id: "welcome", role: "assistant", content };
}

export default function MiniJuanChat({ content, locale }) {
  const storageKey = `mini-juan-history-${locale}`;
  const [messages, setMessages] = useState(() => {
    const saved = window.sessionStorage.getItem(storageKey);
    if (!saved) return [createWelcome(content.intro)];

    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length ? parsed : [createWelcome(content.intro)];
    } catch {
      return [createWelcome(content.intro)];
    }
  });
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const logRef = useRef(null);
  const messageSequence = useRef(0);

  useEffect(() => {
    window.sessionStorage.setItem(storageKey, JSON.stringify(messages.slice(-10)));
  }, [messages, storageKey]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, status]);

  const avatarMood = useMemo(() => {
    if (status === "thinking" || status === "streaming") return "thinking";
    if (status === "error") return "error";
    return "idle";
  }, [status]);

  const submitMessage = async (value) => {
    const message = value.trim();
    if (!message || status === "thinking" || status === "streaming") return;

    messageSequence.current += 1;
    const sequence = messageSequence.current;
    const userMessage = { id: `user-${sequence}`, role: "user", content: message };
    const assistantId = `assistant-${sequence}`;
    const historicalMessages = messages.map(({ role, content: messageContent }) => ({ role, content: messageContent }));

    setMessages((current) => [...current, userMessage, { id: assistantId, role: "assistant", content: "" }]);
    setInput("");
    setError("");
    setStatus("thinking");

    try {
      await askMiniJuan({
        message,
        history: historicalMessages,
        locale,
        onDelta: (delta) => {
          setStatus("streaming");
          setMessages((current) =>
            current.map((item) => (item.id === assistantId ? { ...item, content: `${item.content}${delta}` } : item)),
          );
        },
      });
      setStatus("idle");
    } catch (requestError) {
      const messageText = requestError instanceof Error ? requestError.message : content.unavailableError;
      setMessages((current) => current.filter((item) => item.id !== assistantId));
      setError(messageText);
      setStatus("error");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitMessage(input);
  };

  return (
    <div className="mini-juan-shell">
      <aside className="mini-juan-side">
        <div className="mini-juan-side__avatar-wrap">
          <MiniJuanAvatar mood={avatarMood} />
        </div>
        <div className="mini-juan-status" aria-live="polite">
          <span className={`status-pulse ${status !== "error" ? "status-pulse--online" : "status-pulse--error"}`} />
          {status === "thinking" || status === "streaming" ? content.thinking : content.online}
        </div>
        <p>{content.description}</p>
        <div className="mini-juan-mode">
          <span className="mini-juan-mode__dot" />
          {DEMO_MODE ? content.demo : content.live}
        </div>
      </aside>

      <div className="mini-juan-chat">
        <div className="mini-juan-chat__topline">
          <div>
            <span className="section-kicker">MINI JUAN / AI</span>
            <strong>{content.contextTitle}</strong>
          </div>
          <MiniJuanAvatar mood={avatarMood} compact />
        </div>

        <div className="mini-juan-log" ref={logRef} role="log" aria-live="polite" aria-label={content.conversationLabel}>
          {messages.map((message) => (
            <div className={`chat-message chat-message--${message.role}`} key={message.id}>
              <span>{message.role === "assistant" ? content.assistantLabel : content.visitorLabel}</span>
              <p>{message.content || (status !== "idle" ? "···" : "")}</p>
            </div>
          ))}
        </div>

        {error ? <p className="mini-juan-error" role="alert">{error}</p> : null}

        <div className="mini-juan-suggestions" aria-label={content.suggestionsLabel}>
          {content.suggestions.map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => submitMessage(suggestion)} disabled={status !== "idle"}>
              {suggestion}
            </button>
          ))}
        </div>

        <form className="mini-juan-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="mini-juan-input">{content.placeholder}</label>
          <textarea
            id="mini-juan-input"
            rows="2"
            maxLength={MINI_JUAN_LIMITS.maxInputCharacters}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onFocus={() => status === "idle" && setStatus("listening")}
            onBlur={() => status === "listening" && setStatus("idle")}
            placeholder={content.placeholder}
            disabled={status === "thinking" || status === "streaming"}
          />
          <div className="mini-juan-form__footer">
            <small>{input.length}/{MINI_JUAN_LIMITS.maxInputCharacters} · {content.privacy}</small>
            <button className="button button--lime" type="submit" disabled={!input.trim() || status === "thinking" || status === "streaming"}>
              {content.send}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
