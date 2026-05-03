import { VideoBatchRenamerWorkspace } from "@/components/video-batch-renamer-workspace";
import {
  siteDescription,
  siteName,
  siteRepositoryUrl,
  siteUrl,
} from "@/lib/site";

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
