"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Users, HandHeart } from "lucide-react";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, floatAnimation } from "@/lib/animations";

export default function VolunteerCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-teal-600 to-accent" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      {/* Floating elements */}
      <motion.div animate={floatAnimation} className="absolute top-16 left-[10%] w-20 h-20 rounded-full bg-white/10 blur-xl" />
      <motion.div animate={{ ...floatAnimation, transition: { ...floatAnimation.transition, delay: 1 } }} className="absolute bottom-16 right-[15%] w-32 h-32 rounded-full bg-white/10 blur-xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
              <HandHeart size={16} className="text-white" />
              <span className="text-sm font-semibold text-white/90">Join Our Team</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-6">
              Become a Volunteer,<br />
              <span className="text-secondary-light">Change the World</span>
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
              Join 18,500+ passionate volunteers making a real difference every day. No special skills required — just a big heart and willingness to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/volunteer"
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <Users size={20} />
                Apply Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🌱", title: "Plant Trees", count: "25,000+" },
                { icon: "🩸", title: "Donate Blood", count: "5,200+" },
                { icon: "📚", title: "Teach Children", count: "8,500+" },
                { icon: "🍲", title: "Feed People", count: "75,000+" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center"
                >
                  <span className="text-3xl mb-3 block">{item.icon}</span>
                  <div className="font-heading font-bold text-white text-lg mb-1">{item.count}</div>
                  <div className="text-sm text-white/70">{item.title}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
