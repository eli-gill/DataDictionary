import Link from "next/link";
import { notFound } from "next/navigation";
import { getKPI } from "@/lib/data";
import KPIForm from "@/app/components/KPIForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditKPIPage({ params }: PageProps) {
  const { id } = await params;
  const kpi = getKPI(id);
  if (!kpi) notFound();

  const { id: _, createdAt: __, updatedAt: ___, ...initial } = kpi;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="mb-6">
          <Link href="/kpis" className="text-sm text-gray-500 hover:text-gray-700">
            ← KPI Registry
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit KPI</h1>
        <KPIForm initial={initial} id={id} />
      </div>
    </div>
  );
}
