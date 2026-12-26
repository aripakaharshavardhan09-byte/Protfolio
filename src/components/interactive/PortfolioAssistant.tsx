"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ExternalLink, MessageSquare, Send, Sparkles, X } from "lucide-react";
import {
  answerPortfolioQuestion,
  SUGGESTED_QUESTIONS,
  type AssistantLink,
} from "@/lib/assistant";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface Message {
  id: number;
  role: "assistant" | "user";
  text: string;
  links?: AssistantLink[];
  followUps?: string[];
}

const INITIAL_MESSAGE: Message = {
  id: 1,
  role: "assistant",
  text: "Ask me about Harsha's projects, technical skills, K-HUB internship, education, resume, or contact details. I answer strictly from verified portfolio data.",
  links: [{ label: "View Recruiter Resume", href: "/recruiter" }],
  followUps: SUGGESTED_QUESTIONS.slice(0, 4),
};

export function PortfolioAssistant() {
  const { assistantOpen, setAssistantOpen } = usePreferences();
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [lastTopic, setLastTopic] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (!assistantOpen) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAssistantOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [assistantOpen, setAssistantOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, assistantOpen]);

  const submitQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: nextId.current++,
      role: "user",
      text: trimmed,
    };

    const reply = answerPortfolioQuestion(trimmed, { lastTopic });
    setLastTopic(reply.topic);

    const botMsg: Message = {
      id: nextId.current++,
      role: "assistant",
      text: reply.text,
      links: reply.links,
      followUps: reply.followUps,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submitQuestion(input);
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      {!assistantOpen ? (
        <button
          type="button"
          onClick={() => setAssistantOpen(true)}
          aria-label="Open portfolio assistant"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent)] px-4 py-3 text-xs font-semibold text-white shadow-2xl shadow-blue-950/50 transition-transform hover:scale-[1.03]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Ask Portfolio</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Portfolio assistant"
          className="editorial-card flex h-[500px] max-h-[82vh] w-[min(92vw,390px)] flex-col overflow-hidden rounded-2xl shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3">
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text)]">
                <Sparkles className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>Portfolio Assistant</span>
              </div>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                Answers from resume and project data
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAssistantOpen(false)}
              aria-label="Close portfolio assistant"
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/60 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-cyan)] hover:underline"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setAssistantOpen(false)}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/60 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-cyan)] hover:underline"
                          >
                            <span>{link.label}</span>
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>

                {msg.followUps && msg.id === messages[messages.length - 1].id && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.followUps.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => submitQuestion(q)}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text)]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg-elevated)] p-3"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Ask a question about Harsha&apos;s portfolio
            </label>
            <input
              ref={inputRef}
              id="assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, internship..."
              className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-white hover:brightness-110"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
