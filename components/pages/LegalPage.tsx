"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { COMPANY } from "@/lib/constants";

/* ─── Types ─────────────────────────────────────────────── */
type Section = { title: string; body: string | string[] };
type Doc = { badge: string; title: string; subtitle: string; updated: string; sections: Section[] };

/* ─── Content ────────────────────────────────────────────── */
const DOCS: Record<string, Doc> = {
  privacy: {
    badge: "Legal",
    title: "Privacy Policy",
    subtitle: "How we collect, use, and protect your personal information.",
    updated: "May 1, 2026",
    sections: [
      {
        title: "1. Introduction",
        body: `Nexelate ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website nexelate.com or engage with our services. Please read this policy carefully. If you disagree with its terms, please discontinue use of our site.`,
      },
      {
        title: "2. Information We Collect",
        body: [
          "Contact information you provide voluntarily (name, email address, phone number, company name) when submitting our contact or quote forms.",
          "Usage data automatically collected when you visit our site, including IP address, browser type, pages visited, time spent, and referring URLs.",
          "Communication data from emails, messages, or calls you initiate with us.",
          "Project data shared during discovery calls or project scoping sessions.",
          "Cookies and similar tracking technologies as described in our Cookie Policy.",
        ],
      },
      {
        title: "3. How We Use Your Information",
        body: [
          "To respond to your inquiries and provide quotes or proposals for our services.",
          "To deliver, maintain, and improve the services you have engaged us for.",
          "To send transactional communications related to your project (invoices, updates, deliverables).",
          "To send our newsletter or marketing communications if you have opted in — you may opt out at any time.",
          "To analyse website traffic and improve the user experience.",
          "To comply with legal obligations and protect our legal rights.",
        ],
      },
      {
        title: "4. Sharing Your Information",
        body: `We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers who assist in operating our website or conducting our business (such as email platforms, payment processors, or analytics tools), provided they agree to keep your information confidential. We may also disclose information when required by law or to protect our rights.`,
      },
      {
        title: "5. Data Retention",
        body: `We retain your personal information only as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Project-related data is typically retained for 3 years after project completion. Marketing opt-in records are retained until you opt out. You may request deletion of your data at any time by contacting us.`,
      },
      {
        title: "6. Your Rights",
        body: [
          "Access — You have the right to request a copy of the personal data we hold about you.",
          "Correction — You may request that we correct any inaccurate or incomplete data.",
          "Deletion — You may request that we delete your personal data, subject to certain legal exceptions.",
          "Objection — You may object to processing of your personal data for direct marketing purposes.",
          "Portability — You may request transfer of your data in a commonly used, machine-readable format.",
          "To exercise any of these rights, contact us at " + COMPANY.email + ".",
        ],
      },
      {
        title: "7. Data Security",
        body: `We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These include encrypted communications (HTTPS), access controls, and regular security reviews. However, no transmission over the internet is completely secure, and we cannot guarantee absolute security.`,
      },
      {
        title: "8. Third-Party Links",
        body: `Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any third-party sites you visit.`,
      },
      {
        title: "9. Children's Privacy",
        body: `Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately.`,
      },
      {
        title: "10. Changes to This Policy",
        body: `We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated date. Your continued use of our services after any changes constitutes acceptance of the revised policy.`,
      },
      {
        title: "11. Contact Us",
        body: `If you have questions or concerns about this Privacy Policy, please contact us at ${COMPANY.email} or write to us at ${COMPANY.address}.`,
      },
    ],
  },

  terms: {
    badge: "Legal",
    title: "Terms of Service",
    subtitle: "The terms and conditions that govern your use of Nexelate's services.",
    updated: "May 1, 2026",
    sections: [
      {
        title: "1. Acceptance of Terms",
        body: `By accessing our website at nexelate.com or engaging Nexelate for any services, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, you may not use our services. These terms apply to all visitors, clients, and others who access or use our services.`,
      },
      {
        title: "2. Services",
        body: `Nexelate provides digital product development services including but not limited to UI/UX design, web development, mobile app development, WordPress development, browser extension development, bot development, MVP development, and B2B software development. The exact scope, deliverables, timeline, and pricing for any project are defined in a separate written Statement of Work (SOW) or project proposal agreed upon by both parties.`,
      },
      {
        title: "3. Project Agreements & Proposals",
        body: [
          "All projects begin with a written proposal or Statement of Work (SOW) outlining scope, deliverables, timeline, and fixed price.",
          "A project is considered confirmed only upon receipt of the deposit payment specified in the proposal.",
          "Any changes to scope after project commencement require a written change request and may affect price and timeline.",
          "We reserve the right to decline any project request at our discretion.",
        ],
      },
      {
        title: "4. Payment Terms",
        body: [
          "Standard payment schedule: 50% deposit to begin, 25% at design/milestone approval, 25% at final delivery.",
          "Payment methods accepted: bank transfer, PayPal, Wise, Stripe (credit/debit), and cryptocurrency (USDT/USDC on request).",
          "All invoices are due within 7 days of issuance unless otherwise agreed in writing.",
          "Late payments accrue interest at 1.5% per month on the outstanding balance.",
          "We reserve the right to pause work on projects with overdue invoices.",
          "All prices are quoted in USD unless otherwise specified.",
        ],
      },
      {
        title: "5. Intellectual Property",
        body: `Upon receipt of full payment, all custom work product created specifically for a client project (code, designs, content) is assigned to the client. Nexelate retains ownership of any pre-existing tools, libraries, frameworks, or methodologies used in the project. We also retain the right to display completed work in our portfolio unless the client requests otherwise in writing. Third-party software, libraries, or assets incorporated into deliverables remain subject to their own licences.`,
      },
      {
        title: "6. Client Responsibilities",
        body: [
          "Provide accurate, complete, and timely project briefs and feedback.",
          "Supply all required assets, credentials, and content within agreed timelines.",
          "Ensure you have the legal right to use any materials, trademarks, or content you provide to us.",
          "Appoint a single point of contact with authority to approve decisions and sign off on deliverables.",
          "Delays caused by late client feedback or asset provision may affect project timelines and are not the responsibility of Nexelate.",
        ],
      },
      {
        title: "7. Revisions & Change Requests",
        body: `The number of revision rounds included in a project is specified in the proposal. Revisions beyond the included rounds, or changes that alter the original agreed scope, will be quoted separately. All change requests must be made in writing. Verbal agreements for scope changes are not binding.`,
      },
      {
        title: "8. Post-Launch Support",
        body: `All delivered projects include a 30-day warranty period during which we will fix any bugs in the delivered code at no additional charge. This warranty covers defects in our work only and does not cover issues arising from client modifications, third-party integrations, hosting changes, or new feature requests. After 30 days, ongoing support is available under a separate maintenance retainer.`,
      },
      {
        title: "9. Limitation of Liability",
        body: `To the maximum extent permitted by law, Nexelate's total liability for any claim arising from our services is limited to the amount paid by the client for the specific project giving rise to the claim. We are not liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities, even if we have been advised of the possibility of such damages.`,
      },
      {
        title: "10. Confidentiality",
        body: `Both parties agree to keep confidential any proprietary business information shared during the course of a project. We will not disclose your confidential information to third parties without your consent, except as required by law. An NDA is available on request before project commencement.`,
      },
      {
        title: "11. Termination",
        body: [
          "Either party may terminate a project with 14 days written notice.",
          "Upon termination, the client is responsible for payment of all work completed to date.",
          "Nexelate will deliver all completed work product upon receipt of outstanding payment.",
          "The deposit is non-refundable once project work has commenced.",
        ],
      },
      {
        title: "12. Governing Law",
        body: `These Terms of Service are governed by and construed in accordance with applicable law. Any disputes arising from these terms or our services will first be subject to good-faith negotiation. If unresolved, disputes will be submitted to binding arbitration.`,
      },
      {
        title: "13. Changes to Terms",
        body: `We reserve the right to update these Terms of Service at any time. Changes will be posted on this page with an updated date. Continued use of our services after changes constitutes acceptance of the new terms.`,
      },
      {
        title: "14. Contact",
        body: `For any questions regarding these Terms of Service, contact us at ${COMPANY.email}.`,
      },
    ],
  },

  cookies: {
    badge: "Legal",
    title: "Cookie Policy",
    subtitle: "How we use cookies and similar technologies on our website.",
    updated: "May 1, 2026",
    sections: [
      {
        title: "1. What Are Cookies",
        body: `Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work more efficiently, to remember your preferences, and to provide information to site owners. Similar technologies include local storage, session storage, and web beacons.`,
      },
      {
        title: "2. How We Use Cookies",
        body: `We use cookies to understand how visitors interact with our website, to remember preferences, and to improve the overall user experience. We do not use cookies to build advertising profiles or track you across unrelated websites.`,
      },
      {
        title: "3. Types of Cookies We Use",
        body: [
          "Strictly Necessary Cookies — These are required for the website to function and cannot be disabled. They include session management and security cookies.",
          "Performance & Analytics Cookies — These help us understand how visitors use our site (pages visited, time spent, errors encountered). We use anonymised analytics data only.",
          "Functional Cookies — These remember your preferences such as theme (light/dark mode) to provide a better experience on return visits.",
          "Third-Party Cookies — Some embedded content or tools (such as contact forms or video players) may set their own cookies. We do not control these and recommend reviewing the relevant third-party privacy policies.",
        ],
      },
      {
        title: "4. Specific Cookies We Set",
        body: [
          "theme — Stores your light/dark mode preference. Duration: 1 year. Type: Functional.",
          "_ga, _gid — Google Analytics identifiers for traffic analysis (if enabled). Duration: Up to 2 years. Type: Performance.",
          "session_id — Maintains your session state. Duration: Session. Type: Strictly Necessary.",
        ],
      },
      {
        title: "5. Managing Cookies",
        body: `You can control and manage cookies in several ways. Most browsers allow you to refuse or accept cookies, delete existing cookies, and set preferences for certain websites. Please note that disabling certain cookies may affect the functionality of our website. Instructions for managing cookies in common browsers can be found at the browser's help centre (Chrome, Firefox, Safari, Edge).`,
      },
      {
        title: "6. Your Consent",
        body: `By continuing to use our website after being presented with this Cookie Policy, you consent to our use of cookies as described here. You may withdraw consent at any time by adjusting your browser settings or clearing cookies. Note that withdrawing consent may impact certain features of the site.`,
      },
      {
        title: "7. Do Not Track",
        body: `Some browsers include a "Do Not Track" feature that sends a signal to websites requesting that your browsing not be tracked. Our website does not currently respond to Do Not Track signals, but you may use the cookie management methods described above to limit tracking.`,
      },
      {
        title: "8. Updates to This Policy",
        body: `We may update this Cookie Policy from time to time to reflect changes in technology or legal requirements. The updated date at the top of this page will reflect when changes were last made. We encourage you to review this policy periodically.`,
      },
      {
        title: "9. Contact Us",
        body: `If you have questions about our use of cookies, please contact us at ${COMPANY.email}.`,
      },
    ],
  },
};

