"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TECHNOLOGIES } from "@/lib/constants";

export default function TechStackSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20" style={{ background: "var(--bg)" }}>
      <div className="container-custom">
        <div ref={ref} className="text-center mb-12">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="badge mb-4 inline-block">
            Tech Stack
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-black font-display mb-3" style={{ color: "var(--text-primary)" }}>
            Built With <span className="gradient-text">Modern Tech</span>
          </motion.h2>
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, var(--bg), transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, var(--bg), transparent)" }} />

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex gap-3 w-max"
          >
            {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
              <div
                key={`${tech.name}-${i}`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border whitespace-nowrap"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{tech.name}</span>
                <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>{tech.category}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
