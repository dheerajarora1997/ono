import type { Metadata } from "next";
import DonateContent from "./DonateContent";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Donate to OverAndOut Organisation and help fund education, healthcare, and community development programs across India. 80G tax-deductible. UPI, Card, Bank Transfer accepted.",
  keywords: [
    "donate NGO India",
    "80G donation",
    "tax deductible donation",
    "ONO donate",
    "support education India",
    "charity donation",
  ],
  openGraph: {
    title: "Make a Donation | OverAndOut Organisation",
    description:
      "Every rupee you donate directly funds education, healthcare, and community development programs across India.",
    url: "/donate",
  },
  alternates: {
    canonical: "/donate",
  },
};

export default function DonatePage() {
  return <DonateContent />;
}
