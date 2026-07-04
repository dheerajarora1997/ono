"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { impactStats } from "@/data/stats";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Users: LucideIcons.Users,
  Flag: LucideIcons.Flag,
  MapPin: LucideIcons.MapPin,
  Heart: LucideIcons.Heart,
  TreePine: LucideIcons.TreePine,
  Droplets: LucideIcons.Droplets,
};

const colorClasses = [
  "from-primary to-teal-400",
  "from-accent to-blue-400",
  "from-secondary to-orange-400",
  "from-pink-500 to-rose-400",
  "from-green-500 to-emerald-400",
  "from-red-500 to-rose-400",
];

export default function Stats() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Impact"
          title="Numbers That Speak Volumes"
          subtitle="Every number represents a life touched, a community uplifted, and a step towards a better India."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {impactStats.map((stat, index) => {
            const Icon = iconMap[stat.icon] || LucideIcons.Star;
            return (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative group"
              >
                <div className="relative bg-white rounded-3xl p-6 text-center border border-slate-100 shadow-lg shadow-black/[0.03] hover:shadow-xl transition-all duration-300 h-full">
                  {/* Gradient accent top */}
                  <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-b-full bg-gradient-to-r ${colorClasses[index]}`} />

                  <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${colorClasses[index]} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon size={24} className="text-white" />
                  </div>

                  <div className="font-heading font-extrabold text-2xl sm:text-3xl text-dark mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>

                  <div className="text-xs sm:text-sm font-medium text-text-secondary">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
