"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";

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

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="container-custom relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black font-display mb-5"
            style={{ color: "var(--text-primary)" }}
          >
            Everything You Need{" "}
            <span className="gradient-text">to Go Digital</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            From a landing page to a full enterprise system — we've got every layer of your digital stack covered.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="pb-24" style={{ background: "var(--bg)" }}>
        <div className="container-custom space-y-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.04 * (index % 3), duration: 0.45 }}
              className="rounded-2xl border overflow-hidden transition-all duration-300"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
            >
              <div className="p-7 md:p-9 grid md:grid-cols-2 gap-8 items-start">
                {/* Left */}
                <div>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: service.bgColor }}>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke={service.borderColor} strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={svgPaths[service.icon]} />
                    </svg>
                  </div>
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <h2 className="text-2xl font-black font-display" style={{ color: "var(--text-primary)" }}>{service.title}</h2>
                    <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: service.borderColor }}>
                      {service.price}
                    </span>
                  </div>
                  <p className="leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <Link href="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-xl transition-all duration-200"
                      style={{ background: service.borderColor }}>
                      Get a Quote
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                    <Link href={`/services/${service.id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border transition-all duration-200"
                      style={{ borderColor: "var(--border)", color: "var(--text-primary)", background: "var(--bg)" }}>
                      Full Details
                    </Link>
                  </div>
                </div>

                {/* Right — features */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>What's Included</p>
                  <ul className="space-y-2.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: service.bgColor }}>
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke={service.borderColor} strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-4xl font-black font-display mb-4" style={{ color: "var(--text-primary)" }}>Not sure which service you need?</h2>
          <p className="mb-8 max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>Tell us about your project and we'll recommend the right solution.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white rounded-2xl bg-primary-600 hover:bg-primary-700 transition-colors shadow-glow">
            Talk to an Expert
          </Link>
        </div>
      </section>
    </>
  );
}
