import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about OverAndOut Organisation (ONO) — our mission, vision, core values, founder's story, leadership team, and our journey of empowering India's youth since 2020.",
  keywords: [
    "About ONO",
    "OverAndOut Organisation story",
    "NGO India",
    "youth empowerment",
    "Aman Sharma founder",
    "ONO mission vision",
  ],
  openGraph: {
    title: "About Us | OverAndOut Organisation",
    description:
      "From a small team in Bahadurgarh to a nationwide movement — discover the story, mission, and values behind ONO.",
    url: "/about",
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
