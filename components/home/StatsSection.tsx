"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { STATS } from "@/lib/constants";

export default function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="py-16 relative" style={{ background: "var(--bg-alt)" }}>
      <div className="absolute inset-0 dot-bg" />
      <div className="container-custom relative z-10" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className="text-center group"
            >
              <div className="text-4xl md:text-5xl font-black font-display gradient-text mb-1.5">
                {inView ? (
                  <CountUp end={stat.value} duration={2.2} delay={index * 0.12} suffix={stat.suffix} useEasing />
                ) : "0"}
              </div>
              <div className="w-6 h-0.5 bg-gradient-to-r from-primary-600 to-accent-cyan mx-auto mb-2.5 group-hover:w-12 transition-all duration-300" />
              <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
