"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Terminal as TerminalIcon, X } from "lucide-react";
import {
  runTerminalCommand,
  TERMINAL_COMMANDS,
  type TerminalEntry,
} from "@/lib/terminal";
import { usePreferences } from "@/components/layout/PreferencesProvider";

const WELCOME_ENTRIES: TerminalEntry[] = [
  {
    kind: "output",
    lines: [
      "HARSHA Portfolio Terminal (read-only literal commands)",
      "Type `help` for available commands. No real shell execution.",
    ],
  },
];

export function TerminalModal() {
  const { terminalOpen, setTerminalOpen } = usePreferences();
  const [entries, setEntries] = useState<TerminalEntry[]>(WELCOME_ENTRIES);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!terminalOpen) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTerminalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [terminalOpen, setTerminalOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "auto" });
  }, [entries, terminalOpen]);

  if (!terminalOpen) return null;

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    const result = runTerminalCommand(trimmed);
    if (result.clear) {
      setEntries(WELCOME_ENTRIES);
      setCommand("");
      return;
    }

    const cmdEntry: TerminalEntry = { kind: "command", lines: [`$ ${trimmed}`] };
    setEntries((prev) => [
      ...prev,
      cmdEntry,
      ...(result.entry ? [result.entry] : []),
    ]);
    setCommand("");

    if (result.exit) {
      setTimeout(() => setTerminalOpen(false), 350);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    execute(command);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
      onClick={(event) => {
        if (event.target === event.currentTarget) setTerminalOpen(false);
      }}
    >
      <div className="flex h-[520px] max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#070a10] text-slate-200 shadow-2xl">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0d111a] px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
            <TerminalIcon className="h-4 w-4" aria-hidden="true" />
            <span>harsha@portfolio:~ (read-only)</span>
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(false)}
            aria-label="Close terminal"
            className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Quick commands */}
        <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#0a0e16] px-4 py-2">
          {TERMINAL_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => execute(cmd)}
              className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output log */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {entries.map((entry, idx) => (
            <div
              key={`${entry.kind}-${idx}`}
              className={
                entry.kind === "command"
                  ? "text-cyan-300"
                  : entry.kind === "error"
                    ? "text-rose-300"
                    : "text-slate-300"
              }
            >
              {entry.lines.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap break-words">
                  {line || "\u00A0"}
                </div>
              ))}
              {entry.link && (
                <div className="mt-1">
                  <Link
                    href={entry.link.href}
                    onClick={() => setTerminalOpen(false)}
                    className="text-sky-400 underline underline-offset-2 hover:text-sky-300"
                  >
                    → {entry.link.label}
                  </Link>
                </div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-[#0a0e16] px-4 py-3 font-mono text-xs"
        >
          <span className="text-cyan-400" aria-hidden="true">$</span>
          <label htmlFor="terminal-command-input" className="sr-only">
            Terminal command
          </label>
          <input
            ref={inputRef}
            id="terminal-command-input"
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && history.length > 0) {
                e.preventDefault();
                const next = Math.min(history.length - 1, historyIndex + 1);
                setHistoryIndex(next);
                setCommand(history[next]);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                if (historyIndex <= 0) {
                  setHistoryIndex(-1);
                  setCommand("");
                } else {
                  const next = historyIndex - 1;
                  setHistoryIndex(next);
                  setCommand(history[next]);
                }
              }
            }}
            placeholder="Type help, projects, project chatbot-plus..."
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded bg-blue-600 px-3 py-1 font-sans text-xs font-semibold text-white hover:bg-blue-500"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
