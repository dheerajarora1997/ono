"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { programs } from "@/data/programs";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  GraduationCap: LucideIcons.GraduationCap, Crown: LucideIcons.Crown, Monitor: LucideIcons.Monitor,
  Stethoscope: LucideIcons.Stethoscope, Droplets: LucideIcons.Droplets, TreePine: LucideIcons.TreePine,
  PawPrint: LucideIcons.PawPrint, UtensilsCrossed: LucideIcons.UtensilsCrossed, ShieldAlert: LucideIcons.ShieldAlert,
  Building2: LucideIcons.Building2,
};

export default function ProgramsContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-teal-50 to-green-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm font-semibold text-primary">Our Programs</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark mb-6">
              Programs That <span className="gradient-text">Transform</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From education to environmental sustainability, our programs create lasting impact across communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid md:grid-cols-2 gap-8">
            {programs.map((program) => {
              const Icon = iconMap[program.icon] || LucideIcons.Star;
              return (
                <motion.div key={program.id} variants={fadeInUp} whileHover={{ y: -6 }} className="group">
                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-xl transition-all h-full">
                    <div className={`h-3 bg-gradient-to-r ${program.color}`} />
                    <div className="p-8">
                      <div className="flex items-start gap-4 mb-6">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          <Icon size={24} className="text-white" />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-xl text-dark mb-1">{program.title}</h3>
                          <p className="text-sm text-text-secondary">{program.shortDescription}</p>
                        </div>
                      </div>

                      <p className="text-sm text-text-secondary leading-relaxed mb-6">{program.description}</p>

                      <div className="mb-6">
                        <h4 className="font-heading font-semibold text-sm text-dark mb-3">Key Objectives</h4>
                        <ul className="space-y-2">
                          {program.objectives.slice(0, 3).map((obj) => (
                            <li key={obj} className="flex items-start gap-2 text-sm text-text-secondary">
                              <LucideIcons.CheckCircle size={14} className="text-primary flex-shrink-0 mt-0.5" />
                              {obj}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {program.impact.map((stat) => (
                          <span key={stat} className="px-3 py-1.5 bg-primary/5 text-primary text-xs font-semibold rounded-lg">
                            {stat}
                          </span>
                        ))}
                      </div>

                      <Link href="/volunteer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                        Volunteer for this program <LucideIcons.ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}
