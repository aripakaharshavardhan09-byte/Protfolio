import { portfolio } from "@/lib/portfolio";

export interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AssistantResponse {
  text: string;
  links: AssistantLink[];
  followUps: string[];
  topic: string | null;
}

export interface AssistantContext {
  lastTopic: string | null;
}

export const SUGGESTED_QUESTIONS = [
  "What is his RAG project?",
  "What languages does he know?",
  "Where did he intern?",
  "Can I see the racing game's source?",
  "What is his CGPA?",
  "How can I contact him?",
];

const UNKNOWN_FACT_PATTERNS = [
  /\bcgpa\b/i,
  /\bgpa\b/i,
  /\bpercentage\b/i,
  /\bmarks\b.*\b(his|harsha|college|b\.?tech|semester|10th|12th|inter)\b/i,
  /\b(10th|12th|intermediate|ssc|hsc)\b/i,
  /\bgrade\b/i,
  /\brank(ing)?\b/i,
  /\baward/i,
  /\bcertif/i,
  /\bsalary\b/i,
  /\bstipend\b/i,
  /\bnotice period\b/i,
  /\bexpected ctc\b/i,
  /\bage\b/i,
  /\bbirthday\b/i,
  /\bdob\b/i,
  /\bdate of birth\b/i,
  /\bhobbies\b/i,
  /\bstart date\b/i,
  /\bendorsement/i,
  /\breference/i,
  /\btest account\b/i,
  /\bpassword\b/i,
  /\bsecret\b/i,
  /\.env\b/i,
];

function getProjectByHint(q: string) {
  if (/(chatbot|rag|document|ocr|pgvector|groq|pdf|semantic)/i.test(q)) {
    return portfolio.projects.find((p) => p.slug === "chatbot-plus");
  }
  if (/(spinclean|laundry|wash|razorpay|order track|garment)/i.test(q)) {
    return portfolio.projects.find((p) => p.slug === "spinclean");
  }
  if (/(neon|rush|rac(ing|e)|car|game|gyro|socket\.?io|lan)/i.test(q)) {
    return portfolio.projects.find((p) => p.slug === "neon-rush-arena");
  }
  if (/(academic|ctpo|k-?hub|kiet|team\s*0?8|risk analysis|timetable|student record)/i.test(q)) {
    return portfolio.projects.find((p) => p.slug === "student-academic-management");
  }
  return undefined;
}

