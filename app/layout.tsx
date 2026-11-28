import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Set NEXT_PUBLIC_SITE_URL to your real website address once you have one
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const description =
  "Mighty God Aluminium Tech: aluminium and glass fabrication and installation for homes, offices and commercial spaces. Windows, doors, frameless glass and partitions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mighty God Aluminium Tech | Aluminium & Glass Solutions",
    template: "%s | Mighty God Aluminium Tech",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Mighty God Aluminium Tech",
    title: "Mighty God Aluminium Tech",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mighty God Aluminium Tech",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
