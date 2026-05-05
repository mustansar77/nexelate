import type { Metadata } from "next";
import BlogPage from "@/components/pages/BlogPage";

export const metadata: Metadata = {
  title: "Blog — Insights on Digital Product Development",
  description: "Read Nexelate's insights on software development, UI/UX design, startup MVPs, and digital strategy.",
};

export default function Page() {
  return <BlogPage />;
}
