import Link from "next/link";
import KPIForm from "@/app/components/KPIForm";

export default function NewKPIPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="mb-6">
          <Link href="/kpis" className="text-sm text-gray-500 hover:text-gray-700">
            ← KPI Registry
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Add KPI</h1>
        <KPIForm />
      </div>
    </div>
  );
}
