import Link from "next/link";
import { getKPIs } from "@/lib/data";
import { Suspense } from "react";
import SearchFilter from "@/app/components/SearchFilter";
import DeleteButton from "@/app/components/DeleteButton";

interface PageProps {
  searchParams: Promise<{ q?: string; owner?: string }>;
}

async function KPIList({ q, owner }: { q?: string; owner?: string }) {
  const kpis = getKPIs();

  const filtered = kpis.filter((k) => {
    const search = (q ?? "").toLowerCase();
    const matchesSearch =
      !search ||
      k.name.toLowerCase().includes(search) ||
      k.definition.toLowerCase().includes(search) ||
      k.dataSource.toLowerCase().includes(search) ||
      k.owner.toLowerCase().includes(search);
    const matchesOwner = !owner || k.owner === owner;
    return matchesSearch && matchesOwner;
  });

  const owners = [...new Set(kpis.map((k) => k.owner).filter(Boolean))].sort();

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">KPI Registry</h1>
        <Link
          href="/kpis/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Add KPI
        </Link>
      </div>

      <div className="mb-4">
        <SearchFilter
          placeholder="Search KPIs..."
          filterLabel="Owner"
          filterOptions={owners}
          filterParam="owner"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          {kpis.length === 0 ? "No KPIs yet. Add one to get started." : "No KPIs match your search."}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((kpi) => (
            <div
              key={kpi.id}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-gray-900 mb-1">{kpi.name}</h2>
                  <p className="text-sm text-gray-600 mb-3">{kpi.definition}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500">
                    {kpi.owner && <span><span className="font-medium">Owner:</span> {kpi.owner}</span>}
                    {kpi.dataSource && <span><span className="font-medium">Source:</span> {kpi.dataSource}</span>}
                    {kpi.updateFrequency && <span><span className="font-medium">Frequency:</span> {kpi.updateFrequency}</span>}
                  </div>
                  {kpi.notes && (
                    <p className="text-xs text-gray-400 mt-2 italic">{kpi.notes}</p>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  <Link
                    href={`/kpis/${kpi.id}/edit`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Edit
                  </Link>
                  <DeleteButton id={kpi.id} type="kpis" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default async function KPIsPage({ searchParams }: PageProps) {
  const { q, owner } = await searchParams;
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="mb-4">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
            ← Home
          </Link>
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <KPIList q={q} owner={owner} />
        </Suspense>
      </div>
    </div>
  );
}
