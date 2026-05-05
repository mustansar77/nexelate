import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Nexelate — Elevate Your Digital Presence",
    template: "%s | Nexelate",
  },
  description:
    "Nexelate is a full-service digital agency offering UI/UX design, software development, web development, mobile apps, WordPress, bots, MVPs and B2B software solutions.",
  keywords: [
    "software development company",
    "UI UX design agency",
    "web development",
    "mobile app development",
    "WordPress development",
    "MVP development",
    "B2B software",
    "bot development",
    "Nexelate",
  ],
  authors: [{ name: "Nexelate" }],
  creator: "Nexelate",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexelate.com",
    siteName: "Nexelate",
    title: "Nexelate — Elevate Your Digital Presence",
    description:
      "Full-service digital agency: UI/UX, software, web, mobile apps, WordPress, bots, MVPs & B2B software.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexelate — Elevate Your Digital Presence",
    creator: "@nexelate",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)" }}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
