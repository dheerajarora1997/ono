"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp } from "@/lib/animations";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  children?: ReactNode;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  center = true,
  light = false,
  children,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={cn("mb-12 md:mb-16", center && "text-center")}
    >
      {badge && (
        <div className={cn("inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4", light ? "bg-white/10 text-white/80" : "bg-primary/10 text-primary")}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {badge}
        </div>
      )}
      <h2
        className={cn(
          "font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight mb-4",
          light ? "text-white" : "text-dark"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg max-w-2xl leading-relaxed",
            center && "mx-auto",
            light ? "text-white/70" : "text-text-secondary"
          )}
        >
          {subtitle}
        </p>
      )}
      {children}
    </motion.div>
  );
}
