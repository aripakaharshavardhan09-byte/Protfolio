import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Michroma, Sora, Space_Grotesk, Syncopate, Unbounded } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PreferencesProvider } from "@/components/layout/PreferencesProvider";
import { SkipLink } from "@/components/layout/SkipLink";
import { SocialSidebar } from "@/components/layout/SocialSidebar";
import { CinematicScene } from "@/components/scenes/CinematicScene";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { IntroSplash } from "@/components/ui/IntroSplash";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { getSiteBaseUrl, portfolio } from "@/lib/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-syncopate",
  display: "swap",
});

const siteBaseUrl = getSiteBaseUrl();

export const metadata: Metadata = {
  metadataBase: siteBaseUrl ? new URL(siteBaseUrl) : undefined,
  title: {
    default: "Aripaka Harsha Vardhan | AI & ML Undergraduate & Full-Stack Developer Portfolio",
    template: "%s | AHV",
  },
  description:
    "Personal portfolio of Aripaka Harsha Vardhan, showcasing AI, full-stack development, document intelligence, 3D digital twins and real-time applications.",
  openGraph: {
    title: "Aripaka Harsha Vardhan — AI & ML Undergraduate | Aspiring Full-Stack Developer",
    description:
      "Personal portfolio of Aripaka Harsha Vardhan, showcasing AI, full-stack development, document intelligence, 3D digital twins and real-time applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aripaka Harsha Vardhan — AI & ML Undergraduate | Aspiring Full-Stack Developer",
    description:
      "Personal portfolio of Aripaka Harsha Vardhan, showcasing AI, full-stack development, document intelligence, 3D digital twins and real-time applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.profile.name,
    alternateName: "AHV",
    jobTitle: portfolio.profile.headline,
    sameAs: [portfolio.profile.github, portfolio.profile.linkedIn],
    alumniOf: portfolio.education.map((edu) => ({
      "@type": "CollegeOrUniversity",
      name: edu.institution,
    })),
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} ${michroma.variable} ${unbounded.variable} ${syncopate.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PreferencesProvider>
          <IntroSplash />
          <ScrollProgress />
          <CinematicScene />
          <CursorGlow />
          <SkipLink />
          <SocialSidebar />
          <Header />
          <main id="main-content" className="relative z-10 flex-1 pt-[78px]">
            {children}
          </main>
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
