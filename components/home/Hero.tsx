"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";

const floatingTags = [
  { text: "React", x: "7%", y: "22%" },
  { text: "Next.js", x: "83%", y: "18%" },
  { text: "Figma", x: "10%", y: "70%" },
  { text: "Node.js", x: "80%", y: "66%" },
  { text: "Flutter", x: "4%", y: "46%" },
  { text: "AWS", x: "87%", y: "44%" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-24 sm:pb-0"
      style={{ background: "var(--bg)" }}>

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, var(--bg) 100%)" }} />

      {/* Ambient glows */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: "var(--glow-primary)" }}
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: "rgba(6,182,212,0.08)" }}
      />

      {/* Floating tags */}
      {floatingTags.map((tag, i) => (
        <motion.div
          key={tag.text}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 + i * 0.15, duration: 0.5 }}
          className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border"
          style={{
            left: tag.x,
            top: tag.y,
            background: "var(--bg-card)",
            borderColor: "var(--border)",
            color: "var(--text-primary)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
          {tag.text}
        </motion.div>
      ))}

      <div className="container-custom relative z-10 text-center">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="badge">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Available for new projects
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.65 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-display tracking-tight leading-[0.92] mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          We Build<br />
          <span className="gradient-text">Digital Products</span><br />
          That <span className="gradient-text-warm">Elevate</span>
        </motion.h1>

        {/* Animated type */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="text-xl md:text-2xl mb-3 font-light"
          style={{ color: "var(--text-secondary)" }}
        >
          Expert{" "}
          <TypeAnimation
            sequence={["UI/UX Design", 2000, "Web Development", 2000, "Mobile Apps", 2000, "WordPress Sites", 2000, "Bot Development", 2000, "MVP Launches", 2000, "B2B Software", 2000]}
            wrapper="span"
            cursor={true}
            repeat={Infinity}
            className="text-primary-600 dark:text-primary-400 font-semibold"
          />
          {" "}for ambitious brands
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="text-base max-w-lg mx-auto mb-10"
          style={{ color: "var(--text-muted)" }}
        >
          One agency for all your digital needs — from first pixel to production.
          Transparent pricing, on-time delivery, no exceptions.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-2xl overflow-hidden shadow-glow hover:shadow-[0_0_50px_rgba(124,58,237,0.4)] transition-shadow w-full sm:w-auto justify-center"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary-700 via-primary-600 to-accent-cyan" />
            <span className="absolute inset-0 bg-gradient-to-r from-primary-800 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            <span className="relative">Start Your Project</span>
            <svg className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold rounded-2xl border transition-all duration-200 w-full sm:w-auto justify-center"
            style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}
          >
            View Our Work
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>

        {/* Trust */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          {["150+ Projects Delivered", "98% Client Satisfaction", "50+ Happy Clients"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                <svg className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {item}
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute  left-1/2 -translate-x-1/2 flex pt-[30px] flex-col items-center gap-3"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5"
            style={{ borderColor: "var(--border-accent)" }}>
            <div className="w-1 h-2 rounded-full bg-primary-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
