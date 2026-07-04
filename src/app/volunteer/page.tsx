import type { Metadata } from "next";
import VolunteerContent from "./VolunteerContent";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Join 18,500+ ONO volunteers across 40+ cities. Apply to volunteer for education, health, environment, and community campaigns. Get certificates, training, and recognition.",
  keywords: [
    "volunteer India",
    "ONO volunteer",
    "NGO volunteering",
    "youth volunteer",
    "social work volunteer",
    "community service",
  ],
  openGraph: {
    title: "Volunteer with ONO | OverAndOut Organisation",
    description:
      "Join 18,500+ passionate volunteers making a real difference across India. No special skills required — just a big heart.",
    url: "/volunteer",
  },
  alternates: {
    canonical: "/volunteer",
  },
};

export default function VolunteerPage() {
  return <VolunteerContent />;
}
