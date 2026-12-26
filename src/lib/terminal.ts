import { getProjectBySlug, portfolio } from "@/lib/portfolio";

export interface TerminalEntry {
  kind: "command" | "output" | "error";
  lines: string[];
  link?: { label: string; href: string; external?: boolean };
}

export const TERMINAL_COMMANDS = [
  "help",
  "about",
  "skills",
  "experience",
  "education",
  "projects",
  "resume",
  "contact",
  "clear",
] as const;

export function runTerminalCommand(input: string): {
  clear?: boolean;
  exit?: boolean;
  entry?: TerminalEntry;
} {
  const trimmed = input.trim();
  if (!trimmed) return {};

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ").toLowerCase();

  switch (cmd) {
    case "help":
      return {
        entry: {
          kind: "output",
          lines: [
            "Available commands (literal read-only portfolio shell):",
            "  help              List supported commands",
            "  about             Show professional summary & availability",
            "  skills            List grouped technical skills",
            "  experience        Display K-HUB (KIET) internship details",
            "  education         Display academic background",
            "  projects          List all four projects & slugs",
            "  project <slug>    Inspect a project (e.g. project chatbot-plus)",
            "  resume            Show resume page & PDF download links",
            "  contact           Show public contact channels",
            "  clear             Clear terminal output",
            "  exit              Close/reset terminal session",
          ],
        },
      };

    case "about":
      return {
        entry: {
          kind: "output",
          lines: [
            `${portfolio.profile.name}`,
            `${portfolio.profile.headline}`,
            "",
            portfolio.profile.summary,
            "",
            `Status: ${portfolio.profile.availability}`,
          ],
          link: { label: "Go to #about", href: "/#about" },
        },
      };

    case "skills":
      return {
        entry: {
          kind: "output",
          lines: portfolio.skills.map(
            (group) =>
              `${group.category}: ${group.items
                .map((item) => (item.level ? `${item.name} (${item.level})` : item.name))
                .join(", ")}`,
          ),
          link: { label: "Open Skills section", href: "/#skills" },
        },
      };

    case "experience": {
      const exp = portfolio.experience[0];
      return {
        entry: {
          kind: "output",
          lines: [
            `${exp.title} — ${exp.organization}`,
            `Project: ${exp.project} | Team ${exp.team}`,
            `Module: ${exp.module}`,
            "Dates: Not specified in resume",
            "",
            ...exp.bullets.map((b) => `• ${b}`),
          ],
          link: {
            label: "Open Academic System case study",
            href: "/projects/student-academic-management",
          },
        },
      };
    }

    case "education":
      return {
        entry: {
          kind: "output",
          lines: portfolio.education.flatMap((edu) => [
            edu.institution,
            `${edu.degree} (${edu.startYear}–${edu.endYear})`,
            `Current level (per resume): ${edu.semester}`,
            "CGPA / Ranking: Not provided",
          ]),
          link: { label: "Open Education section", href: "/#education" },
        },
      };

    case "projects":
      return {
        entry: {
          kind: "output",
          lines: [
            "Projects (use `project <slug>` for details):",
            ...portfolio.projects.map(
              (p) =>
                `  ${p.slug.padEnd(28, " ")} ${p.name} — ${p.subtitle}${p.liveUrl ? " [Live]" : p.githubUrl ? " [Source]" : " [Case study]"}`,
            ),
          ],
          link: { label: "Browse #projects", href: "/#projects" },
        },
      };

    case "project": {
      if (!arg) {
        return {
          entry: {
            kind: "error",
            lines: [
              "Usage: project <slug>",
              `Valid slugs: ${portfolio.projects.map((p) => p.slug).join(", ")}`,
            ],
          },
        };
      }
      const project = getProjectBySlug(arg);
      if (!project) {
        return {
          entry: {
            kind: "error",
            lines: [
              `Project "${arg}" not found.`,
              `Valid slugs: ${portfolio.projects.map((p) => p.slug).join(", ")}`,
            ],
          },
        };
      }
      return {
        entry: {
          kind: "output",
          lines: [
            `${project.name} — ${project.subtitle}`,
            `Categories: ${project.categories.join(", ")}`,
            `Stack: ${project.stack.join(", ")}`,
            "",
            project.summary,
            "",
            `GitHub: ${project.githubUrl ?? "Not provided"}`,
            `Live URL: ${project.liveUrl ?? "Not listed"}`,
            `Status note: ${project.deployment.note}`,
          ],
          link: { label: `Open /projects/${project.slug}`, href: `/projects/${project.slug}` },
        },
      };
    }

    case "resume":
      return {
        entry: {
          kind: "output",
          lines: [
            `PDF Path: ${portfolio.profile.resumePath}`,
            "Print-friendly page: /recruiter",
          ],
          link: { label: "Open /recruiter", href: "/recruiter" },
        },
      };

    case "contact":
      return {
        entry: {
          kind: "output",
          lines: [
            `Email:    ${portfolio.profile.email}`,
            portfolio.site.showPhone ? `Phone:    ${portfolio.profile.phone}` : "Phone:    Hidden in public config",
            portfolio.site.showLocation
              ? `Location: ${portfolio.profile.location}`
              : "Location: Hidden in public config",
            `LinkedIn: ${portfolio.profile.linkedIn}`,
            `GitHub:   ${portfolio.profile.github}`,
          ],
          link: { label: "Jump to #contact", href: "/#contact" },
        },
      };

    case "clear":
      return { clear: true };

    case "exit":
      return {
        exit: true,
        entry: {
          kind: "output",
          lines: ["Terminal session closed. Type `help` anytime to start again."],
        },
      };

    default:
      return {
        entry: {
          kind: "error",
          lines: [
            `Unknown command: "${trimmed}".`,
            "This is a safe read-only portfolio terminal — no shell execution is performed.",
            "Type `help` to see available commands.",
          ],
        },
      };
  }
}