/* ─── Related legal links ───────────────────────────────── */
const RELATED = [
  { type: "privacy", label: "Privacy Policy", href: "/privacy" },
  { type: "terms", label: "Terms of Service", href: "/terms" },
  { type: "cookies", label: "Cookie Policy", href: "/cookies" },
];

/* ─── Component ──────────────────────────────────────────── */
export default function LegalPage({ type }: { type: "privacy" | "terms" | "cookies" }) {
  const doc = DOCS[type];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, var(--bg) 100%)" }} />
        <div className="container-custom relative z-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 mb-6 text-sm" style={{ color: "var(--text-muted)" }}>
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: "var(--text-secondary)" }}>{doc.title}</span>
          </motion.div>

          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">
            {doc.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black font-display mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {doc.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="text-lg mb-5"
            style={{ color: "var(--text-secondary)" }}
          >
            {doc.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.26 }}
            className="text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            Last updated: {doc.updated}
          </motion.p>
        </div>
      </section>

      {/* Body */}
      <section className="pb-24" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-[1fr_260px] gap-12 max-w-5xl">

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              {doc.sections.map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="p-7 rounded-2xl border"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
                >
                  <h2 className="text-base font-black font-display mb-4" style={{ color: "var(--text-primary)" }}>
                    {section.title}
                  </h2>

                  {Array.isArray(section.body) ? (
                    <ul className="space-y-3">
                      {section.body.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                          <span className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{section.body}</p>
                  )}
                </motion.div>
              ))}

              {/* Contact CTA */}
              <div className="p-7 rounded-2xl border" style={{ background: "var(--bg-alt)", borderColor: "var(--border)" }}>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Have questions about this policy? We're happy to clarify.{" "}
                  <Link href="/contact" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                    Contact us →
                  </Link>
                </p>
              </div>
            </motion.div>

            {/* Sidebar */}
            <aside className="space-y-5 lg:pt-0 pt-4">

              {/* Table of contents */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="p-5 rounded-2xl border sticky top-24"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>
                  Contents
                </h3>
                <nav className="space-y-1">
                  {doc.sections.map((section, i) => (
                    <a
                      key={i}
                      href={`#section-${i}`}
                      className="block text-xs py-1.5 px-2 rounded-lg transition-colors hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-600/10"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>

                {/* Other legal docs */}
                <div className="mt-5 pt-4 border-t space-y-1.5" style={{ borderColor: "var(--border)" }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }}>Other Policies</p>
                  {RELATED.filter((r) => r.type !== type).map((r) => (
                    <Link
                      key={r.type}
                      href={r.href}
                      className="flex items-center gap-2 text-xs py-1.5 px-2 rounded-lg transition-colors hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-600/10"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      {r.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
