"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SERVICES, PROCESS_STEPS } from "@/lib/constants";

type Service = typeof SERVICES[0];

const svgPaths: Record<string, string> = {
  FiLayout: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
  FiCode: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
  FiGlobe: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
  FiSmartphone: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
  FiLayers: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  FiPackage: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  FiCpu: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
  FiZap: "M13 10V3L4 14h7v7l9-11h-7z",
  FiBriefcase: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
};

export default function ServiceDetailPage({ service, related }: { service: Service; related: Service[] }) {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none"
          style={{ background: service.bgColor.replace("0.1", "0.3") }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 70%, var(--bg) 100%)" }} />

        <div className="container-custom relative z-10">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 mb-8 text-sm" style={{ color: "var(--text-muted)" }}>
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary-600 transition-colors">Services</Link>
            <span>/</span>
            <span style={{ color: "var(--text-secondary)" }}>{service.title}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border"
                style={{ background: service.bgColor, borderColor: service.borderColor.replace("0.6", "0.25") }}
              >
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke={service.borderColor} strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={svgPaths[service.icon]} />
                </svg>
              </motion.div>

              <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="badge mb-4 inline-block">
                {service.timeline} delivery
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-black font-display leading-tight mb-5"
                style={{ color: "var(--text-primary)" }}
              >
                {service.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg leading-relaxed mb-8"
                style={{ color: "var(--text-secondary)" }}
              >
                {service.longDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-3"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-bold text-white rounded-xl shadow-glow hover:shadow-[0_0_40px_rgba(124,58,237,0.4)] transition-all"
                  style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}
                >
                  Get a Quote
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border text-sm font-semibold transition-all"
                  style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}
                >
                  See Our Work
                </Link>
              </motion.div>
            </div>

            {/* Right — stats card */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="p-8 rounded-2xl border relative overflow-hidden"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
            >
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] pointer-events-none" style={{ background: service.bgColor.replace("0.1", "0.5") }} />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>Starting from</p>
                    <p className="text-3xl font-black font-display" style={{ color: service.borderColor }}>{service.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>Timeline</p>
                    <p className="text-lg font-bold font-display" style={{ color: "var(--text-primary)" }}>{service.timeline}</p>
                  </div>
                </div>

                <div className="space-y-2.5 mb-6">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full shrink-0 flex items-center justify-center" style={{ background: service.borderColor.replace("0.6", "0.15") }}>
                        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke={service.borderColor} strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{f}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                  {service.technologies.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-lg text-xs font-semibold border"
                      style={{ background: "var(--bg-alt)", borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge mb-4 inline-block">What You Get</span>
            <h2 className="text-3xl md:text-4xl font-black font-display" style={{ color: "var(--text-primary)" }}>
              Complete <span className="gradient-text">Deliverables</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {service.deliverables.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-3.5 p-4 rounded-xl border"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: service.borderColor.replace("0.6", "0.12") }}>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke={service.borderColor} strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-sm font-medium leading-snug" style={{ color: "var(--text-primary)" }}>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge mb-4 inline-block">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-black font-display" style={{ color: "var(--text-primary)" }}>
              Our <span className="gradient-text">Process</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-2xl border relative overflow-hidden"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <span className="text-5xl font-black font-display leading-none text-primary-300 dark:text-primary-900 mb-3 block">{step.step}</span>
                <h3 className="text-sm font-bold font-display mb-1.5" style={{ color: "var(--text-primary)" }}>{step.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom">
          <h2 className="text-2xl font-black font-display mb-8" style={{ color: "var(--text-primary)" }}>
            Related <span className="gradient-text">Services</span>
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
                className="group p-6 rounded-2xl border transition-all duration-300"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border"
                  style={{ background: rel.bgColor, borderColor: rel.borderColor.replace("0.6", "0.2") }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={rel.borderColor} strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={svgPaths[rel.icon]} />
                  </svg>
                </div>
                <h3 className="text-[15px] font-bold font-display mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" style={{ color: "var(--text-primary)" }}>{rel.title}</h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>{rel.shortDesc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: rel.borderColor }}>{rel.price}</span>
                  <Link href={`/services/${rel.id}`} className="text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:text-primary-700 transition-colors">
                    Learn more
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border text-sm font-semibold transition-all"
              style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}>
              ← All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg opacity-60" />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: "var(--glow-primary)" }}
        />
        <div className="container-custom relative z-10 text-center max-w-2xl mx-auto">
          <span className="badge mb-5 inline-block">Ready to start?</span>
          <h2 className="text-4xl md:text-5xl font-black font-display mb-5" style={{ color: "var(--text-primary)" }}>
            Let's build your <span className="gradient-text">{service.title}</span>
          </h2>
          <p className="text-lg mb-10" style={{ color: "var(--text-secondary)" }}>
            Book a free 30-minute discovery call. We'll scope your project and deliver a fixed-price proposal within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-2xl overflow-hidden shadow-glow hover:shadow-[0_0_50px_rgba(124,58,237,0.4)] transition-all w-full sm:w-auto justify-center"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary-700 via-primary-600 to-accent-cyan" />
              <span className="absolute inset-0 bg-primary-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">Start Your Project</span>
              <svg className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border text-base font-semibold transition-all w-full sm:w-auto justify-center"
              style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg-card)" }}
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
