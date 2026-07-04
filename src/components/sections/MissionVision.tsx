"use client";

import { motion } from "framer-motion";
import { Target, Eye, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

export default function MissionVision() {
  return (
    <section className="py-20 md:py-28 section-gradient-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Who We Are"
          title="Mission & Vision"
          subtitle="Driven by purpose, guided by compassion, and committed to building lasting change."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Mission */}
          <motion.div
            variants={fadeInLeft}
            whileHover={{ y: -4 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            <div className="relative bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-xl shadow-black/[0.03] h-full">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-teal-400 flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                <Target size={28} className="text-white" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-dark mb-4">Our Mission</h3>
              <p className="text-text-secondary leading-relaxed">
                {siteConfig.mission}
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={fadeInRight}
            whileHover={{ y: -4 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent to-purple-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            <div className="relative bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-xl shadow-black/[0.03] h-full">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center mb-6 shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                <Eye size={28} className="text-white" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-dark mb-4">Our Vision</h3>
              <p className="text-text-secondary leading-relaxed">
                {siteConfig.vision}
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16"
        >
          <motion.div variants={fadeInUp} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <Sparkles size={16} />
              Our Core Values
            </div>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {siteConfig.coreValues.map((value, i) => (
              <motion.div
                key={value.name}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-5 py-2.5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-default"
              >
                <span className="text-sm font-medium text-dark">{value.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
