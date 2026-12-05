import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${portfolioData.profile.fullName} — Full-Stack, AI/ML & QA Portfolio`,
  description:
    "Portfolio of Chandragiri Sandeep — Computer Science student at KL University specializing in Artificial Intelligence & Data Science, full-stack web development, computer vision, generative AI, and software QA.",
  keywords: [
    "Chandragiri Sandeep",
    "Full-Stack Developer",
    "Software Developer",
    "AI/ML",
    "Computer Vision",
    "Generative AI",
    "Software QA",
    "AI Evaluation",
    "KL University",
    "Portfolio",
  ],
  authors: [{ name: portfolioData.profile.fullName }],
  creator: portfolioData.profile.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${portfolioData.profile.fullName} — Developer Portfolio`,
    description: portfolioData.profile.title,
    siteName: portfolioData.profile.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.profile.fullName} — Developer Portfolio`,
    description: portfolioData.profile.title,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
