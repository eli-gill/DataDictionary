"use client";

import { useRouter } from "next/navigation";

interface DeleteButtonProps {
  id: string;
  type: "kpis" | "dictionary";
}

export default function DeleteButton({ id, type }: DeleteButtonProps) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this entry?")) return;
    await fetch(`/api/${type}/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      className="text-sm text-red-500 hover:underline"
    >
      Delete
    </button>
  );
}
