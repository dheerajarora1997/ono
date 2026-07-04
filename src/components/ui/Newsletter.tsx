"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
      <div className="text-center lg:text-left">
        <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
          <Sparkles size={20} className="text-secondary" />
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Newsletter</span>
        </div>
        <h3 className="font-heading font-bold text-2xl text-white mb-2">Stay Updated with Our Impact</h3>
        <p className="text-slate-400 text-sm max-w-md">
          Join 10,000+ subscribers and get weekly updates about our campaigns, events, and impact stories.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full sm:w-72 px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
            aria-label="Email address for newsletter"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow btn-ripple"
        >
          {submitted ? (
            <>
              <span>Subscribed!</span>
              <Sparkles size={16} />
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <Send size={16} />
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
}
