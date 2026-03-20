import { notFound } from "next/navigation";
import { getKPI } from "@/lib/data";
import KPIForm from "@/app/components/KPIForm";
import PageShell from "@/app/components/PageShell";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditKPIPage({ params }: PageProps) {
  const { id } = await params;
  const kpi = getKPI(id);
  if (!kpi) notFound();

  const { id: _, createdAt: __, updatedAt: ___, ...initial } = kpi;

  return (
    <PageShell back={{ href: "/kpis", label: "KPI Registry" }}>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Edit KPI</h1>
      <KPIForm initial={initial} id={id} />
    </PageShell>
  );
}
