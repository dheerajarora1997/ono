import type { Metadata } from "next";
import ProgramsContent from "./ProgramsContent";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore ONO's programs in education, healthcare, environment, women empowerment, digital literacy, and community development across India.",
  keywords: [
    "ONO programs",
    "NGO programs India",
    "education program",
    "health initiative",
    "environmental sustainability",
    "community development",
    "women empowerment",
    "digital literacy",
  ],
  openGraph: {
    title: "Our Programs | OverAndOut Organisation",
    description:
      "From education to environmental sustainability, our programs create lasting impact across communities in 40+ cities.",
    url: "/programs",
  },
  alternates: {
    canonical: "/programs",
  },
};

export default function ProgramsPage() {
  return <ProgramsContent />;
}
