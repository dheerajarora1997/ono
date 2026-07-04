"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Heart, Users, Play } from "lucide-react";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, floatAnimation, floatAnimationSlow } from "@/lib/animations";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50" />

      {/* Animated Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #0F766E 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-primary">Est. {siteConfig.founded} · {siteConfig.location.split(",")[0]}</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] text-dark mb-6">
              Empowering{" "}
              <span className="gradient-text">Youth</span>
              <br />
              Inspiring{" "}
              <span className="relative inline-block">
                Change
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8C30 3 70 2 100 5C130 8 170 10 198 4" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-text-secondary leading-relaxed mb-8 max-w-lg">
              {siteConfig.tagline} Join {" "}
              <span className="font-semibold text-primary">18,500+ volunteers</span> across{" "}
              <span className="font-semibold text-primary">40+ cities</span> making a difference every day.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/donate"
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary to-orange-500 text-white font-bold rounded-2xl shadow-xl shadow-secondary/30 hover:shadow-secondary/50 hover:scale-105 transition-all duration-300 btn-ripple"
              >
                <Heart size={20} fill="white" />
                Donate Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/volunteer"
                className="group flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-bold rounded-2xl hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Users size={20} />
                Join as Volunteer
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={fadeInUp} className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="font-heading font-bold text-dark">18,500+</div>
                <div className="text-xs text-text-secondary">Active Volunteers</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="relative hidden lg:block"
          >
            {/* Abstract illustration using shapes */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main circle */}
              <motion.div
                animate={floatAnimation}
                className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20"
              />

              {/* Floating cards */}
              <motion.div
                animate={floatAnimationSlow}
                className="absolute top-10 right-0 glass-card rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <Users size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-dark">18,500+</div>
                    <div className="text-xs text-text-secondary">Volunteers</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ ...floatAnimation, transition: { ...floatAnimation.transition, delay: 1 } }}
                className="absolute bottom-20 left-0 glass-card rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-orange-500 flex items-center justify-center">
                    <Heart size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-dark">1,50,000+</div>
                    <div className="text-xs text-text-secondary">Lives Impacted</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ ...floatAnimationSlow, transition: { ...floatAnimationSlow.transition, delay: 2 } }}
                className="absolute top-1/2 right-4 glass-card rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center">
                    <Play size={18} className="text-white" fill="white" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-dark">300+</div>
                    <div className="text-xs text-text-secondary">Campaigns</div>
                  </div>
                </div>
              </motion.div>

              {/* Center decorative element */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary to-accent opacity-20 blur-2xl" />
                <div className="absolute w-32 h-32 rounded-3xl bg-gradient-to-br from-primary to-accent rotate-45 opacity-30" />
              </div>

              {/* Small floating dots */}
              <motion.div animate={{ y: [-5, 5, -5], transition: { duration: 3, repeat: Infinity } }} className="absolute top-16 left-16 w-4 h-4 rounded-full bg-secondary" />
              <motion.div animate={{ y: [5, -5, 5], transition: { duration: 4, repeat: Infinity } }} className="absolute bottom-32 right-16 w-3 h-3 rounded-full bg-accent" />
              <motion.div animate={{ y: [-8, 8, -8], transition: { duration: 5, repeat: Infinity } }} className="absolute top-1/3 left-8 w-2 h-2 rounded-full bg-primary" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
}
