import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Services — UI/UX, Web, App, WordPress, Bots, MVP & B2B Development",
  description:
    "Nexelate offers 9 full-service digital solutions: UI/UX design, software development, web development, mobile apps, WordPress, browser extensions, bots, MVPs, and B2B software.",
};

export default function Page() {
  return <ServicesPage />;
}
