import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";

export const metadata: Metadata = {
  title: "Pricing — Transparent, Fixed-Price Plans",
  description: "Nexelate offers transparent, fixed-price project quotes. No hidden fees. See our pricing tiers or request a custom quote.",
};

export default function Page() {
  return <PricingPage />;
}
