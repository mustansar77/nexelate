import type { Metadata } from "next";
import PortfolioPageFull from "@/components/pages/PortfolioPageFull";

export const metadata: Metadata = {
  title: "Portfolio — Our Work",
  description: "Explore Nexelate's project portfolio — SaaS platforms, mobile apps, WordPress sites, bots, MVPs and more.",
};

export default function Page() {
  return <PortfolioPageFull />;
}
