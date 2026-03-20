"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { KPI, UpdateFrequency } from "@/lib/types";

const FREQUENCIES: UpdateFrequency[] = [
  "Real-time",
  "Daily",
  "Weekly",
  "Monthly",
  "Quarterly",
  "Annually",
  "Ad hoc",
];

type FormData = Omit<KPI, "id" | "createdAt" | "updatedAt">;

interface KPIFormProps {
  initial?: FormData;
  id?: string;
}

const empty: FormData = {
  name: "",
  definition: "",
  owner: "",
  dataSource: "",
  updateFrequency: "Monthly",
  notes: "",
};

export default function KPIForm({ initial, id }: KPIFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(initial ?? empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.definition.trim()) {
      setError("Name and definition are required.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const url = id ? `/api/kpis/${id}` : "/api/kpis";
      const method = id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Save failed");
      router.push("/kpis");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. Monthly Recurring Revenue"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Definition <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.definition}
          onChange={(e) => set("definition", e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="What does this KPI measure and how is it calculated?"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Owner</label>
          <input
            type="text"
            value={form.owner}
            onChange={(e) => set("owner", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Finance Team"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Data Source</label>
          <input
            type="text"
            value={form.dataSource}
            onChange={(e) => set("dataSource", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Stripe, HubSpot, SQL DB"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Update Frequency</label>
        <select
          value={form.updateFrequency}
          onChange={(e) => set("updateFrequency", e.target.value as UpdateFrequency)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {FREQUENCIES.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          value={form.notes}
          onChange={(e) => set("notes", e.target.value)}
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Any caveats, limitations, or context..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving..." : id ? "Save Changes" : "Add KPI"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2 rounded-md text-sm font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
