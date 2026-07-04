"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Heart, Shield, CreditCard, Building2, Smartphone,
  QrCode, CheckCircle, Sparkles, Copy, Check,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

const amounts = [500, 1000, 2500, 5000, 10000];
const impacts = [
  { amount: 500, desc: "Feeds 10 children for a day", emoji: "🍲" },
  { amount: 1000, desc: "School supplies for 5 students", emoji: "📚" },
  { amount: 2500, desc: "Plants and nurtures 25 trees", emoji: "🌱" },
  { amount: 5000, desc: "Sponsors a village health camp", emoji: "🏥" },
  { amount: 10000, desc: "Educates a child for a full year", emoji: "🎓" },
];

export default function DonateContent() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "bank">("upi");
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  const activeAmount = selectedAmount || Number(customAmount) || 0;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-pink-50 to-red-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full mb-6">
              <Heart size={16} className="text-secondary" />
              <span className="text-sm font-semibold text-secondary">Support Our Mission</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark mb-6">
              Make a <span className="gradient-text">Donation</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Every rupee you donate directly funds education, healthcare, and community development programs across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Cards */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {impacts.map((item) => (
              <motion.div key={item.amount} variants={fadeInUp} whileHover={{ y: -4 }} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-lg text-center">
                <span className="text-2xl mb-2 block">{item.emoji}</span>
                <div className="font-heading font-extrabold text-lg text-primary">₹{item.amount.toLocaleString()}</div>
                <p className="text-xs text-text-secondary mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 section-gradient-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-2xl">
            {/* Amount Selection */}
            <div className="mb-10">
              <h3 className="font-heading font-bold text-xl text-dark mb-6">Choose Amount</h3>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-4">
                {amounts.map((amt) => (
                  <motion.button
                    key={amt}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setSelectedAmount(amt); setCustomAmount(""); }}
                    className={`py-3 rounded-2xl font-heading font-bold text-lg transition-all ${
                      selectedAmount === amt
                        ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg"
                        : "bg-slate-100 text-dark hover:bg-primary/10"
                    }`}
                  >
                    ₹{amt.toLocaleString()}
                  </motion.button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-text-secondary">₹</span>
                <input
                  type="number"
                  placeholder="Custom Amount"
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                  className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-dark font-heading font-bold text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-10">
              <h3 className="font-heading font-bold text-xl text-dark mb-6">Payment Method</h3>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  { id: "upi" as const, icon: Smartphone, label: "UPI" },
                  { id: "card" as const, icon: CreditCard, label: "Card" },
                  { id: "bank" as const, icon: Building2, label: "Bank Transfer" },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex flex-col items-center gap-2 py-4 rounded-2xl transition-all ${
                      paymentMethod === method.id
                        ? "bg-primary/10 border-2 border-primary text-primary"
                        : "bg-slate-50 border-2 border-transparent text-text-secondary"
                    }`}
                  >
                    <method.icon size={24} />
                    <span className="text-sm font-medium">{method.label}</span>
                  </button>
                ))}
              </div>

              {/* UPI */}
              {paymentMethod === "upi" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <Smartphone size={20} className="text-primary" />
                      <div>
                        <div className="text-sm text-text-secondary">UPI ID</div>
                        <div className="font-heading font-bold text-dark">{siteConfig.donation.upi}</div>
                      </div>
                    </div>
                    <button onClick={() => handleCopy(siteConfig.donation.upi, "upi")} className="p-2 rounded-lg hover:bg-slate-200 transition-colors">
                      {copied === "upi" ? <Check size={18} className="text-green-500" /> : <Copy size={18} className="text-text-secondary" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-center p-8 bg-white rounded-2xl border border-slate-200">
                    <div className="w-48 h-48 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center">
                      <QrCode size={64} className="text-slate-400" />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Card */}
              {paymentMethod === "card" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <input placeholder="Card Number" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="MM/YY" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                    <input placeholder="CVV" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  </div>
                  <input placeholder="Cardholder Name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                </motion.div>
              )}

              {/* Bank Transfer */}
              {paymentMethod === "bank" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                  {[
                    { label: "Bank Name", value: siteConfig.donation.bank.name, key: "bank-name" },
                    { label: "Account Number", value: siteConfig.donation.bank.account, key: "account" },
                    { label: "IFSC Code", value: siteConfig.donation.bank.ifsc, key: "ifsc" },
                    { label: "Branch", value: siteConfig.donation.bank.branch, key: "branch" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                      <div>
                        <div className="text-xs text-text-secondary">{item.label}</div>
                        <div className="font-heading font-bold text-sm text-dark">{item.value}</div>
                      </div>
                      <button onClick={() => handleCopy(item.value, item.key)} className="p-2 rounded-lg hover:bg-slate-200 transition-colors">
                        {copied === item.key ? <Check size={16} className="text-green-500" /> : <Copy size={16} className="text-text-secondary" />}
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Donate button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-secondary to-orange-500 text-white font-heading font-bold text-xl rounded-2xl shadow-xl shadow-secondary/30 hover:shadow-secondary/50 transition-all btn-ripple"
            >
              <Heart size={24} fill="white" />
              {activeAmount > 0 ? `Donate ₹${activeAmount.toLocaleString()}` : "Donate Now"}
            </motion.button>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              {["80G Certified", "12A Registered", "CSR Eligible", "100% Secure"].map((badge) => (
                <div key={badge} className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <Shield size={12} className="text-primary" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
