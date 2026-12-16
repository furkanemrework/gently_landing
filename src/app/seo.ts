import type { Metadata } from "next";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://gently.work");
export const pages = {
  "/": {
    title: "Gently — Turn Cold Signals Into Warm Meetings",
    description: "Turn business signals into meaningful conversations with personalized letters, thoughtful gifts and human-first B2B outreach.",
  },
  "/gently/trends": {
    title: "Explore Market Trends — Gently",
    description: "Discover promising markets for your next B2B outreach campaign based on your industry and ideal customer.",
  },
  "/gently/demo-letter": {
    title: "Book a Demo — Gently",
    description: "Discover how Gently turns timely business signals into personalized outreach and warm conversations.",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const copy = pages[path];
  const image = {
    url: new URL("/gently/share.jpg", siteUrl).href,
    alt: "Gently — Turn cold signals into warm meetings. A letter wrapped in a blue ribbon.",
  };
  return {
    ...copy,
    alternates: { canonical: path },
    openGraph: {
      ...copy,
      type: "website",
      siteName: "Gently",
      url: path,
      images: [{ ...image, width: 1200, height: 630, type: "image/jpeg" }],
    },
    twitter: { ...copy, card: "summary_large_image", images: [image] },
  };
}
