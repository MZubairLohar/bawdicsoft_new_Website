import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/site/service/ServicePage";
import { getService, servicePath, services, type DisciplineId } from "@/content/services";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ discipline: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ discipline, slug }) => ({ discipline, slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { discipline, slug } = await params;
  const service = getService(discipline as DisciplineId, slug);
  if (!service) return {};
  return pageMeta({ title: service.metaTitle, description: service.metaDescription, path: servicePath(service) });
}

export default async function Page({ params }: Props) {
  const { discipline, slug } = await params;
  const service = getService(discipline as DisciplineId, slug);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
