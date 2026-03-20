import Link from "next/link";
import DictionaryForm from "@/app/components/DictionaryForm";

export default function NewTermPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="mb-6">
          <Link href="/dictionary" className="text-sm text-gray-500 hover:text-gray-700">
            ← Data Dictionary
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Add Term</h1>
        <DictionaryForm />
      </div>
    </div>
  );
}
