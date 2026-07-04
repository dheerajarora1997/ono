import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with OverAndOut Organisation. Contact us for volunteering, donations, partnerships, or inquiries. Located in Bahadurgarh, Haryana, India.",
  keywords: [
    "contact ONO",
    "OverAndOut Organisation contact",
    "NGO contact India",
    "volunteer inquiry",
    "partnership NGO",
    "Bahadurgarh NGO",
  ],
  openGraph: {
    title: "Contact Us | OverAndOut Organisation",
    description:
      "Have questions, want to partner, or ready to volunteer? Get in touch with the ONO team.",
    url: "/contact",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
