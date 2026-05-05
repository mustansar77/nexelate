"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PORTFOLIO_ITEMS } from "@/lib/constants";

const categories = ["All", ...new Set(PORTFOLIO_ITEMS.map((p) => p.category))];

export default function PortfolioPageFull() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="container-custom relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">Our Work</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black font-display mb-5" style={{ color: "var(--text-primary)" }}>
            Projects We're <span className="gradient-text">Proud Of</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            A sample of the digital products, platforms, and experiences we've crafted for clients worldwide.
          </motion.p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="pb-24" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          {/* Filter tabs */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${activeCategory === cat
                    ? "bg-primary-600 text-white shadow-glow-sm"
                    : "border text-sm"
                  }`}
                style={activeCategory !== cat ? { borderColor: "var(--border)", color: "var(--text-secondary)", background: "var(--bg-card)" } : {}}>
                {cat}
              </button>
            ))}
          </motion.div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, index) => (
                <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }} transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group rounded-2xl overflow-hidden border transition-all duration-300"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                  {/* Visual */}
                  <div className={`h-48 bg-gradient-to-br ${item.color} relative flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black font-display text-black"
                      style={{ background: item.accentColor + "25", border: `1px solid ${item.accentColor}40  ` }}>   
                      {item.title.charAt(0)}
                    </div>
                    <Link href={`/portfolio/${item.id}`}
                      className="absolute inset-0 bg-black/50 dark:bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white text-xs font-bold px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
                        View Case Study →
                      </span>
                    </Link>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold mb-1" style={{ color: item.accentColor }}>{item.category}</p>
                    <h3 className="text-base font-bold font-display mb-2" style={{ color: "var(--text-primary)" }}>{item.title}</h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>{item.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-xs rounded-md border font-medium"
                          style={{ background: "var(--bg-alt)", borderColor: "var(--border)", color: "var(--text-muted)" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom text-center">
          <h2 className="text-4xl font-black font-display mb-4" style={{ color: "var(--text-primary)" }}>Your project could be next</h2>
          <p className="mb-8 max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>Tell us about your idea and we'll tell you how we can bring it to life.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white rounded-2xl bg-primary-600 hover:bg-primary-700 transition-colors shadow-glow">
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
