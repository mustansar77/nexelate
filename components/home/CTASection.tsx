"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useInView } from "react-intersection-observer";

export default function CTASection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "var(--bg-alt)" }}>
      <div className="absolute inset-0 grid-bg opacity-60" />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "var(--glow-primary)" }}
      />

      <div className="container-custom relative z-10">
        <div ref={ref} className="max-w-2xl mx-auto text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="badge mb-6 inline-block">
            Ready to start?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black font-display leading-tight mb-5"
            style={{ color: "var(--text-primary)" }}
          >
            Have an idea?{" "}
            <span className="gradient-text">Let's build it.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18 }}
            className="text-lg leading-relaxed mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            Book a free 30-minute discovery call. We'll discuss your idea, scope the project, and give you an honest fixed-price proposal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.26 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-2xl overflow-hidden transition-all duration-200 shadow-glow hover:shadow-[0_0_60px_rgba(124,58,237,0.45)] w-full sm:w-auto justify-center"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary-700 via-primary-600 to-accent-cyan" />
              <span className="absolute inset-0 bg-primary-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">Book Free Discovery Call</span>
              <svg className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-2xl border transition-all duration-200 w-full sm:w-auto justify-center"
              style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}
            >
              View Pricing
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            {["Free 30-min call", "Fixed-price quotes", "No spam, ever", "Reply within 4 hours"].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
