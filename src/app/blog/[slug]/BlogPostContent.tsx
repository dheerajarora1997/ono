"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User, Tag, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { fadeInUp } from "@/lib/animations";

export default function BlogPostContent({ slug }: { slug: string }) {
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="font-heading font-extrabold text-4xl text-dark mb-4">Post Not Found</h1>
          <Link href="/blog" className="text-primary hover:underline">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all mb-8">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-semibold rounded-lg mb-4">{post.category}</span>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-dark mb-6 leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">{post.author.charAt(0)}</div>
                <span className="font-medium">{post.author}</span>
              </div>
              <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(post.date).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {post.readingTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured image placeholder */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-12">
        <div className="h-64 sm:h-80 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 rounded-3xl flex items-center justify-center">
          <span className="text-6xl font-heading font-extrabold text-primary/20">ONO</span>
        </div>
      </div>

      {/* Content */}
      <section className="pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.article variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="prose prose-lg max-w-none mb-12">
            {post.content.split("\n\n").map((paragraph, i) => {
              if (paragraph.startsWith("## ")) {
                return <h2 key={i} className="font-heading font-bold text-2xl text-dark mt-8 mb-4">{paragraph.replace("## ", "")}</h2>;
              }
              if (paragraph.startsWith("**") && paragraph.includes("**\n")) {
                return <p key={i} className="text-text-secondary leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, "<strong class='text-dark'>$1</strong>") }} />;
              }
              if (paragraph.startsWith("- ")) {
                const items = paragraph.split("\n").filter((l) => l.startsWith("- "));
                return (
                  <ul key={i} className="list-disc list-inside space-y-1 text-text-secondary mb-4">
                    {items.map((item, j) => <li key={j}>{item.replace("- ", "")}</li>)}
                  </ul>
                );
              }
              return <p key={i} className="text-text-secondary leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, "<strong class='text-dark'>$1</strong>") }} />;
            })}
          </motion.article>

          {/* Tags */}
          <div className="flex items-center gap-2 flex-wrap mb-12">
            <Tag size={16} className="text-text-secondary" />
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1.5 bg-primary/5 text-primary text-xs font-semibold rounded-lg">{tag}</span>
            ))}
          </div>

          {/* Author card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg mb-12">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-heading font-bold text-xl">{post.author.charAt(0)}</div>
              <div>
                <div className="font-heading font-bold text-dark">{post.author}</div>
                <div className="text-sm text-text-secondary">OverAndOut Organisation</div>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          <h3 className="font-heading font-bold text-2xl text-dark mb-6">Related Articles</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((rp) => (
              <Link key={rp.slug} href={`/blog/${rp.slug}`} className="group">
                <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-xl transition-all">
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-2xl font-heading font-extrabold text-primary/20">ONO</span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-heading font-bold text-sm text-dark group-hover:text-primary transition-colors line-clamp-2">{rp.title}</h4>
                    <span className="text-xs text-text-secondary mt-2 flex items-center gap-1">{rp.readingTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
