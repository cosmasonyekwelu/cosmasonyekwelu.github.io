import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/data/site";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090b0e" },
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalUrl),
  title: {
    default: "Cosmas Onyekwelu — Full-Stack Developer, AI Automation & OTC Trader",
    template: "%s | Cosmas Onyekwelu",
  },
  description:
    "Lagos-based backend-leaning full-stack developer, AI Automation Specialist, and active OTC crypto trader building CRMs, AI agents, and trading systems.",
  keywords: [
    "Cosmas Onyekwelu",
    "Full-Stack Developer Lagos",
    "Backend Engineer",
    "AI Automation Specialist",
    "n8n Workflow Automation",
    "AI Agents",
    "OTC Crypto Trader",
    "Next.js Developer",
    "Trading Systems",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.canonicalUrl }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.canonicalUrl,
    siteName: siteConfig.name,
    title: "Cosmas Onyekwelu — Full-Stack Developer, AI Automation & OTC Trader",
    description:
      "Practical software for business, AI agents, and live markets. Backend-leaning full-stack engineering grounded by real OTC trading execution.",
  },
  twitter: {
    card: "summary_large_image",
    creator: siteConfig.handle,
    title: "Cosmas Onyekwelu — Full-Stack Developer, AI Automation & OTC Trader",
    description:
      "Backend-leaning full-stack developer, AI Automation Specialist, and OTC crypto trader in Lagos.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.canonicalUrl,
  email: `mailto:${siteConfig.email}`,
  image: `${siteConfig.canonicalUrl}/images/cosmas-portrait.png`,
  jobTitle: "Full-Stack Developer, AI Automation Specialist & OTC Crypto Trader",
  description: siteConfig.subheadline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  knowsAbout: [
    "Full-Stack Web Development",
    "Backend Architecture",
    "AI Automation",
    "AI Agents",
    "n8n Workflow Automation",
    "OTC Cryptocurrency Trading",
    "Next.js",
    "Node.js",
    "Python",
    "FastAPI",
  ],
  sameAs: siteConfig.socialLinks.map((link) => link.url),
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('desk-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded focus:bg-accent focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-bold focus:text-accent-ink focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScrollProvider>
            <CustomCursor />
            <CommandPalette />
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
