import Link from "next/link";
import ThemeToggle from "@/app/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">SMB Team</h1>
          <ThemeToggle />
        </div>
        <p className="text-gray-500 dark:text-gray-400 mb-10 text-lg">Internal reference hub</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            href="/kpis"
            className="block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-500 transition-all group"
          >
            <div className="text-2xl mb-3">📊</div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 mb-1">
              KPI Registry
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Definitions, owners, data sources, and update frequencies for all key metrics.
            </p>
          </Link>

          <Link
            href="/dictionary"
            className="block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-500 transition-all group"
          >
            <div className="text-2xl mb-3">📖</div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 mb-1">
              Data Dictionary
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Canonical definitions for business terms, grouped by domain.
            </p>
          </Link>
        </div>

        <p className="mt-10 text-xs text-gray-400 dark:text-gray-600 text-center">
          GraphQL playground available at{" "}
          <a href="/api/graphql" className="underline hover:text-gray-600 dark:hover:text-gray-400">
            /api/graphql
          </a>
        </p>
      </div>
    </main>
  );
}
