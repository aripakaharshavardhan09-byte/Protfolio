import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PreferencesProvider } from "@/components/layout/PreferencesProvider";
import { SkipLink } from "@/components/layout/SkipLink";
import { MotionBackground } from "@/components/ui/MotionBackground";
import { getSiteBaseUrl, portfolio } from "@/lib/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteBaseUrl = getSiteBaseUrl();

export const metadata: Metadata = {
  metadataBase: siteBaseUrl ? new URL(siteBaseUrl) : undefined,
  title: {
    default: `${portfolio.profile.displayName} — ${portfolio.profile.headline}`,
    template: `%s | ${portfolio.profile.displayName}`,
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
      className={`${inter.variable} ${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PreferencesProvider>
          <MotionBackground />
          <SkipLink />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
