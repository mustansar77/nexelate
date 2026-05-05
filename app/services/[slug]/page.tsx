import { SERVICES } from "@/lib/constants";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetailPage from "@/components/pages/ServiceDetailPage";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) return {};
  return {
    title: `${service.title} — Nexelate`,
    description: service.description,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) notFound();
  const related = SERVICES.filter((s) => s.id !== slug).slice(0, 3);
  return <ServiceDetailPage service={service} related={related} />;
}
