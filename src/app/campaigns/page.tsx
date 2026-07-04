import type { Metadata } from "next";
import CampaignsContent from "./CampaignsContent";

export const metadata: Metadata = {
  title: "Campaigns",
  description:
    "Explore ONO's active campaigns — Mission Green India, Project Smile, Blood Donation Drives, Clean India, and more. Donate or volunteer to make an impact.",
  keywords: [
    "ONO campaigns",
    "NGO campaigns India",
    "tree plantation drive",
    "blood donation",
    "clean India",
    "social campaigns",
  ],
  openGraph: {
    title: "Active Campaigns | OverAndOut Organisation",
    description:
      "Join our ongoing campaigns and be part of the transformation. Every effort counts.",
    url: "/campaigns",
  },
  alternates: {
    canonical: "/campaigns",
  },
};

export default function CampaignsPage() {
  return <CampaignsContent />;
}
