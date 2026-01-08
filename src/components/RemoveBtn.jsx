"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RemoveBtn({ id }) {
  const router = useRouter();

  const removeNote = async () => {
    const confirmed = confirm("Are you sure you want to delete this note?");

    if (confirmed) {
      const res = await fetch(`/api/notes?id=${id}`, {
        method: "DELETE",
      });

      await fetch(`/api/notes/${id}`, { method: "DELETE" });

      router.refresh();
    }
  };

  return (
    <button onClick={removeNote} className="text-red-400 hover:text-red-600 transition-colors">
      <Trash2 size={20} />
    </button>
  );
}