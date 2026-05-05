import type { Metadata } from "next";
import LegalPage from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions governing your use of Nexelate's services.",
};

export default function Page() {
  return <LegalPage type="terms" />;
}
