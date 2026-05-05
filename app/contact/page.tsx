import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact — Start Your Project",
  description: "Get in touch with Nexelate. Book a free discovery call, request a quote, or just say hello. We respond within 4 hours.",
};

export default function Page() {
  return <ContactPage />;
}
