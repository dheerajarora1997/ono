"use client";

import { motion } from "framer-motion";
import { partners } from "@/data/partners";
import { fadeInUp } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Partners() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Partners"
          title="Trusted by Leading Organizations"
          subtitle="We partner with some of the most respected organizations to maximize our impact."
        />

        {/* Marquee */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="flex animate-marquee">
            {[...partners, ...partners].map((partner, i) => (
              <div
                key={`${partner.name}-${i}`}
                className="flex-shrink-0 mx-8 flex items-center justify-center"
              >
                <div className="w-40 h-20 rounded-2xl bg-white border border-slate-100 flex items-center justify-center px-6 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-500 shadow-sm hover:shadow-md">
                  <span className="font-heading font-bold text-sm text-text-secondary text-center leading-tight">
                    {partner.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
