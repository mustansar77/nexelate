"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { PORTFOLIO_ITEMS } from "@/lib/constants";

export default function PortfolioSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="container-custom">
        <div ref={ref} className="text-center mb-14">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="badge mb-4 inline-block">
            Our Work
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black font-display mb-4" style={{ color: "var(--text-primary)" }}>
            Selected <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.18 }}
            className="max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
            A glimpse into the products and platforms we've crafted for clients worldwide.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group rounded-2xl overflow-hidden border transition-all duration-300"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
            >
              {/* Visual */}
              <div className={`h-44 bg-gradient-to-br ${item.color} relative flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-black font-display text-white shadow-lg"
                  style={{ background: item.accentColor, boxShadow: `0 8px 24px ${item.accentColor}60` }}>
                  {item.title.charAt(0)}
                </div>
                <Link href={`/portfolio/${item.id}`} className="absolute inset-0 bg-black/50 dark:bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-xs font-bold px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
                    View Case Study →
                  </span>
                </Link>
              </div>

              <div className="p-5">
                <p className="text-xs font-bold mb-1" style={{ color: item.accentColor }}>{item.category}</p>
                <h3 className="text-[15px] font-bold font-display mb-2" style={{ color: "var(--text-primary)" }}>{item.title}</h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>{item.description}</p>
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
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mt-12">
          <Link href="/portfolio"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border text-sm font-semibold transition-all duration-200"
            style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}>
            View All Projects
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
