import type { Metadata } from "next";

import { VideoBatchRenamerWorkspace } from "@/components/video-batch-renamer-workspace";
import {
  siteDescription,
  siteKeywords,
  siteName,
  siteRepositoryUrl,
  siteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: siteName,
  description: siteDescription,
  keywords: siteKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteName,
    description: siteDescription,
    url: siteUrl,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteName,
    description: siteDescription,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    url: siteUrl,
    sameAs: [siteRepositoryUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <VideoBatchRenamerWorkspace />
    </>
  );
}
