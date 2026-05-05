"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PORTFOLIO_ITEMS } from "@/lib/constants";

type Item = typeof PORTFOLIO_ITEMS[0];

export default function PortfolioCaseStudyPage({ item }: { item: Item }) {
  const related = PORTFOLIO_ITEMS.filter((p) => p.id !== item.id).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-0 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, var(--bg) 100%)" }} />

        <div className="container-custom relative z-10">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 mb-8 text-sm" style={{ color: "var(--text-muted)" }}>
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/portfolio" className="hover:text-primary-600 transition-colors">Portfolio</Link>
            <span>/</span>
            <span style={{ color: "var(--text-secondary)" }}>{item.title}</span>
          </motion.div>

          <div className="max-w-4xl">
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">
              {item.category}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black font-display leading-tight mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              {item.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg leading-relaxed max-w-2xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {item.fullDescription}
            </motion.p>

            {/* Meta row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-6 mt-8"
            >
              {[
                { label: "Duration", value: item.duration },
                { label: "Year", value: item.year },
                { label: "Category", value: item.category },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-0.5" style={{ color: "var(--text-muted)" }}>{label}</p>
                  <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{value}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className={`mt-14 h-56 md:h-72 bg-gradient-to-br ${item.color} relative overflow-hidden flex items-center justify-center`}
        >
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div
            className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-black font-display text-white shadow-2xl"
            style={{ background: item.accentColor, boxShadow: `0 20px 60px ${item.accentColor}60` }}
          >
            {item.title.charAt(0)}
          </div>
          <div className="absolute bottom-6 right-8 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.25)" }}>
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Main content */}
      <section className="py-20" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Left — main */}
            <div className="lg:col-span-2 space-y-12">

              {/* Challenge */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ background: item.accentColor }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-black font-display" style={{ color: "var(--text-primary)" }}>The Challenge</h2>
                </div>
                <p className="text-base leading-relaxed pl-11" style={{ color: "var(--text-secondary)" }}>{item.challenge}</p>
              </motion.div>

              {/* Solution */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ background: item.accentColor }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-black font-display" style={{ color: "var(--text-primary)" }}>Our Solution</h2>
                </div>
                <p className="text-base leading-relaxed pl-11" style={{ color: "var(--text-secondary)" }}>{item.solution}</p>
              </motion.div>

              {/* Results */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ background: item.accentColor }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-black font-display" style={{ color: "var(--text-primary)" }}>Results</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 pl-11">
                  {item.results.map((result, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3 p-4 rounded-xl border"
                      style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
                    >
                      <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: item.accentColor + "20" }}>
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke={item.accentColor} strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium leading-snug" style={{ color: "var(--text-primary)" }}>{result}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right — sidebar */}
            <div className="space-y-5">
              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <h3 className="text-sm font-bold mb-4 uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg text-xs font-semibold border"
                      style={{ background: "var(--bg-alt)", borderColor: "var(--border)", color: "var(--text-primary)" }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Project info */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-6 rounded-2xl border"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <h3 className="text-sm font-bold mb-4 uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Project Info</h3>
                <div className="space-y-3">
                  {[
                    { label: "Category", value: item.category },
                    { label: "Timeline", value: item.duration },
                    { label: "Year", value: item.year },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b last:border-b-0" style={{ borderColor: "var(--border)" }}>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</span>
                      <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-6 rounded-2xl border"
                style={{ background: `linear-gradient(135deg, ${item.accentColor}10, ${item.accentColor}05)`, borderColor: `${item.accentColor}30` }}
              >
                <h3 className="text-base font-black font-display mb-2" style={{ color: "var(--text-primary)" }}>Want similar results?</h3>
                <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Let's discuss your project and build something exceptional together.</p>
                <Link href="/contact" className="block w-full py-3 rounded-xl text-white text-sm font-bold text-center transition-all hover:opacity-90"
                  style={{ background: item.accentColor }}>
                  Start a Project
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom">
          <h2 className="text-2xl font-black font-display mb-8" style={{ color: "var(--text-primary)" }}>
            More <span className="gradient-text">Case Studies</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {related.map((rel, i) => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group rounded-2xl overflow-hidden border transition-all duration-300"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <div className={`h-36 bg-gradient-to-br ${rel.color} relative flex items-center justify-center`}>
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-black font-display text-white"
                    style={{ background: rel.accentColor, boxShadow: `0 8px 24px ${rel.accentColor}50` }}>
                    {rel.title.charAt(0)}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold mb-1" style={{ color: rel.accentColor }}>{rel.category}</p>
                  <h3 className="text-sm font-bold font-display mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" style={{ color: "var(--text-primary)" }}>{rel.title}</h3>
                  <Link href={`/portfolio/${rel.id}`} className="text-xs font-bold flex items-center gap-1 text-primary-600 dark:text-primary-400">
                    View Case Study
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/portfolio" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border text-sm font-semibold transition-all"
              style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}>
              ← Back to All Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
