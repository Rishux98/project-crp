import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ContourBackground } from "@/components/shared/contour-background";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Inter: clean, upright sans used for all text (body and headings).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = `${siteConfig.shortName} ${siteConfig.year}`;

export const metadata: Metadata = {
  // Used to build absolute URLs for the social share image.
  metadataBase: new URL(`https://${siteConfig.contact.website}`),
  title: {
    default: `${siteTitle} | ${siteConfig.fullName}`,
    template: `%s | ${siteTitle}`,
  },
  description: siteConfig.description,
  keywords: [
    "CRP SLOPE 2027",
    "slope stability conference",
    "geotechnical engineering conference",
    "mining and slope stability",
    "tailing dam stability",
    "NIT Rourkela",
    "geotechnical research",
  ],
  openGraph: {
    siteName: `${siteConfig.shortName} ${siteConfig.year}`,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        {/* Clip sideways: cards that slide in from the left/right must not widen the page */}
        <main className="relative isolate flex-1 overflow-x-clip">
          <ContourBackground />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
