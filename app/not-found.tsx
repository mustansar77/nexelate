"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: "var(--bg)" }}>
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[140px] pointer-events-none" style={{ background: "var(--glow-primary)" }} />
      <div className="relative z-10 text-center px-4">
        <motion.div initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }}
          className="text-[120px] md:text-[160px] font-black font-display gradient-text leading-none mb-2">
          404
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-2xl md:text-3xl font-bold font-display mb-4" style={{ color: "var(--text-primary)" }}>
          Page Not Found
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="mb-8 max-w-sm mx-auto" style={{ color: "var(--text-secondary)" }}>
          The page you're looking for doesn't exist or has been moved.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex items-center justify-center gap-3">
          <Link href="/" className="px-6 py-3 rounded-xl bg-primary-600 text-white font-bold text-sm hover:bg-primary-700 transition-colors shadow-glow-sm">
            Back to Home
          </Link>
          <Link href="/contact" className="px-6 py-3 rounded-xl border text-sm font-semibold transition-all"
            style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}>
            Contact Us
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
