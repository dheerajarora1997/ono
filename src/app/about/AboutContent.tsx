"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Target, Eye, Shield, Heart, Lightbulb, Users, Leaf, Scale,
  Calendar, Award, ArrowRight, Star, Quote, CheckCircle, Trophy,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, floatAnimation } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const valueIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Shield, Heart, Eye, Lightbulb, Users, Scale, Leaf,
};

const timeline = [
  { year: "2020", title: "Founded", description: "ONO was established in Bahadurgarh, Haryana with a vision to empower youth." },
  { year: "2021", title: "First Campaign", description: "Launched Mission Green India and planted 5,000 trees across Haryana." },
  { year: "2022", title: "Rapid Growth", description: "Expanded to 15 cities, crossed 5,000 volunteers, and launched 50+ campaigns." },
  { year: "2023", title: "Recognition", description: "Received government recognition, 80G certification, and partnered with UN Volunteers." },
  { year: "2024", title: "Major Milestone", description: "Crossed 150,000 lives impacted, 300+ campaigns, and 40+ cities nationwide." },
];

export default function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm font-semibold text-primary">About ONO</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark mb-6">
              Our Story of <span className="gradient-text">Impact</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From a small team in Bahadurgarh to a nationwide movement, our journey has been one of passion, purpose, and unwavering commitment to social change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="relative">
                <div className="w-full aspect-[4/5] rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-heading font-extrabold text-4xl mb-4 shadow-2xl">
                      AS
                    </div>
                    <div className="font-heading font-bold text-xl text-dark">Aman Sharma</div>
                    <div className="text-sm text-text-secondary">Founder & CEO</div>
                  </div>
                </div>
                <motion.div
                  animate={floatAnimation}
                  className="absolute -top-4 -right-4 glass-card rounded-2xl p-4 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <Award className="text-secondary" size={20} />
                    <span className="text-sm font-semibold text-dark">Since 2020</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full mb-6">
                <Quote size={16} className="text-secondary" />
                <span className="text-sm font-semibold text-secondary">Founder&apos;s Message</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-dark mb-6">
                A Vision Born from <span className="gradient-text">Compassion</span>
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  &ldquo;When I founded OverAndOut Organisation in 2020, I had one simple belief: that young people have the power to transform India. All they need is the right platform, guidance, and opportunity.&rdquo;
                </p>
                <p>
                  &ldquo;Today, seeing 18,500+ volunteers across 40+ cities working tirelessly to create change fills me with immense pride. Every tree planted, every child educated, every life touched reaffirms our mission.&rdquo;
                </p>
                <p>
                  &ldquo;Our journey has just begun. Together, we will build a compassionate, sustainable, and inclusive India — one community at a time.&rdquo;
                </p>
              </div>
              <div className="mt-6 font-heading font-bold text-dark">
                — Aman Sharma, Founder & CEO
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 section-gradient-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Our Purpose" title="Mission & Vision" />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-teal-400 flex items-center justify-center mb-6">
                <Target size={24} className="text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl text-dark mb-4">Our Mission</h3>
              <p className="text-text-secondary leading-relaxed">{siteConfig.mission}</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center mb-6">
                <Eye size={24} className="text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl text-dark mb-4">Our Vision</h3>
              <p className="text-text-secondary leading-relaxed">{siteConfig.vision}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Our Journey" title="Milestones & Timeline" subtitle="Key moments that defined our growth and impact." />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-center gap-8 mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} pl-12 md:pl-0`}>
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg">
                    <div className="font-heading font-extrabold text-primary text-lg mb-1">{item.year}</div>
                    <div className="font-heading font-bold text-dark mb-2">{item.title}</div>
                    <p className="text-sm text-text-secondary">{item.description}</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-lg z-10" />
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 section-gradient-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="What Guides Us" title="Our Core Values" subtitle="The principles that drive every decision and action at ONO." />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.coreValues.map((value, i) => {
              const Icon = valueIcons[value.icon] || Star;
              return (
                <motion.div key={value.name} variants={fadeInUp} whileHover={{ y: -6 }} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg hover:shadow-xl transition-all text-center">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-dark mb-2">{value.name}</h3>
                  <p className="text-sm text-text-secondary">{value.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Our Team" title="Leadership" subtitle="Meet the passionate individuals driving ONO's mission forward." />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <motion.div key={member.name} variants={fadeInUp} whileHover={{ y: -6 }} className="group">
                <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-xl transition-all">
                  <div className="h-48 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-heading font-extrabold text-3xl shadow-xl group-hover:scale-110 transition-transform">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-heading font-bold text-lg text-dark">{member.name}</h3>
                    <div className="text-sm text-primary font-medium mb-3">{member.role}</div>
                    <p className="text-sm text-text-secondary leading-relaxed">{member.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 section-gradient-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Our Achievements" title="Why Choose ONO?" subtitle="What sets us apart as a trusted, impactful organization." />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "80G Certified", desc: "All donations are tax-deductible under Section 80G of the Income Tax Act." },
              { icon: Trophy, title: "Award Winning", desc: "Recognized by government and international organizations for our impact." },
              { icon: Users, title: "18,500+ Volunteers", desc: "A network of passionate volunteers across 40+ cities in India." },
              { icon: CheckCircle, title: "100% Transparency", desc: "Quarterly reports and complete financial accountability to all donors." },
              { icon: Leaf, title: "Sustainable Impact", desc: "Programs designed for long-term community empowerment, not temporary relief." },
              { icon: Star, title: "5-Star Rated", desc: "Rated 5 stars by donors, volunteers, and partner organizations." },
            ].map((item, i) => (
              <motion.div key={item.title} variants={fadeInUp} whileHover={{ y: -4 }} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg hover:shadow-xl transition-all flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <item.icon size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-dark mb-1">{item.title}</h3>
                  <p className="text-sm text-text-secondary">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
