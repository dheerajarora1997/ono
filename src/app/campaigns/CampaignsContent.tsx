"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { campaigns } from "@/data/campaigns";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { formatCurrency, getTimeRemaining } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import { useEffect, useState } from "react";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  TreePine: LucideIcons.TreePine, Smile: LucideIcons.Smile, Droplets: LucideIcons.Droplets,
  Sparkles: LucideIcons.Sparkles, UtensilsCrossed: LucideIcons.UtensilsCrossed,
  ShieldCheck: LucideIcons.ShieldCheck, Monitor: LucideIcons.Monitor,
};

function CountdownTimer({ deadline }: { deadline: string }) {
  const [time, setTime] = useState(getTimeRemaining(deadline));
  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeRemaining(deadline)), 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  return (
    <div className="flex gap-2">
      {[
        { label: "Days", value: time.days },
        { label: "Hrs", value: time.hours },
        { label: "Min", value: time.minutes },
        { label: "Sec", value: time.seconds },
      ].map((unit) => (
        <div key={unit.label} className="text-center">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center font-heading font-bold text-lg text-primary">
            {String(unit.value).padStart(2, "0")}
          </div>
          <div className="text-[10px] text-text-secondary mt-1">{unit.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function CampaignsContent() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              <span className="text-sm font-semibold text-secondary">Active Campaigns</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark mb-6">
              Campaigns for <span className="gradient-text">Change</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Join our ongoing campaigns and be part of the transformation. Every effort counts.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-8">
            {campaigns.map((campaign) => {
              const Icon = iconMap[campaign.icon] || LucideIcons.Star;
              const progress = Math.round((campaign.raised / campaign.goal) * 100);
              return (
                <motion.div key={campaign.id} variants={fadeInUp} className="group">
                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-xl transition-all">
                    <div className={`h-2 bg-gradient-to-r ${campaign.color}`} />
                    <div className="p-8">
                      <div className="grid lg:grid-cols-3 gap-8 items-center">
                        <div className="lg:col-span-2">
                          <div className="flex items-center gap-4 mb-4">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${campaign.color} flex items-center justify-center shadow-lg`}>
                              <Icon size={24} className="text-white" />
                            </div>
                            <div>
                              <h3 className="font-heading font-bold text-xl text-dark">{campaign.title}</h3>
                              <div className="flex items-center gap-3 text-sm text-text-secondary">
                                <span className="flex items-center gap-1"><LucideIcons.Users size={14} /> {campaign.volunteers.toLocaleString()} volunteers</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-text-secondary leading-relaxed mb-6">{campaign.description}</p>

                          {/* Progress bar */}
                          <div className="mb-4">
                            <div className="flex justify-between text-sm font-medium mb-2">
                              <span className="text-dark">Raised: <span className="text-primary">{formatCurrency(campaign.raised)}</span></span>
                              <span className="text-text-secondary">Goal: {formatCurrency(campaign.goal)}</span>
                            </div>
                            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                              <motion.div initial={{ width: 0 }} whileInView={{ width: `${progress}%` }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }} className={`h-full bg-gradient-to-r ${campaign.color} rounded-full`} />
                            </div>
                            <div className="text-right mt-1"><span className="text-sm font-bold text-primary">{progress}% funded</span></div>
                          </div>

                          {/* Share buttons */}
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-text-secondary">Share:</span>
                            {["WhatsApp", "Twitter", "Facebook"].map((platform) => (
                              <button key={platform} className="px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-medium text-text-secondary hover:bg-primary/10 hover:text-primary transition-colors">
                                {platform}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col items-center gap-6">
                          <CountdownTimer deadline={campaign.deadline} />
                          <a href="/donate" className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-secondary to-orange-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all btn-ripple">
                            <LucideIcons.Heart size={18} fill="white" /> Donate Now
                          </a>
                        </div>
                      </div>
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
