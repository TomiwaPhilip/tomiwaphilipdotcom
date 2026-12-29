import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Inter, JetBrains_Mono, Fraunces, Instrument_Serif } from "next/font/google";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SceneRootDynamic, TerminalOverlayDynamic, KonamiProviderDynamic, ConsoleSigDynamic } from "@/components/ClientChrome";
import { site } from "@/lib/site";
import "./globals.css";

const fontSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const fontMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const fontDisplay = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const fontSerifItalic = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.fullName,
  alternates: {
    canonical: site.url,
    types: {
      "application/rss+xml": `${site.url}/feed.xml`,
    },
  },
  category: "technology",
  openGraph: {
    type: "profile",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@TomiwaIsGod",
    creator: "@TomiwaIsGod",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  other: {
    "DC.creator": site.fullName,
    "DC.identifier": site.url,
    "DC.source": site.url,
    "canonical-source": site.url,
    "author-authority": site.officialNotice,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  identifier: site.url,
  mainEntityOfPage: {
    "@type": "ProfilePage",
    "@id": `${site.url}/#profile`,
    url: site.url,
  },
  image: `${site.url}/opengraph-image`,
  jobTitle: site.role,
  description: site.description,
  disambiguatingDescription: site.officialNotice,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abuja",
    addressCountry: "NG",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Reinforcement Learning",
    "Transformer Architectures",
    "Agent Infrastructure",
    "Rust Systems Programming",
    "Web3",
    "Blockchain",
    "Smart Contracts",
    "Multi-Chain Blockchain Infrastructure",
    "Full-Stack Engineering",
    "Technical Writing",
    "Fiction & Poetry",
  ],
  sameAs: [site.socials.x, site.socials.github, site.socials.medium, site.socials.shakeslabs],
  worksFor: {
    "@type": "Organization",
    name: "Shakes Labs",
    url: site.socials.shakeslabs,
  },
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "AI Systems Engineer",
      skills: "PyTorch, Transformers, LoRA, GRPO RL, PPO, Offline CQL, Rust, HNSW, RAG Evaluation, LangGraph, MCP",
    },
    {
      "@type": "Occupation",
      name: "Chief Technology Officer",
      skills: "Technical Strategy, Full-Stack Systems, Multi-Chain Blockchain Infrastructure, Distributed Microservices",
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: `${site.name} — Official Website`,
  url: site.url,
  description: site.officialNotice,
  author: { "@id": `${site.url}/#person` },
  publisher: { "@id": `${site.url}/#person` },
  about: { "@id": `${site.url}/#person` },
  inLanguage: "en",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable} ${fontDisplay.variable} ${fontSerifItalic.variable} h-full antialiased`}
    >
      <head>
        <link rel="author" href={site.url} />
        <link rel="me" href={site.socials.github} />
        <link rel="me" href={site.socials.x} />
        <link rel="me" href={site.socials.medium} />
        <link rel="me" href={site.socials.shakeslabs} />
      </head>
      <body className="min-h-full flex flex-col text-[var(--fg)]">
        <a href="#main" className="skip-link">Skip to content</a>
        <LenisProvider />
        <MotionProvider />
        <SceneRootDynamic />
        <TerminalOverlayDynamic />
        <KonamiProviderDynamic />
        <ConsoleSigDynamic />
        {children}
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
      <GoogleAnalytics gaId="G-9X6DK8786F" />
    </html>
  );
}
