import type { Metadata } from "next";
import PoliciesContent from "./PoliciesContent";

export const metadata: Metadata = {
  title: "Legal & Policies",
  description:
    "Read OverAndOut Organisation's privacy policy, terms and conditions, refund policy, cookie policy, and code of conduct. Full transparency and accountability.",
  keywords: [
    "ONO privacy policy",
    "NGO terms conditions",
    "refund policy donation",
    "cookie policy",
    "code of conduct NGO",
  ],
  openGraph: {
    title: "Legal & Policies | OverAndOut Organisation",
    description:
      "Transparency and accountability are our core values. Read our policies.",
    url: "/policies",
  },
  alternates: {
    canonical: "/policies",
  },
};

export default function PoliciesPage() {
  return <PoliciesContent />;
}
