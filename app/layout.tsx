import type { Metadata, Viewport } from "next";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { ScrollObserver } from "@/components/ui/ScrollObserver";
import { CurrencyProvider } from "@/lib/context/CurrencyContext";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#111827",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://xcglobalhq.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    template: "%s | XC Global Limited",
    default: "XC Global Limited | Modern Growth & Elite Marketing Talent Ecosystem",
  },
  description:
    "We combine strategy, marketing, and growth talent to help startups and tech scale-ups build marketing engines, reach new markets, and scale globally.",
  keywords: [
    "growth marketing",
    "marketing talent",
    "growth engineering",
    "fractional CMO",
    "fintech marketing",
    "SaaS growth",
    "XC Global",
  ],
  authors: [{ name: "XC Global Limited" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://xcglobalhq.com",
    siteName: "XC Global Limited",
    title: "XC Global Limited | Modern Growth & Elite Marketing Talent Ecosystem",
    description:
      "We combine strategy, marketing, and growth talent to help startups and tech scale-ups build marketing engines, reach new markets, and scale globally.",
    images: [
      {
        url: "https://xcglobalhq.com/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "XC Global Limited",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "XC Global Limited | Modern Growth & Elite Marketing Talent Ecosystem",
    description:
      "We combine strategy, marketing, and growth talent to help startups and tech scale-ups build marketing engines, reach new markets, and scale globally.",
    images: ["https://xcglobalhq.com/hero-bg.png"],
    site: "@xcglobalhq",
  },
  icons: {
    icon: [
      { url: "/brand/logomark-dark.svg", type: "image/svg+xml" },
    ],
    shortcut: "/brand/logomark-dark.svg",
    apple: "/brand/logomark-dark.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen flex flex-col bg-background text-text-primary">
        <CurrencyProvider>
          <SkipToContent />
          <ScrollObserver />
          {children}
        </CurrencyProvider>
      </body>
    </html>
  );
}

