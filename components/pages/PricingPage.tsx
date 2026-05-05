"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PRICING_PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const faqs = [
  { q: "Do you offer fixed-price quotes?", a: "Yes. Every project comes with a detailed, fixed-price proposal. We don't do hourly billing unless you specifically request it for smaller tasks." },
  { q: "What payment methods do you accept?", a: "We accept bank transfer, PayPal, Wise, Stripe (credit/debit), and cryptocurrency (USDT/USDC on request)." },
  { q: "What's your payment schedule?", a: "Standard is 50% upfront to start, 25% at design approval, 25% at final delivery. We can adjust this for larger projects." },
  { q: "Do you offer monthly maintenance?", a: "Yes. After delivery, we offer monthly maintenance retainers starting at $285/month covering updates, security, and minor changes." },
  { q: "What if I need a full custom project?", a: "The Enterprise tier is fully custom. Book a free discovery call and we'll scope your project and provide a detailed fixed-price proposal." },
  { q: "Is the 30-day support really free?", a: "Absolutely. For 30 days after launch, we fix any bugs in the delivered code at no charge. It's part of every project we deliver." },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="container-custom relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">Pricing</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black font-display mb-5" style={{ color: "var(--text-primary)" }}>
            Transparent Pricing.<br /><span className="gradient-text">Zero Surprises.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Every project starts with a fixed-price proposal. No hourly billing surprises, no scope creep without approval.
          </motion.p>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-24" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan, index) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                className={cn("relative rounded-2xl p-7 flex flex-col border transition-all", plan.popular ? "shadow-glow" : "")}
                style={{
                  background: plan.popular ? "linear-gradient(135deg, rgba(124,58,237,0.06), rgba(6,182,212,0.04))" : "var(--bg-card)",
                  borderColor: plan.popular ? "rgba(124,58,237,0.4)" : "var(--border)",
                  boxShadow: plan.popular ? undefined : "var(--shadow-card)",
                }}>
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-primary-600 to-accent-cyan shadow-glow-sm whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${plan.color} mb-5 shrink-0`} />
                <h3 className="text-xl font-black font-display mb-2" style={{ color: "var(--text-primary)" }}>{plan.name}</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>{plan.description}</p>

                <div className="mb-7">
                  {plan.period === "custom" ? (
                    <div className="text-4xl font-black font-display" style={{ color: "var(--text-primary)" }}>Custom</div>
                  ) : (
                    <div className="flex items-end gap-1">
                      <span className="text-lg" style={{ color: "var(--text-muted)" }}>$</span>
                      <span className="text-4xl font-black font-display" style={{ color: "var(--text-primary)" }}>{plan.price.toLocaleString()}</span>
                      <span className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>/{plan.period}</span>
                    </div>
                  )}
                </div>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                      <svg className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-muted)" }}>
                      <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "var(--border)" }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href="/contact"
                  className={cn("w-full py-3.5 rounded-xl text-sm font-bold text-center transition-all duration-200", plan.popular ? "bg-primary-600 text-white hover:bg-primary-700 shadow-glow-sm" : "border font-semibold")}
                  style={!plan.popular ? { borderColor: "var(--border)", color: "var(--text-primary)" } : {}}>
                  {plan.period === "custom" ? "Get Custom Quote" : "Get Started"}
                </Link>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-sm mt-8" style={{ color: "var(--text-muted)" }}>
            All prices are starting points. Final quotes are project-specific. Free discovery call included.
          </p>
        </div>
      </section>

      {/* Table */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black font-display mb-2" style={{ color: "var(--text-primary)" }}>
              Service-by-Service <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>Rough estimates — final quotes may vary based on scope.</p>
          </div>
          <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden border" style={{ borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
            {[["UI/UX Design", "$285 – $7,600"], ["Website Development", "$475 – $23,750+"], ["Mobile App Development", "$4,750 – $57,000+"], ["WordPress Development", "$760 – $7,600"], ["Browser Extension", "$475 – $4,750"], ["Bot Development", "$285 – $4,750"], ["MVP Development", "$4,750 – $28,500"], ["B2B Software", "$19,000 – $237,500+"], ["Monthly Maintenance", "$285 – $1,425/mo"]].map(([service, price], i) => (
              <div key={service} className="flex items-center justify-between px-6 py-4 border-b last:border-b-0"
                style={{ background: i % 2 === 0 ? "var(--bg-card)" : "var(--bg-alt)", borderColor: "var(--border)" }}>
                <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{service}</span>
                <span className="text-sm font-bold text-primary-600 dark:text-primary-400">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="container-custom max-w-2xl">
          <div className="text-center mb-12">
            <span className="badge mb-4 inline-block">FAQ</span>
            <h2 className="text-3xl font-black font-display" style={{ color: "var(--text-primary)" }}>Pricing <span className="gradient-text">Questions</span></h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={faq.q} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl border" style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                <h3 className="text-base font-bold mb-2" style={{ color: "var(--text-primary)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
