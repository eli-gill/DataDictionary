import KPIForm from "@/app/components/KPIForm";
import PageShell from "@/app/components/PageShell";

export default function NewKPIPage() {
  return (
    <PageShell back={{ href: "/kpis", label: "KPI Registry" }}>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Add KPI</h1>
      <KPIForm />
    </PageShell>
  );
}
