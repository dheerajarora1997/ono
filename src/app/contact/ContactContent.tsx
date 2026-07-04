"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  MapPin, Mail, Phone, Clock, Send, MessageCircle,
  Globe, Camera, Briefcase, Play, CheckCircle,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQAccordion from "@/components/ui/FAQAccordion";

const faqItems = [
  { question: "How can I volunteer with ONO?", answer: "You can apply through our Volunteer page. Fill out the application form, and our team will review your application within 48 hours. No prior experience is required — just a willingness to make a difference." },
  { question: "Is my donation tax-deductible?", answer: "Yes! ONO is an 80G certified organization. All donations are eligible for tax deduction under Section 80G of the Income Tax Act. You will receive a donation receipt for your records." },
  { question: "How are the donated funds used?", answer: "All funds are used directly for our programs — education, healthcare, environment, and community development. We maintain 100% financial transparency and publish quarterly impact reports." },
  { question: "Can I organize a campaign in my city?", answer: "Absolutely! We encourage community-led initiatives. Contact us through this form or WhatsApp, and our team will guide you through the process of organizing a campaign in your area." },
  { question: "Do you provide volunteer certificates?", answer: "Yes, all active volunteers receive certificates of appreciation, letters of recommendation, and are recognized at our annual volunteer awards ceremony." },
  { question: "How can my company partner with ONO?", answer: "We welcome CSR partnerships and corporate volunteering programs. Contact us via email at info@overandout.org with your company details and areas of interest." },
];

export default function ContactContent() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Mail size={16} className="text-primary" />
              <span className="text-sm font-semibold text-primary">Get in Touch</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark mb-6">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Have questions, want to partner, or ready to volunteer? We&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, title: "Address", value: siteConfig.contact.address, color: "from-primary to-teal-400" },
              { icon: Mail, title: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, color: "from-accent to-blue-400" },
              { icon: Phone, title: "Phone", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`, color: "from-secondary to-orange-400" },
              { icon: Clock, title: "Office Hours", value: siteConfig.contact.officeHours, color: "from-purple-500 to-violet-400" },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeInUp} whileHover={{ y: -4 }} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg text-center">
                <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <item.icon size={22} className="text-white" />
                </div>
                <h3 className="font-heading font-bold text-dark mb-2">{item.title}</h3>
                {item.href ? (
                  <a href={item.href} className="text-sm text-primary hover:underline">{item.value}</a>
                ) : (
                  <p className="text-sm text-text-secondary">{item.value}</p>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-20 section-gradient-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl h-full min-h-[400px]">
                <iframe
                  src={siteConfig.contact.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "400px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ONO Office Location"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {submitted ? (
                <div className="bg-green-50 rounded-3xl p-12 text-center border border-green-200 h-full flex flex-col items-center justify-center">
                  <CheckCircle size={64} className="text-green-500 mb-6" />
                  <h3 className="font-heading font-bold text-2xl text-dark mb-4">Message Sent!</h3>
                  <p className="text-text-secondary">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-5">
                  <h3 className="font-heading font-bold text-xl text-dark mb-2">Send us a Message</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" required placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                    <input type="email" required placeholder="Your Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  </div>
                  <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  <input type="text" required placeholder="Subject" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  <textarea rows={5} required placeholder="Your Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" />
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-shadow btn-ripple">
                    <Send size={20} /> Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-heading font-bold text-2xl text-dark mb-8">Follow Us on Social Media</h3>
          <div className="flex justify-center gap-4">
            {[
              { icon: Globe, label: "Facebook", href: siteConfig.social.facebook },
              { icon: MessageCircle, label: "Twitter", href: siteConfig.social.twitter },
              { icon: Camera, label: "Instagram", href: siteConfig.social.instagram },
              { icon: Briefcase, label: "LinkedIn", href: siteConfig.social.linkedin },
              { icon: Play, label: "YouTube", href: siteConfig.social.youtube },
            ].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary hover:shadow-lg transition-all" aria-label={label}>
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 section-gradient-2" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="FAQ" title="Frequently Asked Questions" subtitle="Find answers to the most common questions about ONO." />
          <FAQAccordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
