"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { fadeInUp, fadeInLeft, staggerContainer } from "@/lib/animations";

export default function DonationCTA() {
  const impacts = [
    { amount: "₹500", impact: "Feeds 10 children for a day", color: "from-green-400 to-emerald-500" },
    { amount: "₹1,000", impact: "Provides school supplies for 5 students", color: "from-blue-400 to-indigo-500" },
    { amount: "₹2,500", impact: "Plants and nurtures 25 trees", color: "from-teal-400 to-cyan-500" },
    { amount: "₹5,000", impact: "Sponsors a health camp for a village", color: "from-purple-400 to-violet-500" },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Impact cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 gap-4"
          >
            {impacts.map((item, i) => (
              <motion.div
                key={item.amount}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg shadow-black/[0.03] hover:shadow-xl transition-all text-center"
              >
                <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Heart size={22} className="text-white" fill="white" />
                </div>
                <div className="font-heading font-extrabold text-2xl text-dark mb-2">{item.amount}</div>
                <p className="text-xs text-text-secondary leading-relaxed">{item.impact}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Content */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full mb-6">
              <Heart size={16} className="text-secondary" />
              <span className="text-sm font-semibold text-secondary">Support Our Cause</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-dark leading-tight mb-6">
              Every Rupee Makes<br />
              <span className="gradient-text">a Difference</span>
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Your donation directly funds education, healthcare, environmental conservation, and community development programs across India.
            </p>
            <p className="text-sm text-text-secondary mb-8">
              As an <span className="font-semibold text-primary">80G certified</span> organization, all donations are tax-deductible. We maintain 100% financial transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/donate"
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary to-orange-500 text-white font-bold rounded-2xl shadow-xl shadow-secondary/30 hover:shadow-secondary/50 hover:scale-105 transition-all duration-300 btn-ripple"
              >
                <Heart size={20} fill="white" />
                Donate Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
