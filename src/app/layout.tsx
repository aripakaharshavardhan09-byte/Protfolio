import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PreferencesProvider } from "@/components/layout/PreferencesProvider";
import { SkipLink } from "@/components/layout/SkipLink";
import { PortfolioAssistant } from "@/components/interactive/PortfolioAssistant";
import { TerminalModal } from "@/components/interactive/TerminalModal";
import { getSiteBaseUrl, portfolio } from "@/lib/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteBaseUrl = getSiteBaseUrl();

export const metadata: Metadata = {
  metadataBase: siteBaseUrl ? new URL(siteBaseUrl) : undefined,
  title: {
    default: `${portfolio.site.title} | ${portfolio.profile.name}`,
    template: `%s | ${portfolio.site.title}`,
  },
  description: portfolio.profile.summary,
  openGraph: {
    title: `${portfolio.site.title} | ${portfolio.profile.name}`,
    description: portfolio.profile.summary,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.site.title} | ${portfolio.profile.name}`,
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PreferencesProvider>
          <SkipLink />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <PortfolioAssistant />
          <TerminalModal />
        </PreferencesProvider>
      </body>
    </html>
  );
}
