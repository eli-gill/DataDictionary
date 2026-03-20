import Link from "next/link";
import { getDictionaryTerms } from "@/lib/data";
import { Suspense } from "react";
import SearchFilter from "@/app/components/SearchFilter";
import DeleteButton from "@/app/components/DeleteButton";
import PageShell from "@/app/components/PageShell";

interface PageProps {
  searchParams: Promise<{ q?: string; domain?: string }>;
}

async function TermList({ q, domain }: { q?: string; domain?: string }) {
  const terms = getDictionaryTerms();

  const filtered = terms.filter((t) => {
    const search = (q ?? "").toLowerCase();
    const matchesSearch =
      !search ||
      t.term.toLowerCase().includes(search) ||
      t.definition.toLowerCase().includes(search) ||
      t.domain.toLowerCase().includes(search);
    const matchesDomain = !domain || t.domain === domain;
    return matchesSearch && matchesDomain;
  });

  const domains = [...new Set(terms.map((t) => t.domain).filter(Boolean))].sort();

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Data Dictionary</h1>
        <Link
          href="/dictionary/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Add Term
        </Link>
      </div>

      <div className="mb-4">
        <SearchFilter
          placeholder="Search terms..."
          filterLabel="Domain"
          filterOptions={domains}
          filterParam="domain"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400 dark:text-gray-600">
          {terms.length === 0
            ? "No terms yet. Add one to get started."
            : "No terms match your search."}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((term) => (
            <div
              key={term.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h2 className="font-semibold text-gray-900 dark:text-white">{term.term}</h2>
                    {term.domain && (
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">
                        {term.domain}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{term.definition}</p>
                  {term.relatedKPIs.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-1">
                      {term.relatedKPIs.map((kpi) => (
                        <span
                          key={kpi}
                          className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full"
                        >
                          {kpi}
                        </span>
                      ))}
                    </div>
                  )}
                  {term.notes && (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 italic">{term.notes}</p>
                  )}
                </div>
                <div className="flex gap-3 shrink-0">
                  <Link
                    href={`/dictionary/${term.id}/edit`}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Edit
                  </Link>
                  <DeleteButton id={term.id} type="dictionary" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default async function DictionaryPage({ searchParams }: PageProps) {
  const { q, domain } = await searchParams;
  return (
    <PageShell back={{ href: "/", label: "Home" }}>
      <Suspense fallback={<div className="text-gray-500 dark:text-gray-400">Loading...</div>}>
        <TermList q={q} domain={domain} />
      </Suspense>
    </PageShell>
  );
}
