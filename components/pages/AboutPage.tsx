"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { STATS } from "@/lib/constants";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const values = [
  { title: "Quality Without Compromise", description: "Every pixel, every line of code is crafted with obsessive attention to detail.", icon: "✦", color: "#7C3AED" },
  { title: "Radical Transparency", description: "Clear timelines, honest pricing, weekly updates. No surprises, ever.", icon: "◈", color: "#06B6D4" },
  { title: "Speed With Substance", description: "We move fast without cutting corners — agile sprints, not rushed code.", icon: "⚡", color: "#F97316" },
  { title: "Client Partnership", description: "We're not just a vendor. We're a partner invested in your success.", icon: "♾", color: "#EC4899" },
];

const team = [
  { name: "Alex Morgan", role: "Founder & CEO", bio: "10+ years building SaaS and enterprise software. Previously led engineering at two funded startups.", initials: "AM", color: "from-violet-500 to-purple-600" },
  { name: "Sara Chen", role: "Lead UI/UX Designer", bio: "Ex-Google designer with 7 years crafting interfaces for products used by millions.", initials: "SC", color: "from-cyan-500 to-blue-600" },
  { name: "James Okonkwo", role: "Senior Full-Stack Developer", bio: "Expert in React, Node.js, and cloud architecture. Built platforms at Fortune 500 scale.", initials: "JO", color: "from-emerald-500 to-teal-600" },
  { name: "Priya Nair", role: "Mobile & Backend Engineer", bio: "React Native and Python specialist. Published 15+ apps on App Store and Google Play.", initials: "PN", color: "from-orange-500 to-pink-600" },
];

export default function AboutPage() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">About Nexelate</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-black font-display leading-tight mb-5" style={{ color: "var(--text-primary)" }}>
              We Turn <span className="gradient-text">Ideas</span><br />Into Reality
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Nexelate was founded with one mission: to give every ambitious founder and business access to world-class digital product development — at transparent prices, with real accountability.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14" style={{ background: "var(--bg-alt)" }}>
        <div className="absolute inset-0 dot-bg opacity-60" />
        <div ref={ref} className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: index * 0.1 }} className="text-center">
                <div className="text-4xl md:text-5xl font-black font-display gradient-text mb-1.5">
                  {inView ? <CountUp end={stat.value} duration={2} suffix={stat.suffix} /> : "0"}
                </div>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="badge mb-5 inline-block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-black font-display mb-6" style={{ color: "var(--text-primary)" }}>
                From Freelancer to <span className="gradient-text">Full Agency</span>
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                <p>Nexelate started as a one-person freelance operation in 2021. Our founder, having spent years as a senior engineer at funded startups, noticed a gap: most agencies were either too expensive for SMEs or too unreliable for serious products.</p>
                <p>We built Nexelate to fill that gap — a small but elite team that treats every project like it's their own startup. Today, we've delivered 150+ projects across 12+ countries.</p>
                <p>Every project gets a dedicated team, a fixed-price quote, and a commitment to on-time delivery. That's not a promise — it's our standard.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
              {[["40+", "Projects / Year"], ["12+", "Countries Served"], ["8+", "Team Members"], ["5+", "Years Active"]].map(([val, label]) => (
                <div key={label} className="p-6 rounded-2xl border text-center transition-all"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                  <p className="text-3xl font-black font-display gradient-text mb-1">{val}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge mb-4 inline-block">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-black font-display" style={{ color: "var(--text-primary)" }}>
              What <span className="gradient-text">Drives Us</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, index) => (
              <motion.div key={value.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}
                className="p-6 rounded-2xl border text-center" style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                <div className="text-3xl mb-4" style={{ color: value.color }}>{value.icon}</div>
                <h3 className="text-sm font-bold font-display mb-2" style={{ color: "var(--text-primary)" }}>{value.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge mb-4 inline-block">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-black font-display mb-4" style={{ color: "var(--text-primary)" }}>
              The People <span className="gradient-text">Behind Nexelate</span>
            </h2>
            <p className="max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>A small, focused team of senior builders. No juniors on your project.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, index) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.09 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-6 rounded-2xl border text-center transition-all duration-300"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-lg mx-auto mb-4`}>
                  {member.initials}
                </div>
                <h3 className="text-sm font-bold font-display mb-0.5" style={{ color: "var(--text-primary)" }}>{member.name}</h3>
                <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold mb-3">{member.role}</p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-4xl font-black font-display mb-4" style={{ color: "var(--text-primary)" }}>Ready to build something great?</h2>
          <p className="mb-8 max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>We'd love to hear about your project. Let's get the conversation started.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white rounded-2xl bg-primary-600 hover:bg-primary-700 transition-colors shadow-glow">
            Start a Conversation
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
