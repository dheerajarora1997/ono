"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { galleryItems, galleryCategories } from "@/data/gallery";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

const colors = [
  "from-primary/30 to-accent/30", "from-secondary/30 to-pink-500/30", "from-accent/30 to-purple-500/30",
  "from-green-500/30 to-emerald-500/30", "from-red-500/30 to-rose-500/30", "from-yellow-500/30 to-orange-500/30",
  "from-cyan-500/30 to-teal-500/30", "from-violet-500/30 to-indigo-500/30",
];

export default function GalleryContent() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? galleryItems : galleryItems.filter((i) => i.category === filter);

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm font-semibold text-accent">Photo Gallery</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark mb-6">
              Our <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              A glimpse into our work, events, and the communities we serve.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {galleryCategories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  filter === cat
                    ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg"
                    : "bg-white text-text-secondary border border-slate-200 hover:border-primary/30"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Masonry Grid */}
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={fadeInUp}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setLightbox(item.id)}
                >
                  <div className="relative rounded-2xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-xl transition-all">
                    <div className={`bg-gradient-to-br ${colors[i % colors.length]} flex items-center justify-center`} style={{ height: `${200 + (i % 3) * 80}px` }}>
                      <span className="text-4xl font-heading font-extrabold text-white/30">ONO</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                      <motion.div initial={{ opacity: 0, scale: 0.5 }} whileHover={{ opacity: 1, scale: 1 }} className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={20} className="text-white" />
                      </motion.div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-sm text-white font-medium">{item.title}</p>
                      <p className="text-xs text-white/70">{item.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" aria-label="Close lightbox">
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const item = galleryItems.find((i) => i.id === lightbox);
                const idx = galleryItems.findIndex((i) => i.id === lightbox);
                return (
                  <div className={`bg-gradient-to-br ${colors[idx % colors.length]} rounded-3xl flex items-center justify-center`} style={{ height: "500px" }}>
                    <div className="text-center">
                      <span className="text-6xl font-heading font-extrabold text-white/30">ONO</span>
                      <p className="text-white mt-4 font-medium">{item?.title}</p>
                      <p className="text-white/60 text-sm">{item?.category}</p>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
