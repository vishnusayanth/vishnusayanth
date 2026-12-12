"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { api } from "@/lib/api";

const markdownComponents = {
  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  h1: ({ children }) => <h1 className="text-lg font-bold text-ink mt-3 mb-1.5 first:mt-0">{children}</h1>,
  h2: ({ children }) => <h2 className="text-base font-bold text-ink mt-3 mb-1.5 first:mt-0">{children}</h2>,
  h3: ({ children }) => <h3 className="text-sm font-bold text-ink mt-2.5 mb-1 first:mt-0">{children}</h3>,
  ul: ({ children }) => <ul className="list-disc list-outside ml-4 mb-2 space-y-1">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal list-outside ml-4 mb-2 space-y-1">{children}</ol>,
  li: ({ children }) => <li className="pl-0.5">{children}</li>,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accentHover underline hover:opacity-80"
    >
      {children}
    </a>
  ),
  code: ({ className, children }) => {
    const isBlock = /language-/.test(className || "");
    return isBlock ? (
      <code
        className="block rounded-xl px-3 py-2 my-2 text-xs overflow-x-auto code-font text-ink"
        style={{ backgroundColor: "var(--bg-code)" }}
      >
        {children}
      </code>
    ) : (
      <code
        className="rounded px-1.5 py-0.5 text-xs code-font text-cyanAccent"
        style={{ backgroundColor: "var(--bg-code)" }}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => <pre className="my-2">{children}</pre>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-accent pl-3 my-2 text-inkSecondary italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-hairline my-3" />,
  table: ({ children }) => (
    <div className="overflow-x-auto my-2">
      <table className="text-xs border-collapse w-full">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-hairline px-2 py-1 bg-subtle text-left font-semibold text-ink">
      {children}
    </th>
  ),
  td: ({ children }) => <td className="border border-hairline px-2 py-1">{children}</td>,
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! Ask me about anything in the world.",
    },
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function send(e) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setSending(true);
    try {
      const data = await api.post("/genai/chat", { message: text });
      setMessages((m) => [
        ...m,
        { role: "assistant", text: data.response || "…" },
      ]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: `Sorry, I couldn't reach the AI service. (${err.message})`,
          error: true,
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {/* Floating trigger with subtle pulse ring */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Chat with AI assistant"
        title="Chat with AI assistant"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-500/35 hover:scale-105 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl border-2 border-cyan-400/60 animate-pulse-ring pointer-events-none"
          />
        )}
        {open ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.6}
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
            />
          </svg>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="chat-panel fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[26rem] rounded-3xl surface-panel flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-hairline flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/25">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.6}
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-base text-ink leading-tight">
                  AI Assistant
                </p>
                <p className="text-xs text-emeraldAccent flex items-center gap-1.5 code-font">
                  <span className="w-1.5 h-1.5 rounded-full bg-emeraldAccent animate-pulse" />
                  <span>online</span>
                </p>
                <p className="text-[10px] text-inkMuted mt-0.5">
                  Free tier model — responses may be slow
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI chat"
              className="w-8 h-8 rounded-full text-inkMuted hover:text-ink hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="h-80 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm whitespace-pre-wrap shadow-sm"
                      : m.error
                        ? "bg-dangerSoft text-danger rounded-bl-sm"
                        : "bg-subtle text-ink rounded-bl-sm border border-hairline"
                  }`}
                >
                  {m.role === "user" || m.error ? (
                    m.text
                  ) : (
                    <ReactMarkdown components={markdownComponents}>{m.text}</ReactMarkdown>
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <div className="bg-subtle border border-hairline text-inkMuted px-4 py-2.5 rounded-2xl rounded-bl-sm text-xs code-font animate-pulse">
                  thinking…
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={send} className="p-3 border-t border-hairline flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 px-4 py-2.5 rounded-full editorial-input text-sm"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-full btn-primary text-sm font-medium disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}
