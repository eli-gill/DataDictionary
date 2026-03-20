import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">SMB Team</h1>
        <p className="text-gray-500 mb-10 text-lg">Internal reference hub</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            href="/kpis"
            className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-blue-300 transition-all group"
          >
            <div className="text-2xl mb-3">📊</div>
            <h2 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 mb-1">
              KPI Registry
            </h2>
            <p className="text-sm text-gray-500">
              Definitions, owners, data sources, and update frequencies for all key metrics.
            </p>
          </Link>

          <Link
            href="/dictionary"
            className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-blue-300 transition-all group"
          >
            <div className="text-2xl mb-3">📖</div>
            <h2 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 mb-1">
              Data Dictionary
            </h2>
            <p className="text-sm text-gray-500">
              Canonical definitions for business terms, grouped by domain.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
