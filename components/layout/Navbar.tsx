"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { NAV_LINKS, COMPANY } from "@/lib/constants";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-200
        border-gray-200 bg-white text-gray-600 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50
        dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-primary-600/40 dark:hover:text-primary-400 dark:hover:bg-primary-600/10"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative px-3.5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 hover:bg-primary-50 dark:hover:bg-primary-600/10"
      style={{ color: active ? "var(--primary)" : "var(--nav-text)" }}
    >
      {active && (
        <motion.span
          layoutId="nav-pill"
          className="absolute inset-0 rounded-lg border"
          style={{ background: "rgba(124,58,237,0.07)", borderColor: "rgba(124,58,237,0.18)" }}
        />
      )}
      <span className="relative">{children}</span>
    </Link>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsMobileOpen(false), [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b"
        style={{
          background: "var(--nav-bg)",
          borderColor: "var(--nav-border)",
          boxShadow: isScrolled ? "var(--nav-shadow)" : "none",
        }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-[70px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-cyan flex items-center justify-center shadow-glow-sm">
                <span className="text-white font-bold text-sm font-display leading-none">N</span>
              </div>
              <span className="text-lg font-bold font-display transition-colors" style={{ color: "var(--nav-text)" }}>
                {COMPANY.name}
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.href} href={link.href} active={pathname === link.href}>
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Right side */}
            <div className="hidden md:flex items-center gap-2.5">
              <ThemeToggle />
              <Link
                href="/contact"
                className="text-sm font-semibold transition-colors px-3 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-600/10"
                style={{ color: "var(--nav-text)" }}
              >
                Contact
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-xl bg-primary-600 hover:bg-primary-700 transition-all duration-200 shadow-glow-sm hover:shadow-glow"
              >
                Get a Quote
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Mobile */}
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Toggle menu"
              >
                <motion.span animate={isMobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="w-5 h-0.5 bg-gray-700 dark:bg-white rounded-full block origin-center" />
                <motion.span animate={isMobileOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }} className="w-5 h-0.5 bg-gray-700 dark:bg-white rounded-full block" />
                <motion.span animate={isMobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="w-5 h-0.5 bg-gray-700 dark:bg-white rounded-full block origin-center" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="fixed top-16 left-0 right-0 z-40 backdrop-blur-xl border-b shadow-lg md:hidden"
            style={{ background: "var(--nav-bg)", borderColor: "var(--nav-border)" }}
          >
            <div className="container-custom py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    color: pathname === link.href ? "var(--primary)" : "var(--nav-text)",
                    background: pathname === link.href ? "rgba(124,58,237,0.07)" : "transparent",
                    border: pathname === link.href ? "1px solid rgba(124,58,237,0.18)" : "1px solid transparent",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 mt-1 border-t border-gray-100 dark:border-white/5">
                <Link href="/contact" className="block px-4 py-3 text-center rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-colors">
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
