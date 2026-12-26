"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ChevronLeft, ChevronRight, FileText, Sparkles } from "lucide-react";
import { SceneFallback } from "@/components/scenes/SceneFallback";

const ProjectScene = dynamic(
  () => import("@/components/scenes/ProjectScene").then((m) => m.ProjectScene),
  {
    ssr: false,
    loading: () => <SceneFallback variant="rag" label="Loading RAG illustration" />,
  },
);

const STAGES = [
  {
    title: "1. Sample Document (OCR)",
    badge: "Extraction",
    detail:
      "Fictitious source excerpt: \"Campus Lab Policy: Equipment returns are due within 48 hours of checkout.\"",
    explanation:
      "In the documented architecture, Python/FastAPI extracts readable text from uploaded PDFs or scanned images via OCR.",
  },
  {
    title: "2. Text Chunking",
    badge: "Preparation",
    detail:
      "Chunk A: \"Equipment returns are due within 48 hours...\" · Chunk B: \"Late notices are sent via lab portal.\"",
    explanation:
      "Long documents are divided into smaller overlapping passages so semantic retrieval stays focused and accurate.",
  },
  {
    title: "3. Embeddings",
    badge: "Vectorization",
    detail: "Chunk A → [0.18, -0.42, 0.77, ...] (conceptual vector representation)",
    explanation:
      "Each chunk is converted into a numeric embedding vector that captures meaning rather than exact keyword overlap.",
  },
  {
    title: "4. pgvector Retrieval",
    badge: "Semantic Search",
    detail: "Query: \"When must lab gear be returned?\" → Top match: Chunk A (conceptual rank #1)",
    explanation:
      "PostgreSQL with pgvector ranks stored chunks by similarity to retrieve relevant grounding context for the user query.",
  },
  {
    title: "5. Groq LLM Cited Answer",
    badge: "Grounded Output",
    detail:
      "Answer: \"Equipment must be returned within 48 hours of checkout.\" [Source: Sample Policy · Chunk A]",
    explanation:
      "The retrieved passage is passed to the Groq LLM to synthesize a concise answer with source reference.",
  },
];

export function RagSimulation() {
  const [stage, setStage] = useState(0);
  const current = STAGES[stage];

  return (
    <div className="editorial-card space-y-5 rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[var(--text)]">
            Interactive RAG Pipeline Illustration
          </h2>
        </div>
        <span className="rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sky-300">
          Conceptual simulation · Fictional sample document
        </span>
      </div>

      <div className="h-[220px] w-full sm:h-[250px]">
        <ProjectScene variant="rag" stageIndex={stage} />
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="RAG pipeline stages">
        {STAGES.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={stage === idx}
            onClick={() => setStage(idx)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              stage === idx
                ? "border-sky-400 bg-sky-500/20 text-[var(--text)]"
                : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {item.badge}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
          <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <span>{current.title}</span>
        </div>
        <p className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 p-3 font-mono text-xs text-sky-200">
          {current.detail}
        </p>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          {current.explanation}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStage((s) => Math.max(0, s - 1))}
          disabled={stage === 0}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </button>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          Stage {stage + 1} of {STAGES.length}
        </span>
        <button
          type="button"
          onClick={() => setStage((s) => Math.min(STAGES.length - 1, s + 1))}
          disabled={stage === STAGES.length - 1}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
