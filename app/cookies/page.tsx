import type { Metadata } from "next";
import LegalPage from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Information about how Nexelate uses cookies and similar tracking technologies.",
};

export default function Page() {
  return <LegalPage type="cookies" />;
}
