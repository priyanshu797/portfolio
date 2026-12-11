import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import { ShatterProvider } from "@/components/layout/ShatterTransition";
import { SiteIntroController } from "@/components/layout/SiteIntro";
import { profile } from "@/data/profile";

const fontSerif = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif-next",
  display: "swap",
});

const fontSans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-next",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F1E7",
};

export const metadata: Metadata = {
  title: {
    default: "Priyanshu Shukla — Generative AI Developer | LLM & Agentic AI Systems",
    template: "%s | Priyanshu Shukla",
  },
  description:
    "Portfolio of Priyanshu Shukla, a Generative AI Developer building LLM applications, Agentic RAG pipelines, AI agents and production-ready intelligent systems.",
  keywords: [
    "Generative AI Developer",
    "AI Engineer",
    "LLM Applications",
    "Agentic AI",
    "RAG",
    "Hybrid RAG",
    "Python",
    "LangChain",
    "LlamaIndex",
    "Langfuse",
    "Priyanshu Shukla",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://priyanshu-shukla.vercel.app",
    title: "Priyanshu Shukla — Generative AI Developer | LLM & Agentic AI Systems",
    description:
      "Portfolio of Priyanshu Shukla, a Generative AI Developer building LLM applications, Agentic RAG pipelines, AI agents and production-ready intelligent systems.",
    siteName: "Priyanshu Shukla",
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyanshu Shukla — Generative AI Developer",
    description:
      "Building LLM applications, Agentic RAG pipelines, AI agents and intelligent systems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${fontSerif.variable} ${fontSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-cream-200 text-brown-900 min-h-screen">
        {/* Static noise texture overlay (no animation — keeps repaints cheap) */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Site intro animation — plays once per session */}
        <SiteIntroController />

        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-brown-900 focus:text-cream-100 focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <ShatterProvider>
          <Navbar />
          <PageTransition>
            <main id="main-content" tabIndex={-1} className="outline-none page-bottom-pad">
              {children}
            </main>
          </PageTransition>
          <Footer />
        </ShatterProvider>
      </body>
    </html>
  );
}
