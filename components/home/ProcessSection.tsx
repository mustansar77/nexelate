"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PROCESS_STEPS } from "@/lib/constants";

export default function ProcessSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section-padding relative" style={{ background: "var(--bg-alt)" }}>
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="container-custom relative z-10">
        <div ref={ref} className="text-center mb-14">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="badge mb-4 inline-block">
            How We Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black font-display mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Our <span className="gradient-text">Process</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18 }}
            className="max-w-md mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            A transparent, 6-step process that keeps you in control from kickoff to launch.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.09, duration: 0.45 }}
              className="group relative rounded-2xl p-6 border transition-all duration-300"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 1.5px rgba(124,58,237,0.25)" }} />

              <div className="flex items-start justify-between mb-4">
                <span className="text-5xl font-black font-display leading-none text-primary-300 dark:text-primary-900 group-hover:text-primary-400 dark:group-hover:text-primary-800 transition-colors">
                  {step.step}
                </span>
                <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-600/10 border border-primary-200 dark:border-primary-600/20 flex items-center justify-center">
                  <svg className="w-[18px] h-[18px] text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h3 className="text-base font-bold font-display mb-2" style={{ color: "var(--text-primary)" }}>{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
