"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { COMPANY, SERVICES } from "@/lib/constants";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", service: "", budget: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData((p) => ({ ...p, [k]: e.target.value }));

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">Let's Talk</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-black font-display leading-tight mb-5" style={{ color: "var(--text-primary)" }}>
              Start Your <span className="gradient-text">Project</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Tell us about your project. We'll get back to you within 4 hours with an honest assessment and a fixed-price proposal.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* Left */}
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 space-y-5">
              {[
                { label: "Email", value: COMPANY.email, desc: "Respond within 4 hours", href: `mailto:${COMPANY.email}` },
                { label: "Phone / WhatsApp", value: COMPANY.phone, desc: "Mon–Fri, 9am–6pm", href: `tel:${COMPANY.phone}` },
                { label: "LinkedIn", value: "linkedin.com/company/nexelate", desc: "Follow for updates", href: COMPANY.social.linkedin },
              ].map((c) => (
                <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 rounded-2xl border transition-all duration-200 group block"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-600/10 border border-primary-200 dark:border-primary-600/20 flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                    <svg className="w-4.5 h-4.5" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: "var(--text-muted)" }}>{c.label}</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{c.value}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{c.desc}</p>
                  </div>
                </a>
              ))}

              <div className="p-6 rounded-2xl border" style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                <h3 className="text-sm font-bold mb-4" style={{ color: "var(--text-primary)" }}>What to expect:</h3>
                <ul className="space-y-2.5">
                  {["Reply within 4 business hours", "Free 30-min discovery call", "Detailed fixed-price proposal", "No obligation, no spam", "NDA available on request"].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                      <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-3">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                  className="p-12 rounded-2xl border text-center" style={{ background: "var(--bg-card)", borderColor: "rgba(34,197,94,0.3)", boxShadow: "var(--shadow-card)" }}>
                  <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-black font-display mb-3" style={{ color: "var(--text-primary)" }}>Message Received!</h2>
                  <p style={{ color: "var(--text-secondary)" }}>Thanks for reaching out. We'll review your details and get back to you within 4 business hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  className="p-7 rounded-2xl border space-y-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                  <h2 className="text-xl font-black font-display mb-2" style={{ color: "var(--text-primary)" }}>Tell us about your project</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[["name", "Your Name *", "text", "John Smith", true], ["email", "Email Address *", "email", "john@company.com", true]].map(([k, label, type, placeholder, req]) => (
                      <div key={k as string}>
                        <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>{label}</label>
                        <input type={type as string} required={!!req} value={(formData as any)[k as string]}
                          onChange={set(k as string)} placeholder={placeholder as string}
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                          style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text-primary)" }} />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Company (optional)</label>
                    <input type="text" value={formData.company} onChange={set("company")} placeholder="Your Company"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                      style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text-primary)" }} />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[["service", "Service Needed *"], ["budget", "Budget Range"]].map(([k, label]) => (
                      <div key={k}>
                        <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>{label}</label>
                        <select required={k === "service"} value={(formData as any)[k]} onChange={set(k)}
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 appearance-none"
                          style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text-primary)" }}>
                          <option value="">{k === "service" ? "Select a service..." : "Select budget..."}</option>
                          {k === "service" ? (
                            <>{SERVICES.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}<option value="Multiple">Multiple Services</option><option value="Unsure">Not Sure Yet</option></>
                          ) : (
                            <>
                              {["Under $1,000", "$1,000 – $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"].map((b) => <option key={b} value={b}>{b}</option>)}
                            </>
                          )}
                        </select>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Project Description *</label>
                    <textarea required rows={5} value={formData.message} onChange={set("message")}
                      placeholder="Describe what you're building, what you need help with, any timeline requirements..."
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
                      style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--text-primary)" }} />
                  </div>

                  <button type="submit"
                    className="w-full py-4 rounded-xl font-bold text-white text-base transition-all duration-200 shadow-glow hover:shadow-[0_0_50px_rgba(124,58,237,0.4)]"
                    style={{ background: "linear-gradient(135deg, #7C3AED, #06B6D4)" }}>
                    Send Message — Let's Build Together
                  </button>
                  <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>By submitting, you agree to our Privacy Policy. We never share your data.</p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
