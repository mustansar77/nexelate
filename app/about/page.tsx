import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About — Who We Are",
  description:
    "Learn about Nexelate — our story, our team, our values, and why 50+ clients trust us to build their digital products.",
};

export default function Page() {
  return <AboutPage />;
}
