"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { campaigns } from "@/data/campaigns";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { formatCurrency } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  TreePine: LucideIcons.TreePine,
  Smile: LucideIcons.Smile,
  Droplets: LucideIcons.Droplets,
  Sparkles: LucideIcons.Sparkles,
  UtensilsCrossed: LucideIcons.UtensilsCrossed,
  ShieldCheck: LucideIcons.ShieldCheck,
  Monitor: LucideIcons.Monitor,
};

export default function FeaturedCampaigns() {
  const featured = campaigns.slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Active Campaigns"
          title="Make a Difference Today"
          subtitle="Join our ongoing campaigns and be part of the change. Every contribution matters."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featured.map((campaign) => {
            const Icon = iconMap[campaign.icon] || LucideIcons.Star;
            const progress = Math.round((campaign.raised / campaign.goal) * 100);

            return (
              <motion.div
                key={campaign.id}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg shadow-black/[0.03] hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  {/* Color top */}
                  <div className={`h-2 bg-gradient-to-r ${campaign.color}`} />

                  <div className="p-6 flex flex-col flex-1">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${campaign.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon size={22} className="text-white" />
                    </div>

                    <h3 className="font-heading font-bold text-lg text-dark mb-2">
                      {campaign.title}
                    </h3>

                    <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2 flex-1">
                      {campaign.description}
                    </p>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-medium mb-2">
                        <span className="text-primary">{formatCurrency(campaign.raised)}</span>
                        <span className="text-text-secondary">{formatCurrency(campaign.goal)}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                          className={`h-full bg-gradient-to-r ${campaign.color} rounded-full`}
                        />
                      </div>
                      <div className="text-right mt-1">
                        <span className="text-xs font-semibold text-primary">{progress}%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">
                        {campaign.volunteers.toLocaleString()} volunteers
                      </span>
                      <Link
                        href="/campaigns"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all"
                      >
                        Details <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary/10 text-primary font-semibold rounded-2xl hover:bg-primary hover:text-white transition-all duration-300"
          >
            View All Campaigns
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
