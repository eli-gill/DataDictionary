import DictionaryForm from "@/app/components/DictionaryForm";
import PageShell from "@/app/components/PageShell";

export default function NewTermPage() {
  return (
    <PageShell back={{ href: "/dictionary", label: "Data Dictionary" }}>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Add Term</h1>
      <DictionaryForm />
    </PageShell>
  );
}
