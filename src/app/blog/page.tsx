import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read stories, insights, and updates from OverAndOut Organisation. Articles on youth leadership, community service, blood donation, women empowerment, and more.",
  keywords: [
    "ONO blog",
    "NGO blog India",
    "youth leadership",
    "community service stories",
    "social impact articles",
    "volunteer stories",
  ],
  openGraph: {
    title: "Blog | OverAndOut Organisation",
    description:
      "Read about our work, impact stories, and insights from the field across 40+ cities in India.",
    url: "/blog",
  },
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return <BlogContent />;
}
