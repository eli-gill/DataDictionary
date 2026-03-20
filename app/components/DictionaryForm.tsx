"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { DictionaryTerm } from "@/lib/types";

type FormData = Omit<DictionaryTerm, "id" | "createdAt" | "updatedAt"> & {
  relatedKPIsRaw: string;
};

interface DictionaryFormProps {
  initial?: Omit<DictionaryTerm, "id" | "createdAt" | "updatedAt">;
  id?: string;
}

const empty: FormData = {
  term: "",
  definition: "",
  domain: "",
  relatedKPIs: [],
  relatedKPIsRaw: "",
  notes: "",
};

const fieldClass =
  "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function DictionaryForm({ initial, id }: DictionaryFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(
    initial
      ? { ...initial, relatedKPIsRaw: initial.relatedKPIs.join(", ") }
      : empty
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.term.trim() || !form.definition.trim()) {
      setError("Term and definition are required.");
      return;
    }
    setSaving(true);
    setError("");
    const payload = {
      term: form.term,
      definition: form.definition,
      domain: form.domain,
      relatedKPIs: form.relatedKPIsRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      notes: form.notes,
    };
    try {
      const url = id ? `/api/dictionary/${id}` : "/api/dictionary";
      const method = id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      router.push("/dictionary");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      {error && (
        <div className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded px-3 py-2">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Term <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.term}
          onChange={(e) => set("term", e.target.value)}
          className={fieldClass}
          placeholder="e.g. Customer Lifetime Value"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Definition <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.definition}
          onChange={(e) => set("definition", e.target.value)}
          rows={3}
          className={fieldClass}
          placeholder="Canonical definition for this term as used at SMB Team."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Domain / Category</label>
        <input
          type="text"
          value={form.domain}
          onChange={(e) => set("domain", e.target.value)}
          className={fieldClass}
          placeholder="e.g. Finance, Sales, Product, Operations"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Related KPIs</label>
        <input
          type="text"
          value={form.relatedKPIsRaw}
          onChange={(e) => set("relatedKPIsRaw", e.target.value)}
          className={fieldClass}
          placeholder="Comma-separated KPI names, e.g. MRR, Churn Rate"
        />
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Separate multiple KPIs with commas.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
        <textarea
          value={form.notes}
          onChange={(e) => set("notes", e.target.value)}
          rows={2}
          className={fieldClass}
          placeholder="Additional context or usage guidance..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving..." : id ? "Save Changes" : "Add Term"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2 rounded-md text-sm font-medium border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
