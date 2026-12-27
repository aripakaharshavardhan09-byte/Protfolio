"use client";

import Link from "next/link";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { ArrowLeft, CheckCircle2, ImagePlus, RotateCcw, Trash2, Upload } from "lucide-react";
import { Portrait } from "@/components/ui/Portrait";
import { ALLOWED_IMAGE_MIME_TYPES, MAX_PHOTO_BYTES } from "@/lib/photo-validation";

interface PhotoEditorProps {
  initialSrc: string | null;
  initialPosition: string;
}

function parseCoords(pos: string): { x: number; y: number } {
  const match = pos.match(/^(\d{1,3})%\s+(\d{1,3})%$/);
  if (!match) return { x: 50, y: 20 };
  return {
    x: Math.min(100, Math.max(0, Number(match[1]))),
    y: Math.min(100, Math.max(0, Number(match[2]))),
  };
}

export function PhotoEditor({ initialSrc, initialPosition }: PhotoEditorProps) {
  const coords = parseCoords(initialPosition);
  const [savedSrc, setSavedSrc] = useState<string | null>(initialSrc);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [posX, setPosX] = useState(coords.x);
  const [posY, setPosY] = useState(coords.y);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [version, setVersion] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const objectPosition = `${posX}% ${posY}%`;

  const acceptFile = (file: File | undefined) => {
    if (!file) return;
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
      setStatus({
        kind: "error",
        text: "Unsupported file type. Choose a JPEG, PNG, or WebP image (no SVG).",
      });
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setStatus({
        kind: "error",
        text: "Image exceeds the 5 MB maximum size.",
      });
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setStatus(null);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    acceptFile(event.target.files?.[0]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    acceptFile(event.dataTransfer.files?.[0]);
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const formData = new FormData();
      if (selectedFile) {
        formData.append("photo", selectedFile);
      }
      formData.append("objectPosition", objectPosition);

      const res = await fetch("/api/owner/photo", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save profile photo.");
      }

      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setSelectedFile(null);
      setSavedSrc(data.src);
      setVersion((v) => v + 1);
      setStatus({
        kind: "ok",
        text: data.message || "Photo saved to public/images/profile.webp and metadata stripped.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        text: error instanceof Error ? error.message : "Could not save photo.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setSelectedFile(null);
    const initial = parseCoords(initialPosition);
    setPosX(initial.x);
    setPosY(initial.y);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setStatus(null);
  };

  const handleResetToPlaceholder = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/owner/photo", { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to reset photo.");
      }
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setSelectedFile(null);
      setSavedSrc(null);
      setStatus({
        kind: "ok",
        text: "Reset to AHV initials placeholder.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        text: error instanceof Error ? error.message : "Reset failed.",
      });
    } finally {
      setSaving(false);
    }
  };

  const displaySrc = previewUrl ?? (savedSrc ? `${savedSrc}?v=${version}` : null);

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </div>

      <header className="space-y-2 border-b border-[var(--glass-rim)] pb-6">
        <span className="inline-flex rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-0.5 font-tech text-[11px] uppercase tracking-wider text-amber-300">
          Development Only · Loopback Protected
        </span>
        <h1 className="font-heading text-3xl font-bold text-[var(--text)]">
          Local Profile Photo Editor
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Upload a JPEG, PNG, or WebP portrait (max 5 MB). Saved files are auto-oriented, resized, metadata-stripped, encoded to WebP, and persisted locally to{" "}
          <code className="font-tech text-xs text-[var(--text)]">public/images/profile.webp</code>
          {" "}plus an updated transparent hero cutout{" "}
          <code className="font-tech text-xs text-[var(--text)]">public/images/profile-cutout.webp</code>.
          This route and API return HTTP 404 in production.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* Preview */}
        <div className="space-y-4 md:col-span-5">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Live Portrait Preview (3:4 &amp; Circle)
          </p>
          <Portrait
            overrideSrc={displaySrc}
            overridePosition={objectPosition}
            sizes="300px"
            className="aspect-[3/4] w-full max-w-[280px] rounded-2xl shadow-xl"
          />
          <div className="flex items-center gap-3">
            <Portrait
              overrideSrc={displaySrc}
              overridePosition={objectPosition}
              sizes="72px"
              className="h-16 w-16 rounded-full"
            />
            <span className="text-xs text-[var(--muted)]">
              Position: <code className="font-mono text-[var(--text-secondary)]">{objectPosition}</code>
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6 md:col-span-7">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
              dragging
                ? "border-[var(--accent-cyan)] bg-[var(--accent-soft)]"
                : "border-[var(--border-strong)] bg-[var(--bg-elevated)]/60"
            }`}
          >
            <ImagePlus className="mb-3 h-8 w-8 text-[var(--accent-cyan)]" aria-hidden="true" />
            <p className="text-sm font-medium text-[var(--text)]">
              Drag &amp; drop a photo here, or choose a file
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              JPEG, PNG, or WebP · Max 5 MB
            </p>
            <input
              ref={fileInputRef}
              id="owner-photo-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent-cyan)]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Choose Photo</span>
            </button>
            {selectedFile && (
              <p className="mt-2 font-mono text-[11px] text-[var(--accent-cyan)]">
                Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
              </p>
            )}
          </div>

          <div className="editorial-card space-y-4 rounded-2xl p-5">
            <h2 className="font-display text-sm font-semibold text-[var(--text)]">
              Crop / Focal Position
            </h2>
            <label className="block space-y-1.5 text-xs text-[var(--text-secondary)]">
              <div className="flex justify-between">
                <span>Horizontal (X)</span>
                <span className="font-mono">{posX}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={posX}
                onChange={(e) => setPosX(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </label>
            <label className="block space-y-1.5 text-xs text-[var(--text-secondary)]">
              <div className="flex justify-between">
                <span>Vertical (Y)</span>
                <span className="font-mono">{posY}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={posY}
                onChange={(e) => setPosY(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </label>
          </div>

          {status && (
            <div
              role="status"
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs ${
                status.kind === "ok"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-200"
              }`}
            >
              {status.kind === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>{status.text}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || (!selectedFile && !savedSrc)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-45"
            >
              <span>{saving ? "Saving..." : "Save Photo"}</span>
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Cancel
            </button>
            <button
              type="button"
              onClick={handleResetToPlaceholder}
              disabled={saving || !savedSrc}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 px-4 py-2.5 text-xs font-medium text-rose-300 hover:bg-rose-500/10 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Reset to AHV Placeholder
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
