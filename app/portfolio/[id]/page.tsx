import { PORTFOLIO_ITEMS } from "@/lib/constants";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PortfolioCaseStudyPage from "@/components/pages/PortfolioCaseStudyPage";

export async function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((item) => ({ id: String(item.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.id === parseInt(id));
  if (!item) return {};
  return {
    title: `${item.title} — Case Study`,
    description: item.description,
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.id === parseInt(id));
  if (!item) notFound();
  return <PortfolioCaseStudyPage item={item} />;
}
