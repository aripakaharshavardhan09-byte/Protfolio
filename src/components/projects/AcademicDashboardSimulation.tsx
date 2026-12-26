"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

const SAMPLE_RECORDS = [
  { id: "SYN-101", name: "Sample Student A", branch: "AI & ML", attendance: 92, avgMarks: 84, risk: "Low" },
  { id: "SYN-102", name: "Sample Student B", branch: "AI & ML", attendance: 71, avgMarks: 62, risk: "Watch" },
  { id: "SYN-103", name: "Sample Student C", branch: "CSE", attendance: 88, avgMarks: 79, risk: "Low" },
  { id: "SYN-104", name: "Sample Student D", branch: "CSE", attendance: 61, avgMarks: 48, risk: "High" },
  { id: "SYN-105", name: "Sample Student E", branch: "ECE", attendance: 84, avgMarks: 74, risk: "Low" },
  { id: "SYN-106", name: "Sample Student F", branch: "ECE", attendance: 68, avgMarks: 56, risk: "Watch" },
];

const BRANCHES = ["All", "AI & ML", "CSE", "ECE"] as const;

export function AcademicDashboardSimulation() {
  const [branch, setBranch] = useState<(typeof BRANCHES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_RECORDS.filter((record) => {
      const matchBranch = branch === "All" || record.branch === branch;
      const matchQuery =
        !q ||
        record.name.toLowerCase().includes(q) ||
        record.id.toLowerCase().includes(q) ||
        record.risk.toLowerCase().includes(q);
      return matchBranch && matchQuery;
    });
  }, [branch, query]);

  return (
    <div className="editorial-card space-y-5 rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-[var(--text)]">
          CTPO Module UI Illustration
        </h2>
        <span className="rounded-full border border-indigo-400/35 bg-indigo-500/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-indigo-300">
          Sample visualization — not real student data
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter sample records by branch">
          {BRANCHES.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranch(b)}
              aria-pressed={branch === b}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                branch === b
                  ? "border-indigo-400 bg-indigo-500/20 text-[var(--text)]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <label className="relative flex items-center">
          <span className="sr-only">Search synthetic records</span>
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter ID or risk tier..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] py-2 pl-9 pr-3 text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-indigo-400 focus:outline-none sm:w-56"
          />
        </label>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead className="bg-[var(--bg-elevated)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Branch</th>
              <th className="px-4 py-3 font-medium">Attendance</th>
              <th className="px-4 py-3 font-medium">Avg Marks</th>
              <th className="px-4 py-3 font-medium">Risk Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((record) => (
              <tr key={record.id} className="hover:bg-[var(--bg-elevated)]/50">
                <td className="px-4 py-3 font-mono text-xs text-[var(--text-muted)]">{record.id}</td>
                <td className="px-4 py-3 font-medium text-[var(--text)]">{record.name}</td>
                <td className="px-4 py-3 text-[var(--text-secondary)]">{record.branch}</td>
                <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">{record.attendance}%</td>
                <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">{record.avgMarks}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      record.risk === "High"
                        ? "bg-rose-500/15 text-rose-300"
                        : record.risk === "Watch"
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {record.risk}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-xs text-[var(--text-muted)]">
                  No matching synthetic records.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
