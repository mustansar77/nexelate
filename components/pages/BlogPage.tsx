"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/constants";

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="container-custom relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">The Blog</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black font-display mb-5" style={{ color: "var(--text-primary)" }}>
            Insights From <span className="gradient-text">The Build</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Honest, practical guides on building digital products — from the team that's shipped 150+.
          </motion.p>
        </div>
      </section>

      {/* Posts */}
      <section className="pb-24" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          {/* Featured */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="group mb-8 rounded-2xl overflow-hidden border transition-all duration-300"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
            <div className={`h-56 md:h-64 bg-gradient-to-br ${BLOG_POSTS[0].color} relative`}>
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-9">
                <span className="px-3 py-1 rounded-full text-xs font-bold w-fit mb-3 text-white" style={{ background: BLOG_POSTS[0].accentColor }}>
                  {BLOG_POSTS[0].category}
                </span>
                <h2 className="text-xl md:text-3xl font-black font-display text-white max-w-2xl leading-snug">
                  {BLOG_POSTS[0].title}
                </h2>
              </div>
            </div>
            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-5 items-start justify-between">
              <p className="leading-relaxed max-w-xl" style={{ color: "var(--text-secondary)" }}>{BLOG_POSTS[0].excerpt}</p>
              <div className="flex items-center gap-4 shrink-0">
                <div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{BLOG_POSTS[0].date}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{BLOG_POSTS[0].readTime}</p>
                </div>
                <Link href={`/blog/${BLOG_POSTS[0].slug}`}
                  className="px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-colors whitespace-nowrap">
                  Read Article
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BLOG_POSTS.slice(1).map((post, index) => (
              <motion.article key={post.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: index * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                <div className={`h-40 bg-gradient-to-br ${post.color} relative`}>
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: post.accentColor }}>
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[15px] font-bold font-display mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug" style={{ color: "var(--text-primary)" }}>
                    {post.title}
                  </h3>
                  <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: "var(--text-secondary)" }}>{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                    <div>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{post.date}</p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{post.readTime}</p>
                    </div>
                    <Link href={`/blog/${post.slug}`} className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors flex items-center gap-1">
                      Read
                      <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-black font-display mb-3" style={{ color: "var(--text-primary)" }}>Get the good stuff in your inbox</h2>
          <p className="mb-8" style={{ color: "var(--text-secondary)" }}>Monthly-ish newsletter. Practical guides, project case studies, no fluff.</p>
          <div className="flex gap-3">
            <input type="email" placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)", color: "var(--text-primary)" }} />
            <button className="px-6 py-3 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
