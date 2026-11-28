import type { Metadata } from "next";

const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Coinote. A quiet place for your spending. A gold heatmap of a month, one square per day.",
};

/** Metadata for a secondary page, keeping the shared large link preview card. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} · Coinote`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Coinote",
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: "@coinoteapp",
      creator: "@ShayneNSG",
      title: fullTitle,
      description,
      images: [{ url: "/twitter-image.png", alt: OG_IMAGE.alt }],
    },
  };
}
