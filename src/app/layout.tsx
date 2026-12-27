import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Michroma, Sora, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PreferencesProvider } from "@/components/layout/PreferencesProvider";
import { SkipLink } from "@/components/layout/SkipLink";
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

const siteBaseUrl = getSiteBaseUrl();

export const metadata: Metadata = {
  metadataBase: siteBaseUrl ? new URL(siteBaseUrl) : undefined,
  title: {
    default: `${portfolio.profile.name} | ${portfolio.brand?.initials ?? portfolio.profile.displayName}`,
    template: `%s | ${portfolio.brand?.initials ?? portfolio.profile.displayName}`,
  },
  description: portfolio.profile.summary,
  openGraph: {
    title: `${portfolio.profile.name} — ${portfolio.profile.headline}`,
    description: portfolio.profile.summary,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.profile.name} — ${portfolio.profile.headline}`,
    description: portfolio.profile.summary,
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
      data-theme={portfolio.site.defaultTheme}
      className={`${spaceGrotesk.variable} ${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} ${michroma.variable} antialiased`}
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
