import { z } from "zod";

const httpsUrlOrNull = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://"), {
    message: "External URLs must use https://",
  })
  .nullable();

const safeAssetPath = z
  .string()
  .refine((value) => value.startsWith("/") && !value.includes(".."), {
    message: "Asset path must be root-relative without traversal",
  });

export const SkillItemSchema = z.object({
  name: z.string().min(1),
  level: z.string().min(1).optional(),
});

export const SkillGroupSchema = z.object({
  category: z.string().min(1),
  shortLabel: z.string().min(1).optional(),
  items: z.array(SkillItemSchema).min(1),
});

export const EducationSchema = z.object({
  institution: z.string().min(1),
  degree: z.string().min(1),
  startYear: z.number().int().min(1990).max(2100),
  endYear: z.number().int().min(1990).max(2100),
  semester: z.string().min(1),
});

export const ExperienceSchema = z.object({
  title: z.string().min(1),
  organization: z.string().min(1),
  project: z.string().min(1),
  team: z.string().min(1),
  module: z.string().min(1),
  startDate: z.string().nullable(),
  endDate: z.string().nullable(),
  bullets: z.array(z.string().min(1)).min(1),
});

export const ScreenshotSchema = z.object({
  src: safeAssetPath,
  alt: z.string().min(1),
  caption: z.string().optional(),
});

export const ProjectSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, or hyphens"),
  name: z.string().min(1),
  subtitle: z.string().min(1),
  featured: z.boolean().optional(),
  categories: z.array(z.string().min(1)).min(1),
  stack: z.array(z.string().min(1)).min(1),
  summary: z.string().min(1),
  features: z.array(z.string().min(1)).min(1),
  githubUrl: httpsUrlOrNull,
  liveUrl: httpsUrlOrNull,
  architecture: z.array(z.string().min(1)).min(1),
  orderStages: z.array(z.string().min(1)).optional(),
  localSetup: z.array(z.string().min(1)).optional(),
  coverImage: safeAssetPath,
  coverAlt: z.string().min(1),
  screenshots: z.array(ScreenshotSchema),
  internalVerification: z
    .object({
      status: z.string(),
      checkedOn: z.string().nullable(),
      note: z.string(),
    })
    .optional(),
});

export const PortfolioSchema = z.object({
  schemaVersion: z.number().int().positive(),
  site: z.object({
    title: z.string().min(1),
    canonicalUrl: httpsUrlOrNull,
    defaultMode: z.enum(["cinematic", "recruiter", "lite"]),
    defaultTheme: z.enum(["dark", "light"]),
    showPhone: z.boolean(),
    showLocation: z.boolean(),
  }),
  profile: z.object({
    name: z.string().min(1),
    displayName: z.string().min(1),
    headline: z.string().min(1),
    location: z.string().min(1),
    phone: z.string().min(1),
    phoneHref: z.string().startsWith("tel:"),
    email: z.string().email(),
    linkedIn: z.string().url().startsWith("https://"),
    github: z.string().url().startsWith("https://"),
    summary: z.string().min(1),
    availability: z.string().min(1),
    photo: z.object({
      src: safeAssetPath.nullable(),
      cutoutSrc: safeAssetPath.nullable().optional(),
      targetPath: safeAssetPath,
      alt: z.string().min(1),
      objectPosition: z
        .string()
        .regex(/^\d{1,3}% \d{1,3}%$/, "objectPosition must look like '50% 20%'"),
      fallbackInitials: z.string().min(1).max(4),
      updatedAt: z.number().optional(),
    }),
    resumePath: safeAssetPath,
  }),
  education: z.array(EducationSchema).min(1),
  skills: z.array(SkillGroupSchema).min(1),
  experience: z.array(ExperienceSchema).min(1),
  projects: z.array(ProjectSchema).min(1),
});

export type PortfolioData = z.infer<typeof PortfolioSchema>;
export type ProjectData = z.infer<typeof ProjectSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type ExperienceItem = z.infer<typeof ExperienceSchema>;
export type EducationItem = z.infer<typeof EducationSchema>;
