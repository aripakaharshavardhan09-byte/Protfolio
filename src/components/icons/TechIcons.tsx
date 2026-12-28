import {
  Brain,
  Code2,
  Cpu,
  KeyRound,
  Network,
  Radio,
  Sparkles,
} from "lucide-react";

/**
 * Clean, lightweight, zero-network SVG brand symbols mapped strictly to
 * Harsha's verified Technical Skills & sub-skills.
 */
export function TechLogo({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const key = name.toLowerCase();

  if (key === "python") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M11.9 2C6.8 2 7.2 4.2 7.2 4.2V6.5H12.1V7.2H5.3S2 6.8 2 11.9c0 5.1 2.9 4.9 2.9 4.9h1.7v-2.4s-.1-2.9 2.8-2.9h4.8s2.7 0 2.7-2.6V4.6S17.3 2 11.9 2ZM9.2 3.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" fill="#3776AB" />
        <path d="M12.1 22c5.1 0 4.7-2.2 4.7-2.2v-2.3h-4.9v-.7h6.8s3.3.4 3.3-4.7c0-5.1-2.9-4.9-2.9-4.9h-1.7v2.4s.1 2.9-2.8 2.9H9.8s-2.7 0-2.7 2.6v4.3S6.7 22 12.1 22Zm2.7-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" fill="#FFD43B" />
      </svg>
    );
  }

  if (key === "javascript") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
        <path d="M11.2 16.9c0 1.8-1 2.6-2.5 2.6-1.3 0-2.1-.7-2.5-1.5l1.3-.8c.3.5.5.8 1.1.8.6 0 .9-.2.9-1.1v-5.7h1.7v5.7Zm5.2 2.6c-1.5 0-2.5-.7-3-1.7l1.3-.8c.4.6.8 1 1.6 1 .7 0 1.1-.3 1.1-.8 0-.6-.4-.8-1.2-1.1l-.4-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.4 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.5.6 2.3 1.3 2.3 2.7 0 1.5-1.2 2.4-2.8 2.4Z" fill="#101018" />
      </svg>
    );
  }

  if (key.startsWith("java")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M9.4 17.8s-.8.5.6.7c1.8.2 2.7.2 4.7-.2 0 0 .5.3 1.3.6-4.5 1.9-10.2-.1-6.6-1.1Zm-.5-2.4s-.9.7.5.8c1.9.2 3.4.2 6-.3 0 0 .4.4 1 .6-5.4 1.6-11.4.1-7.5-1.1Z" fill="#5382A1" />
        <path d="M13.5 11.4c1 1.1-.3 2.1-.3 2.1s2.6-1.3 1.4-3c-1.1-1.5-1.9-2.3 2.6-4.9 0 0-7.2 1.8-3.7 5.8Z" fill="#E76F00" />
        <path d="M17.9 19.6s.7.6-.8 1c-2.7.8-11.2 1.1-13.6 0-.8-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-.9-.7-6 1.3-2.6 1.9 9.4 1.5 17.1-.7 14.9-1.8Z" fill="#5382A1" />
        <path d="M12.3 2s3.5 3.5-3.3 8.9c-5.4 4.3-1.2 6.8 0 9.6-3.1-2.8-5.4-5.3-3.9-7.6C7.3 9.5 13.7 7.8 12.3 2Z" fill="#E76F00" />
      </svg>
    );
  }

  if (key === "html") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#E34F26" />
        <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12Z" fill="#EF652A" />
        <path d="M7.5 7.5h9l-.2 2H9.6l.2 2h6.3l-.5 5.2-3.6 1.1-3.6-1.1-.2-2.6h2l.1 1.1 1.7.5 1.7-.5.2-2H8l-.5-5.7Z" fill="#F8FAFC" />
      </svg>
    );
  }

  if (key === "css") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#1572B6" />
        <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12Z" fill="#33A9DC" />
        <path d="M7.5 7.5h9l-.2 2H11l-.1 1.8h5.2l-.5 5.4-3.6 1.1-3.6-1.1-.2-2.4h2l.1 1 1.7.5 1.7-.5.2-2.1H7.9l.1-1.9h5.6l.2-1.8H7.3l.2-2Z" fill="#F8FAFC" />
      </svg>
    );
  }

  if (key === "react.js" || key === "react") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#22D3EE" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key === "node.js" || key === "node") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M12 2 3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2Z" fill="#339933" fillOpacity="0.2" stroke="#5FA04E" strokeWidth="1.5" />
        <path d="M9.6 15.2V8.8l4.8 6.4V8.8" stroke="#83CD29" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key === "express.js" || key === "express") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M6.8 14.8v-5.6h3.2M6.8 12h2.4M12.5 9.6l4 5.2M16.5 9.6l-4 5.2" stroke="#F8FAFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key === "mongodb") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M12 2.4c2.8 3.2 4.8 6.6 4.8 10.1 0 3.7-2.2 6.5-4.2 7.8-.2.2-.4 1-.6 1.5-.2-.5-.4-1.3-.6-1.5-2-1.3-4.2-4.1-4.2-7.8 0-3.5 2-6.9 4.8-10.1Z" fill="#47A248" />
        <path d="M12 4v16.3" stroke="#D1FAE5" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
      </svg>
    );
  }

  if (key === "neon db" || key === "neon") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#050508" stroke="#22D3EE" strokeWidth="1.5" />
        <path d="M7.5 16.5v-9l6.5 6.8V7.5h2.5v9l-6.5-6.8v6.8H7.5Z" fill="#22D3EE" />
      </svg>
    );
  }

  if (key === "sql") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#32E5FF" fillOpacity="0.22" stroke="#32E5FF" strokeWidth="1.5" />
        <path d="M4 5.5v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#168BFF" strokeWidth="1.5" />
        <path d="M4 11.5v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#AB4DFF" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key === "git") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="m12 2 10 10-10 10L2 12 12 2Z" fill="#F05032" />
        <circle cx="9.5" cy="9.5" r="1.4" fill="#F8FAFC" />
        <circle cx="14.5" cy="14.5" r="1.4" fill="#F8FAFC" />
        <circle cx="14.5" cy="9.5" r="1.4" fill="#F8FAFC" />
        <path d="m9.5 9.5 5 5M14.5 9.5l-5 0" stroke="#F8FAFC" strokeWidth="1.3" />
      </svg>
    );
  }

  if (key === "github") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  if (key === "docker") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4 11h2.5v2H4v-2Zm3 0h2.5v2H7v-2Zm3 0h2.5v2H10v-2Zm0-2.6h2.5v2H10v-2Zm3 2.6h2.5v2H13v-2Zm0-2.6h2.5v2H13v-2Zm3 2.6h2.5v2H16v-2Zm-6-5.2h2.5v2H10v-2Z" fill="#2496ED" />
        <path d="M2.5 13.8h17.8c-.4 3.4-2.7 6.2-7.8 6.2-4.8 0-8.6-2.4-10-6.2Z" fill="#2496ED" />
      </svg>
    );
  }

  if (key === "socket.io") {
    return <Radio className={`${className} text-[#22d3ee]`} aria-hidden="true" />;
  }

  if (key === "jwt") {
    return <KeyRound className={`${className} text-[#a78bfa]`} aria-hidden="true" />;
  }

  if (key === "rest apis") {
    return <Network className={`${className} text-[#22d3ee]`} aria-hidden="true" />;
  }

  if (key.includes("llm") || key.includes("language")) {
    return <Sparkles className={`${className} text-[#a78bfa]`} aria-hidden="true" />;
  }

  if (key.includes("rag") || key.includes("retrieval")) {
    return <Cpu className={`${className} text-[#22d3ee]`} aria-hidden="true" />;
  }

  if (key.includes("machine learning")) {
    return <Brain className={`${className} text-[#8b5cf6]`} aria-hidden="true" />;
  }

  return <Code2 className={`${className} text-[var(--violet)]`} aria-hidden="true" />;
}
