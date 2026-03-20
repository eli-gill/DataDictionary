import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionaryTerm } from "@/lib/data";
import DictionaryForm from "@/app/components/DictionaryForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditTermPage({ params }: PageProps) {
  const { id } = await params;
  const term = getDictionaryTerm(id);
  if (!term) notFound();

  const { id: _, createdAt: __, updatedAt: ___, ...initial } = term;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="mb-6">
          <Link href="/dictionary" className="text-sm text-gray-500 hover:text-gray-700">
            ← Data Dictionary
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Term</h1>
        <DictionaryForm initial={initial} id={id} />
      </div>
    </div>
  );
}