export function answerPortfolioQuestion(
  rawQuery: string,
  context: AssistantContext = { lastTopic: null },
): AssistantResponse {
  const query = rawQuery.trim();
  const q = query.toLowerCase();

  if (!query) {
    return {
      text: "Ask me about Harsha's projects, skills, internship, education, resume, or contact details.",
      links: [],
      followUps: SUGGESTED_QUESTIONS.slice(0, 4),
      topic: context.lastTopic,
    };
  }

  // Handle explicit unknown/unprovided details honestly first
  if (UNKNOWN_FACT_PATTERNS.some((pattern) => pattern.test(query))) {
    return {
      text: "I don't have that information in this portfolio. Only verified details from Harsha's resume and supplied project documentation are included here.",
      links: [
        { label: "View Resume Page", href: "/recruiter" },
        { label: "Contact Harsha", href: "/#contact" },
      ],
      followUps: [
        "What is his education background?",
        "Where did he intern?",
        "What projects has he built?",
      ],
      topic: null,
    };
  }

  // Greeting
  if (/^(hi|hello|hey|good (morning|afternoon|evening)|namaste)\b/i.test(q)) {
    return {
      text: `Hi! I'm the grounded portfolio assistant for ${portfolio.profile.name}. I answer strictly from his resume and documented project data. What would you like to know?`,
      links: [
        { label: "Explore Projects", href: "/#projects" },
        { label: "Recruiter Summary", href: "/recruiter" },
      ],
      followUps: SUGGESTED_QUESTIONS.slice(0, 4),
      topic: context.lastTopic,
    };
  }

  // Follow-up intent referencing previous project topic
  const isFollowUp =
    /\b(its|it|that|this|the stack|tech stack|source|repo|github|live|demo|deploy|architecture|features|link)\b/i.test(
      q,
    ) &&
    context.lastTopic !== null &&
    !getProjectByHint(q) &&
    !/(contact|email|phone|linkedin|resume|education|intern|language)/i.test(q);

  if (isFollowUp && context.lastTopic) {
    const prevProject = portfolio.projects.find((p) => p.slug === context.lastTopic);
    if (prevProject) {
      if (/(source|repo|github|code|link)/i.test(q)) {
        if (prevProject.githubUrl) {
          return {
            text: `${prevProject.name} source code is hosted on GitHub.${prevProject.liveUrl ? ` Its documented deployment is also available (note: ${prevProject.deployment.note}).` : ` Note: ${prevProject.deployment.note}`}`,
            links: [
              { label: `${prevProject.name} GitHub`, href: prevProject.githubUrl, external: true },
              ...(prevProject.liveUrl
                ? [{ label: "Open Deployed App", href: prevProject.liveUrl, external: true }]
                : []),
              { label: "Case Study", href: `/projects/${prevProject.slug}` },
            ],
            followUps: ["What stack does it use?", "How is it architected?"],
            topic: prevProject.slug,
          };
        }
        return {
          text: `${prevProject.name} does not have a public GitHub repository or live deployment URL supplied in this portfolio.`,
          links: [{ label: "View Case Study", href: `/projects/${prevProject.slug}` }],
          followUps: ["What features did it include?", "Show all projects"],
          topic: prevProject.slug,
        };
      }

      if (/(live|demo|deploy|url)/i.test(q)) {
        return {
          text: prevProject.liveUrl
            ? `${prevProject.name} has a documented live URL at ${prevProject.liveUrl}. ${prevProject.deployment.note}`
            : `No public live deployment URL is listed for ${prevProject.name}. ${prevProject.deployment.note}`,
          links: [
            ...(prevProject.liveUrl
              ? [{ label: "Open Deployed App", href: prevProject.liveUrl, external: true }]
              : []),
            ...(prevProject.githubUrl
              ? [{ label: "Source Code", href: prevProject.githubUrl, external: true }]
              : []),
            { label: "Case Study", href: `/projects/${prevProject.slug}` },
          ],
          followUps: ["What tech stack does it use?", "What are its key features?"],
          topic: prevProject.slug,
        };
      }

      if (/(stack|tech|built with|tools)/i.test(q)) {
        return {
          text: `${prevProject.name} uses: ${prevProject.stack.join(", ")}.`,
          links: [{ label: `${prevProject.name} Case Study`, href: `/projects/${prevProject.slug}` }],
          followUps: ["Can I see its source code?", "How is it architected?"],
          topic: prevProject.slug,
        };
      }

      if (/(arch|flow|how does it work|diagram)/i.test(q)) {
        return {
          text: `Simplified documented flow for ${prevProject.name}: ${prevProject.architecture.join(" → ")}.`,
          links: [{ label: `${prevProject.name} Case Study`, href: `/projects/${prevProject.slug}` }],
          followUps: ["What are its key features?", "Can I see its source code?"],
          topic: prevProject.slug,
        };
      }

      if (/(feature|what does it do)/i.test(q)) {
        return {
          text: `Key documented features of ${prevProject.name}: ${prevProject.features.join("; ")}.`,
          links: [{ label: `${prevProject.name} Case Study`, href: `/projects/${prevProject.slug}` }],
          followUps: ["What stack does it use?", "Is there a live demo?"],
          topic: prevProject.slug,
        };
      }
    }
  }

  // Specific project lookup
  const matchedProject = getProjectByHint(q);
  if (matchedProject && !/(where did he intern|internship)/i.test(q)) {
    const wantsSource = /(source|repo|github|code|link)/i.test(q);
    const wantsLive = /(live|demo|deploy|hosted|url)/i.test(q);
    const links: AssistantLink[] = [
      { label: `${matchedProject.name} Case Study`, href: `/projects/${matchedProject.slug}` },
    ];
    if (matchedProject.githubUrl) {
      links.push({ label: "GitHub Repository", href: matchedProject.githubUrl, external: true });
    }
    if (matchedProject.liveUrl) {
      links.push({ label: "Open Deployed App", href: matchedProject.liveUrl, external: true });
    }

    let text = `${matchedProject.name} (${matchedProject.subtitle}): ${matchedProject.summary} Stack: ${matchedProject.stack.join(", ")}.`;

    if (wantsSource) {
      text = matchedProject.githubUrl
        ? `Yes — the source code for ${matchedProject.name} is on GitHub. ${matchedProject.deployment.note}`
        : `${matchedProject.name} has no public GitHub repository supplied in this portfolio. You can still inspect the case study and synthetic visualization.`;
    } else if (wantsLive) {
      text = matchedProject.liveUrl
        ? `${matchedProject.name} has a documented public deployment. ${matchedProject.deployment.note}`
        : `${matchedProject.name} does not have a public live deployment URL listed. ${matchedProject.deployment.note}`;
    } else if (matchedProject.slug === "chatbot-plus") {
      text += ` Deployment status: ${matchedProject.deployment.note}`;
    } else if (matchedProject.slug === "spinclean") {
      text +=
        " Includes a 10-stage order tracking workflow. Payment/maps integrations are documented in the README (no live deployment listed).";
    } else if (matchedProject.slug === "neon-rush-arena") {
      text +=
        " README documents local/LAN execution (no public URL listed).";
    }

    return {
      text,
      links,
      followUps: [
        "What tech stack does it use?",
        "How is it architected?",
        "Is there a live demo?",
      ],
      topic: matchedProject.slug,
    };
  }

  // Programming languages specifically
  if (/(programming )?languages?/i.test(q)) {
    const langGroup = portfolio.skills.find(
      (g) => g.category === "Programming Languages",
    );
    const items = (langGroup?.items ?? [])
      .map((i) => (i.level ? `${i.name} (${i.level})` : i.name))
      .join(", ");
    return {
      text: `Listed programming languages: ${items}. In project work, he has also used TypeScript (CHATBOT+).`,
      links: [
        { label: "Skills Section", href: "/#skills" },
        { label: "CHATBOT+ Case Study", href: "/projects/chatbot-plus" },
      ],
      followUps: ["What are all his technical skills?", "What is his RAG project?"],
      topic: "skills",
    };
  }

  // Skills in general
  if (/(skills?|tech(nologies)?|stack|framework|database|ai\/?ml|tools|docker|git)/i.test(q)) {
    const summary = portfolio.skills
      .map(
        (g) =>
          `${g.category}: ${g.items.map((i) => (i.level ? `${i.name} (${i.level})` : i.name)).join(", ")}`,
      )
      .join(" | ");
    return {
      text: `Harsha's documented technical skills — ${summary}.`,
      links: [
        { label: "Explore Skills Universe", href: "/#skills" },
        { label: "View Recruiter Resume", href: "/recruiter" },
      ],
      followUps: ["What is his RAG project?", "Where did he intern?"],
      topic: "skills",
    };
  }

  // Internship / Experience
  if (/(intern|experience|work|k-?hub|kiet|company|role|team)/i.test(q)) {
    const exp = portfolio.experience[0];
    return {
      text: `${exp.title} at ${exp.organization}, contributing to the ${exp.project} (Team ${exp.team}), focusing on the ${exp.module} module. He built responsive interfaces with React.js, Tailwind CSS, and shadcn/ui, covering branch-wise student management, marks tracking, timetable management, and student risk analysis. No tenure dates are listed in his resume.`,
      links: [
        { label: "Experience Section", href: "/#experience" },
        { label: "Academic System Case Study", href: "/projects/student-academic-management" },
      ],
      followUps: [
        "What is his education background?",
        "What projects has he built?",
      ],
      topic: "student-academic-management",
    };
  }

  // Education
  if (/(educat|college|university|degree|b\.?tech|semester|study|year|kits|kakinada|graduat)/i.test(q)) {
    const edu = portfolio.education[0];
    return {
      text: `${edu.degree} at ${edu.institution} (${edu.startYear}–${edu.endYear}), currently listed as ${edu.semester} in his resume. No CGPA or ranking is provided.`,
      links: [
        { label: "Education Section", href: "/#education" },
        { label: "Recruiter Summary", href: "/recruiter" },
      ],
      followUps: ["Where did he intern?", "What is he looking for?"],
      topic: "education",
    };
  }

  // Projects overview
  if (/(projects?|portfolio|built|work samples)/i.test(q)) {
    const list = portfolio.projects
      .map((p) => `${p.name} (${p.subtitle})`)
      .join(", ");
    return {
      text: `Harsha has four featured projects in this portfolio: ${list}.`,
      links: portfolio.projects.map((p) => ({
        label: p.name,
        href: `/projects/${p.slug}`,
      })),
      followUps: [
        "Tell me about CHATBOT+",
        "Tell me about SpinClean",
        "Tell me about NEON RUSH ARENA",
      ],
      topic: "projects",
    };
  }

  // Resume / CV
  if (/(resume|cv|pdf|download)/i.test(q)) {
    return {
      text: "You can view the print-friendly recruiter resume page or download Harsha's Overleaf-generated PDF resume directly.",
      links: [
        { label: "View / Print Resume Page", href: "/recruiter" },
        { label: "Download Resume PDF", href: portfolio.profile.resumePath },
      ],
      followUps: ["How can I contact him?", "What projects has he built?"],
      topic: "resume",
    };
  }

  // Contact / Availability / Location
  if (/(contact|email|phone|call|reach|hire|linkedin|github|location|where.*live|city|available|availability|looking for|seeking)/i.test(q)) {
    const parts = [
      `Email: ${portfolio.profile.email}`,
      `GitHub: aripakaharshavardhan09-byte`,
      portfolio.site.showPhone ? `Phone: ${portfolio.profile.phone}` : null,
      portfolio.site.showLocation ? `Location: ${portfolio.profile.location}` : null,
      `Availability: ${portfolio.profile.availability}`,
    ].filter(Boolean);

    return {
      text: parts.join(" · "),
      links: [
        { label: "Contact Section", href: "/#contact" },
        { label: "LinkedIn", href: portfolio.profile.linkedIn, external: true },
        { label: "GitHub", href: portfolio.profile.github, external: true },
      ],
      followUps: ["Can I download his resume?", "What projects has he built?"],
      topic: "contact",
    };
  }

  // About / Summary
  if (/(about|who is|summary|harsha|bio|intro)/i.test(q)) {
    return {
      text: `${portfolio.profile.name} — ${portfolio.profile.headline}. ${portfolio.profile.summary}`,
      links: [
        { label: "About Section", href: "/#about" },
        { label: "Explore Projects", href: "/#projects" },
      ],
      followUps: ["What languages does he know?", "Where did he intern?"],
      topic: "about",
    };
  }

  return {
    text: "I don't have that information in this portfolio. Try asking about Harsha's projects (CHATBOT+, SpinClean, NEON RUSH ARENA, Student Academic Management System), skills, internship, education, resume, or contact details.",
    links: [
      { label: "Explore Projects", href: "/#projects" },
      { label: "Recruiter Summary", href: "/recruiter" },
    ],
    followUps: SUGGESTED_QUESTIONS.slice(0, 4),
    topic: null,
  };
}
