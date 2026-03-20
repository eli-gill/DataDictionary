import Link from "next/link";
import { getKPIs } from "@/lib/data";
import { Suspense } from "react";
import SearchFilter from "@/app/components/SearchFilter";
import DeleteButton from "@/app/components/DeleteButton";
import PageShell from "@/app/components/PageShell";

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
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">KPI Registry</h1>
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
        <div className="text-center py-16 text-gray-400 dark:text-gray-600">
          {kpis.length === 0 ? "No KPIs yet. Add one to get started." : "No KPIs match your search."}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((kpi) => (
            <div
              key={kpi.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-gray-900 dark:text-white mb-1">{kpi.name}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{kpi.definition}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                    {kpi.owner && <span><span className="font-medium">Owner:</span> {kpi.owner}</span>}
                    {kpi.dataSource && <span><span className="font-medium">Source:</span> {kpi.dataSource}</span>}
                    {kpi.updateFrequency && <span><span className="font-medium">Frequency:</span> {kpi.updateFrequency}</span>}
                  </div>
                  {kpi.notes && (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 italic">{kpi.notes}</p>
                  )}
                </div>
                <div className="flex gap-3 shrink-0">
                  <Link href={`/kpis/${kpi.id}/edit`} className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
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
    <PageShell back={{ href: "/", label: "Home" }}>
      <Suspense fallback={<div className="text-gray-500 dark:text-gray-400">Loading...</div>}>
        <KPIList q={q} owner={owner} />
      </Suspense>
    </PageShell>
  );
}
