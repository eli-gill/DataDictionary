import { notFound } from "next/navigation";
import { getDictionaryTerm } from "@/lib/data";
import DictionaryForm from "@/app/components/DictionaryForm";
import PageShell from "@/app/components/PageShell";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditTermPage({ params }: PageProps) {
  const { id } = await params;
  const term = getDictionaryTerm(id);
  if (!term) notFound();

  const { id: _, createdAt: __, updatedAt: ___, ...initial } = term;

  return (
    <PageShell back={{ href: "/dictionary", label: "Data Dictionary" }}>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Edit Term</h1>
      <DictionaryForm initial={initial} id={id} />
    </PageShell>
  );
}
