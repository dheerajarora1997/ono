import type { Metadata } from "next";
import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos from ONO's campaigns, events, tree plantations, community drives, and volunteer activities across India.",
  keywords: [
    "ONO gallery",
    "NGO photos India",
    "volunteer events",
    "campaign photos",
    "community service images",
  ],
  openGraph: {
    title: "Photo Gallery | OverAndOut Organisation",
    description:
      "A glimpse into our work, events, and the communities we serve across 40+ cities in India.",
    url: "/gallery",
  },
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return <GalleryContent />;
}
