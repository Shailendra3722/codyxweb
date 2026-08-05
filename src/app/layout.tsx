import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/layout/page-transition";
import { BackToTop } from "@/components/ui/back-to-top";
import { AiAssistantButton } from "@/components/ui/ai-assistant-button";
import { JsonLd } from "@/components/seo/json-ld";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Modern IT Services & Cloud Engineering`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "IT Services",
    "Cloud Architecture",
    "Full-Stack Software Engineering",
    "DevOps",
    "AI Integration",
    "Enterprise Web Applications",
    "Next.js Engineering",
    "Cybersecurity Compliance",
  ],
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} — Modern IT Services & Cloud Engineering`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Enterprise IT Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Modern IT Services & Cloud Engineering`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@webtech",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased scroll-smooth`}>
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full flex flex-col bg-white text-zinc-950 selection:bg-zinc-900 selection:text-white relative">
        <SkipToContent />
        <ScrollProgress />
        <AnnouncementBar />
        <Navbar />
        <main id="main-content" className="flex-1 pt-20">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <BackToTop />
        <AiAssistantButton />
      </body>
    </html>
  );
}
