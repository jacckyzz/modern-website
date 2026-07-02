import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sampada-agutale.vercel.app"),
  title: {
    default: "Sampada Agutale — Software Developer & IoT Engineer",
    template: "%s — Sampada Agutale",
  },
  description:
    "Sampada Agutale is a software developer and IoT engineer building industrial IoT solutions, real-time monitoring systems, and cloud-powered software that solves real-world problems.",
  keywords: [
    "Sampada Agutale",
    "Software Developer",
    "IoT Engineer",
    "Industrial IoT",
    "AWS IoT",
    "Real-time monitoring",
    "React",
    "Node.js",
  ],
  authors: [{ name: "Sampada Agutale" }],
  creator: "Sampada Agutale",
  openGraph: {
    type: "website",
    title: "Sampada Agutale — Software Developer & IoT Engineer",
    description:
      "Building intelligent software, industrial IoT solutions, and cloud-powered systems that solve real-world problems.",
    siteName: "Sampada Agutale",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sampada Agutale — Software Developer & IoT Engineer",
    description:
      "Building intelligent software, industrial IoT solutions, and cloud-powered systems that solve real-world problems.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased`}
    >
      <body className="min-h-screen antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
