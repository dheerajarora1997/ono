"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Users, Heart, Award, BookOpen, CheckCircle, ArrowRight,
  ClipboardList, Handshake, Medal, Sparkles, Upload, Send,
} from "lucide-react";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

const journey = [
  { step: 1, icon: ClipboardList, title: "Apply", desc: "Fill out the volunteer application form with your details and interests." },
  { step: 2, icon: Handshake, title: "Orientation", desc: "Attend an online or in-person orientation session about ONO's mission." },
  { step: 3, icon: Users, title: "Get Assigned", desc: "Get assigned to a team and campaign based on your skills and availability." },
  { step: 4, icon: Medal, title: "Make Impact", desc: "Start volunteering, earn certificates, and create lasting social impact." },
];

const benefits = [
  "Certificate of Appreciation", "Letter of Recommendation", "Skill Development Training",
  "Leadership Opportunities", "Networking with Professionals", "Community Recognition",
  "Annual Awards & Felicitation", "Free Event Access",
];

export default function VolunteerContent() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", age: "", city: "", occupation: "",
    skills: "", availability: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-teal-50 to-blue-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Users size={16} className="text-primary" />
              <span className="text-sm font-semibold text-primary">Join Our Team</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark mb-6">
              Volunteer with <span className="gradient-text">ONO</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Join 18,500+ passionate volunteers making a real difference. No special skills required — just a big heart.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="How It Works" title="Your Volunteer Journey" subtitle="From application to impact in four simple steps." />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {journey.map((item, i) => (
              <motion.div key={item.step} variants={fadeInUp} whileHover={{ y: -6 }} className="relative">
                {i < 3 && <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent z-0" />}
                <div className="relative bg-white rounded-3xl p-6 border border-slate-100 shadow-lg text-center h-full">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
                    <item.icon size={24} className="text-white" />
                  </div>
                  <div className="text-xs font-bold text-primary mb-2">STEP {item.step}</div>
                  <h3 className="font-heading font-bold text-lg text-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-text-secondary">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 section-gradient-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionHeading center={false} badge="Why Volunteer?" title="Benefits & Recognition" subtitle="We value every volunteer and ensure they grow personally and professionally." />
              <div className="grid sm:grid-cols-2 gap-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-3 px-4 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <CheckCircle size={16} className="text-primary flex-shrink-0" />
                    <span className="text-sm font-medium text-dark">{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8 text-center">
                <Sparkles size={48} className="text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-2xl text-dark mb-4">Volunteer Stories</h3>
                <p className="text-text-secondary italic mb-4">
                  &ldquo;Volunteering with ONO changed my life. I learned leadership, empathy, and the true power of collective action. It&apos;s more than service — it&apos;s a family.&rdquo;
                </p>
                <div className="font-heading font-bold text-dark">— Riya Mehta</div>
                <div className="text-sm text-text-secondary">Volunteer since 2021</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-background" id="apply">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Apply Now" title="Volunteer Application" subtitle="Fill out the form below and join our volunteer family!" />

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-50 rounded-3xl p-12 text-center border border-green-200">
              <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
              <h3 className="font-heading font-bold text-2xl text-dark mb-4">Application Submitted!</h3>
              <p className="text-text-secondary">Thank you for your interest in volunteering with ONO. We&apos;ll review your application and get back to you within 48 hours.</p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "you@email.com" },
                  { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXX XXXXX" },
                  { name: "age", label: "Age", type: "number", placeholder: "Your age" },
                  { name: "city", label: "City", type: "text", placeholder: "Your city" },
                  { name: "occupation", label: "Occupation", type: "text", placeholder: "Student / Professional / Other" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-dark mb-2">{field.label} *</label>
                    <input
                      type={field.type}
                      required
                      placeholder={field.placeholder}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-dark mb-2">Skills *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Teaching, First Aid, Photography, Social Media"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark mb-2">Availability</label>
                <select
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                >
                  <option value="">Select availability</option>
                  <option value="weekdays">Weekdays</option>
                  <option value="weekends">Weekends</option>
                  <option value="both">Both Weekdays & Weekends</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark mb-2">Message (Optional)</label>
                <textarea
                  rows={4}
                  placeholder="Why do you want to volunteer with ONO?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
                />
              </div>

              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <Upload size={20} className="text-text-secondary" />
                <div>
                  <span className="text-sm font-medium text-dark">Upload Resume (Optional)</span>
                  <p className="text-xs text-text-secondary">PDF, DOC up to 5MB</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-shadow btn-ripple"
              >
                <Send size={20} />
                Submit Application
              </motion.button>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
