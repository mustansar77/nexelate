"use client";

import Link from "next/link";
import { FaFacebook, FaLinkedin, FaInstagram, FaTiktok, FaDiscord } from "react-icons/fa6";
import { COMPANY, NAV_LINKS, SERVICES } from "@/lib/constants";

const socialIcons: Record<string, React.ElementType> = {
  facebook: FaFacebook,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  discord: FaDiscord,
};

const footerServices = SERVICES.slice(0, 6).map((s) => ({ label: s.title, href: `/services/${s.id}` }));
const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

export default function Footer() {
  return (
    <footer className="relative border-t" style={{ background: "var(--bg-alt)", borderColor: "var(--border)" }}>
      <div className="container-custom relative z-10">
        {/* Top */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 w-fit group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-cyan flex items-center justify-center">
                <span className="text-white font-bold text-sm font-display">N</span>
              </div>
              <span className="text-lg font-bold font-display" style={{ color: "var(--text-primary)" }}>{COMPANY.name}</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-[220px]" style={{ color: "var(--text-secondary)" }}>
              {COMPANY.tagline}. We craft digital products that grow businesses.
            </p>
            <div className="flex items-center gap-2">
              {Object.entries(COMPANY.social).map(([key, href]) => {
                const Icon = socialIcons[key];
                if (!Icon) return null;
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-600/10 hover:-translate-y-0.5"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--text-primary)" }}>Services</h4>
            <ul className="space-y-2.5">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2 group" style={{ color: "var(--text-secondary)" }}>
                    <span className="w-1 h-1 rounded-full shrink-0 bg-primary-400/40 group-hover:bg-primary-500 transition-colors" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--text-primary)" }}>Company</h4>
            <ul className="space-y-2.5">
              {[...NAV_LINKS, { label: "Contact", href: "/contact" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2 group" style={{ color: "var(--text-secondary)" }}>
                    <span className="w-1 h-1 rounded-full shrink-0 bg-primary-400/40 group-hover:bg-primary-500 transition-colors" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--text-primary)" }}>Contact</h4>
            <ul className="space-y-4">
              <li>
                <p className="text-xs uppercase tracking-wide mb-1" style={{ color: "var(--text-muted)" }}>Email</p>
                <a href={`mailto:${COMPANY.email}`} className="text-sm hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium" style={{ color: "var(--text-secondary)" }}>
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <p className="text-xs uppercase tracking-wide mb-1" style={{ color: "var(--text-muted)" }}>Phone</p>
                <a href={`tel:${COMPANY.phone}`} className="text-sm hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium" style={{ color: "var(--text-secondary)" }}>
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <p className="text-xs uppercase tracking-wide mb-1" style={{ color: "var(--text-muted)" }}>Location</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{COMPANY.address}</p>
              </li>
            </ul>
            <Link href="/contact" className="inline-flex items-center gap-2 mt-5 px-4 py-2.5 text-sm font-bold text-white rounded-xl bg-primary-600 hover:bg-primary-700 transition-colors shadow-glow-sm">
              Start a Project
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderColor: "var(--border)" }}>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs hover:text-primary-600 dark:hover:text-primary-400 transition-colors" style={{ color: "var(--text-muted)" }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
