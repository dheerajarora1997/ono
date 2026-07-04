"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Shield, FileText, CreditCard, Cookie, BookOpen } from "lucide-react";
import { fadeInUp } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

const tabs = [
  { id: "privacy", label: "Privacy Policy", icon: Shield },
  { id: "terms", label: "Terms & Conditions", icon: FileText },
  { id: "refund", label: "Refund Policy", icon: CreditCard },
  { id: "cookies", label: "Cookie Policy", icon: Cookie },
  { id: "conduct", label: "Code of Conduct", icon: BookOpen },
];

const content: Record<string, { title: string; sections: { heading: string; text: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      { heading: "Information We Collect", text: "We collect personal information such as name, email, phone number, and address when you volunteer, donate, or contact us. We may also collect anonymous usage data through cookies." },
      { heading: "How We Use Your Information", text: "Your information is used to process donations, manage volunteer applications, send newsletters and updates, improve our services, and comply with legal requirements." },
      { heading: "Data Protection", text: "We implement industry-standard security measures to protect your personal data. We do not sell, trade, or rent your personal information to third parties." },
      { heading: "Your Rights", text: "You have the right to access, correct, or delete your personal data. Contact us at info@overandout.org to exercise these rights." },
      { heading: "Third-Party Services", text: "We may use third-party services for payment processing, email delivery, and analytics. These services have their own privacy policies." },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    sections: [
      { heading: "Acceptance of Terms", text: "By accessing and using the OverAndOut Organisation website, you accept and agree to be bound by these Terms and Conditions." },
      { heading: "Donations", text: "All donations are voluntary and non-refundable unless otherwise specified. Donation receipts for 80G tax benefits will be issued within 7 business days." },
      { heading: "Volunteer Agreement", text: "Volunteers agree to follow ONO's code of conduct, represent the organization ethically, and maintain confidentiality of sensitive information." },
      { heading: "Intellectual Property", text: "All content on this website, including text, graphics, logos, and images, is the property of OverAndOut Organisation and protected by copyright laws." },
      { heading: "Limitation of Liability", text: "ONO shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or participation in our programs." },
    ],
  },
  refund: {
    title: "Refund Policy",
    sections: [
      { heading: "Donation Refunds", text: "Donations made to OverAndOut Organisation are generally non-refundable as they are immediately allocated to ongoing programs and campaigns." },
      { heading: "Exceptional Circumstances", text: "Refund requests may be considered in cases of duplicate transactions, incorrect amounts, or unauthorized payments. Such requests must be made within 30 days." },
      { heading: "Refund Process", text: "To request a refund, email info@overandout.org with your donation receipt number, transaction details, and reason for the refund request." },
      { heading: "Processing Time", text: "Approved refunds will be processed within 15-30 business days and credited back to the original payment method." },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    sections: [
      { heading: "What Are Cookies", text: "Cookies are small text files stored on your device when you visit our website. They help us improve your browsing experience and understand website usage." },
      { heading: "Types of Cookies We Use", text: "We use essential cookies for website functionality, analytics cookies to understand traffic patterns, and preference cookies to remember your settings like dark mode." },
      { heading: "Managing Cookies", text: "You can control cookies through your browser settings. Disabling cookies may affect some website features." },
      { heading: "Third-Party Cookies", text: "Some third-party services like Google Analytics may set their own cookies. These are governed by their respective privacy policies." },
    ],
  },
  conduct: {
    title: "Code of Conduct",
    sections: [
      { heading: "Our Commitment", text: "OverAndOut Organisation is committed to providing a safe, inclusive, and respectful environment for all volunteers, staff, beneficiaries, and community members." },
      { heading: "Expected Behavior", text: "All members must treat others with respect and dignity, act ethically and honestly, maintain confidentiality, follow organizational guidelines, and promote diversity and inclusion." },
      { heading: "Unacceptable Behavior", text: "Discrimination, harassment, bullying, violence, corruption, misuse of organizational resources, and any form of exploitation are strictly prohibited." },
      { heading: "Reporting & Enforcement", text: "Violations should be reported to conduct@overandout.org. All reports are investigated confidentially. Violations may result in warning, suspension, or termination." },
      { heading: "Amendments", text: "ONO reserves the right to update this Code of Conduct. Members will be notified of significant changes." },
    ],
  },
};

export default function PoliciesContent() {
  const [activeTab, setActiveTab] = useState("privacy");

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-dark mb-6">
              Legal & <span className="gradient-text">Policies</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Transparency and accountability are our core values. Read our policies below.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg"
                    : "bg-white text-text-secondary border border-slate-200 hover:border-primary/30"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl"
          >
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-dark mb-8">
              {content[activeTab].title}
            </h2>
            <div className="space-y-8">
              {content[activeTab].sections.map((section, i) => (
                <div key={i}>
                  <h3 className="font-heading font-bold text-lg text-dark mb-3">
                    {i + 1}. {section.heading}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {section.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-slate-200">
              <p className="text-xs text-text-secondary">
                Last updated: January 2024 · OverAndOut Organisation (Registration No: HR/NGO/2020/45871)
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
