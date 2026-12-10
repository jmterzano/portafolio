import { useEffect, useRef, useState } from "react";
import { askMiniJuan, DEMO_MODE, MINI_JUAN_LIMITS } from "../lib/miniJuanClient.js";
import { createPortal } from "react-dom";
import "./mini-juan-dock.css";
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
  const [dockOpen, setDockOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    window.sessionStorage.setItem(storageKey, JSON.stringify(messages.slice(-10)));
  }, [messages, storageKey]);

  useEffect(() => {
    if (dockOpen) closeRef.current?.focus({ preventScroll: true });
  }, [dockOpen]);

  const avatarMood = status === "streaming" ? "speaking" : status;
  const statusLabel = { thinking: content.thinking, streaming: content.speaking, error: content.offline }[status] ?? content.online;
  const busy = status === "thinking" || status === "streaming";

  const submitMessage = async (value) => {
    const message = value.trim();
    if (!message || status === "thinking" || status === "streaming") return;

    const sequence = crypto.randomUUID();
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

  const chatProps = { content, messages, input, setInput, status, setStatus, error, busy, avatarMood, submitMessage, handleSubmit };

  return (
    <>
      <div className="mini-juan-shell">
        <aside className="mini-juan-side">
          <div className="mini-juan-side__avatar-wrap">
            <MiniJuanAvatar mood={avatarMood} />
          </div>
          <div className="mini-juan-status" aria-live={dockOpen ? "off" : "polite"}>
            <span className={`status-pulse ${status !== "error" ? "status-pulse--online" : "status-pulse--error"}`} />
            {statusLabel}
          </div>
          <p>{content.description}</p>
          <div className="mini-juan-mode">
            <span className="mini-juan-mode__dot" />
            {DEMO_MODE ? content.demo : content.live}
          </div>
        </aside>

        <ChatConversation {...chatProps} announce={!dockOpen} />
      </div>
      {createPortal(<>
        <button type="button" className="mini-dock-trigger" popoverTarget="mini-dock" aria-controls="mini-dock"
          aria-expanded={dockOpen} aria-label={dockOpen ? content.closeChat : content.openChat}>
          <span className="mini-dock-greeting">{content.greeting}</span>
          <MiniJuanAvatar mood={avatarMood} />
        </button>
        <div id="mini-dock" popover="auto" className="mini-dock" role="dialog" aria-labelledby="mini-dock-name"
          onToggle={(event) => setDockOpen(event.currentTarget.matches(":popover-open"))}>
          <div className="mini-dock-heading">
            <MiniJuanAvatar mood={avatarMood} compact />
            <div><strong id="mini-dock-name">Mini Juan</strong><small>{busy || status === "error" ? statusLabel : DEMO_MODE ? content.demo : content.live}</small></div>
            <button ref={closeRef} type="button" popoverTarget="mini-dock" popoverTargetAction="hide" aria-label={content.closeChat}>×</button>
          </div>
          {dockOpen && <ChatConversation {...chatProps} docked announce />}
        </div>
      </>, document.body)}
    </>
  );
}

function ChatConversation({ content, messages, input, setInput, status, setStatus, error, busy, avatarMood, submitMessage, handleSubmit, docked = false, announce }) {
  const inputId = docked ? "mini-dock-input" : "mini-juan-input";
  const logRef = useRef(null);
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, status]);

  return (
    <div className="mini-juan-chat">
      {!docked && <div className="mini-juan-chat__topline">
        <div>
          <span className="section-kicker">MINI JUAN / AI</span>
          <strong>{content.contextTitle}</strong>
        </div>
        <MiniJuanAvatar mood={avatarMood} compact />
      </div>}

      <div className="mini-juan-log" ref={logRef} role="log" aria-live={announce ? "polite" : "off"} aria-label={content.conversationLabel}>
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
          <button key={suggestion} type="button" onClick={() => submitMessage(suggestion)} disabled={busy}>
            {suggestion}
          </button>
        ))}
      </div>

      <form className="mini-juan-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor={inputId}>{content.placeholder}</label>
        <textarea
          id={inputId}
          rows="2"
          maxLength={MINI_JUAN_LIMITS.maxInputCharacters}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onFocus={() => status === "idle" && setStatus("listening")}
          onBlur={() => status === "listening" && setStatus("idle")}
          placeholder={content.placeholder}
          disabled={busy}
        />
        <div className="mini-juan-form__footer">
          <small>{input.length}/{MINI_JUAN_LIMITS.maxInputCharacters} · {content.privacy}</small>
          <button className="button button--lime" type="submit" disabled={!input.trim() || busy}>
            {content.send}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>
    </div>
  );
}
