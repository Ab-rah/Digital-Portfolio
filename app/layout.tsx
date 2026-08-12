import type { Metadata } from "next";
import { Archivo, Fraunces, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";

import "./globals.css";
import { profile } from "@/content/portfolio";
import AuroraBackground from "@/components/site/AuroraBackground";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const description =
  "Full-stack engineer and software architect. I design and build retrieval, analytics and data platforms end to end — RAG pipelines, NL-to-SQL, and legacy modernisation.";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"), // TODO: replace with your deployed domain
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s · ${profile.shortName}`,
  },
  description,
  keywords: [
    "software architect",
    "backend engineer",
    "RAG",
    "NL to SQL",
    "FastAPI",
    "system design",
    "Abdhul Rahim Sheikh",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  openGraph: {
    type: "profile",
    title: `${profile.name} — ${profile.title}`,
    description,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description,
  },
  robots: { index: true, follow: true },
};

/** Structured data so search and LLM crawlers read the profile correctly. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Development Engineer 2 (R&D)",
  email: `mailto:${profile.email}`,
  worksFor: { "@type": "Organization", name: profile.current.org },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Software architecture",
    "Full-stack development",
    "React",
    "Distributed systems",
    "Retrieval-augmented generation",
    "API architecture",
    "PostgreSQL",
    "FastAPI",
    "Legacy modernisation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${fraunces.variable} ${publicSans.variable} ${plexMono.variable} bg-paper text-ink antialiased`}
      >
        {/* Framework-free WebGL engine, loaded once, before hydration, so
            window.AuroraBackground exists the moment the component mounts. */}
        <Script src="/aurora-background.js" strategy="beforeInteractive" />
        <AuroraBackground />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
