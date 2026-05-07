import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bd-medicine-checker.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BD Medicine Checker — Prices, Generics & Pharmacies in Bangladesh",
    template: "%s · BD Medicine Checker",
  },
  description:
    "Search any medicine in Bangladesh to instantly find prices, generic alternatives, and nearby pharmacies. Powered by curated DGDA-listed brand data.",
  keywords: [
    "Bangladesh medicine price",
    "DGDA",
    "MedEx Bangladesh",
    "medicine checker",
    "generic alternatives Bangladesh",
    "pharmacy near me Bangladesh",
    "ঔষধের দাম",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "BD Medicine Checker",
    description:
      "Find Bangladesh medicine prices, generic alternatives & nearby pharmacies in seconds.",
    url: SITE_URL,
    siteName: "BD Medicine Checker",
    locale: "en_BD",
  },
  twitter: {
    card: "summary_large_image",
    title: "BD Medicine Checker",
    description:
      "Find Bangladesh medicine prices, generic alternatives & nearby pharmacies in seconds.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#10b981",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
