"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart, Mail, Phone, MapPin,
  ArrowRight, Shield, Globe, MessageCircle, Camera, Briefcase, Play,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { footerLinks } from "@/data/navigation";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Newsletter from "@/components/ui/Newsletter";

export default function Footer() {
  return (
    <footer className="relative bg-dark text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      {/* Newsletter Section */}
      <div className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Newsletter />
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {/* Brand Column */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-heading font-extrabold text-lg">
                O
              </div>
              <div>
                <div className="font-heading font-extrabold text-lg">ONO</div>
                <div className="text-[10px] text-slate-400 tracking-wider uppercase">OverAndOut</div>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {siteConfig.tagline}
            </p>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg">
                <Shield size={14} className="text-green-400" />
                <span className="text-xs text-green-400 font-medium">80G Certified</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <Shield size={14} className="text-blue-400" />
                <span className="text-xs text-blue-400 font-medium">12A Registered</span>
              </div>
            </div>
            <div className="flex gap-3">
              {[
                { icon: Globe, href: siteConfig.social.facebook, label: "Facebook" },
                { icon: MessageCircle, href: siteConfig.social.twitter, label: "Twitter" },
                { icon: Camera, href: siteConfig.social.instagram, label: "Instagram" },
                { icon: Briefcase, href: siteConfig.social.linkedin, label: "LinkedIn" },
                { icon: Play, href: siteConfig.social.youtube, label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-primary/20 flex items-center justify-center text-slate-400 hover:text-primary-light transition-all duration-200"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-heading font-bold text-base mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowRight size={12} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-heading font-bold text-base mb-6">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowRight size={12} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <h3 className="font-heading font-bold text-base mb-4">Legal</h3>
                <ul className="space-y-3">
                  {footerLinks.legal.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        <ArrowRight size={12} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-heading font-bold text-base mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={18} className="text-primary-light flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400">{siteConfig.contact.address}</span>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                  <Mail size={18} className="text-primary-light flex-shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                  <Phone size={18} className="text-primary-light flex-shrink-0" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="pt-2">
                <div className="text-xs text-slate-500">
                  <p>Registration No: {siteConfig.registrationNo}</p>
                  <p className="mt-1">{siteConfig.contact.officeHours}</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} OverAndOut Organisation. All rights reserved.
            </p>
            <p className="flex items-center gap-1.5 text-sm text-slate-500">
              Made with <Heart size={14} className="text-red-500" fill="currentColor" /> for a better India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
