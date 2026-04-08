"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteSubscriberButton({ id }: { id: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Remove this subscriber?")) return;
    setDeleting(true);

    try {
      await fetch(`/api/admin/newsletter/${id}`, { method: "DELETE" });
      router.refresh();
    } catch {
      alert("Failed to remove subscriber");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="text-sm text-red-500 hover:underline disabled:opacity-50"
    >
      {deleting ? "Removing..." : "Remove"}
    </button>
  );
}
