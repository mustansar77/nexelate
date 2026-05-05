import type { Metadata } from "next";
import LegalPage from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Nexelate collects, uses, and protects your personal information.",
};

export default function Page() {
  return <LegalPage type="privacy" />;
}
