"use client";

import { motion } from "framer-motion";
import { MessageCircle, Heart } from "lucide-react";
import Link from "next/link";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
      {/* WhatsApp */}
      <motion.a
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/918178924143?text=Hi%20ONO!%20I%20would%20like%20to%20know%20more%20about%20your%20work."
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-xl bg-green-500 text-white shadow-lg shadow-green-500/30 hover:shadow-green-500/50 flex items-center justify-center transition-shadow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
      </motion.a>

      {/* Floating Donate */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Link
          href="/donate"
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-orange-500 text-white shadow-lg shadow-accent/30 hover:shadow-accent/50 flex items-center justify-center transition-shadow sm:hidden"
          aria-label="Donate"
        >
          <Heart size={20} fill="white" />
        </Link>
      </motion.div>
    </div>
  );
}
