import type { Metadata } from "next";
import "./globals.css";

const siteName = "Video Batch Renamer";
const siteDescription =
  "Rename video files in batches with a fast frontend workflow for upload, review, and export.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "video batch renamer",
    "batch rename video files",
    "rename videos",
    "video filename tool",
    "file renaming utility",
    "frontend video renamer",
  ],
  referrer: "origin-when-cross-origin",
  creator: siteName,
  publisher: siteName,
  category: "utilities",
  classification: "File management tool",
  alternates: siteUrl
    ? {
        canonical: "/",
      }
    : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    title: siteName,
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: siteName,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
