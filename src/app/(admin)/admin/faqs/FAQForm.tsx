"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type FAQData = {
  id?: string;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
};

export default function FAQForm({ initialData }: { initialData?: FAQData }) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<FAQData>(
    initialData || {
      question: "",
      answer: "",
      sortOrder: 0,
      isActive: true,
    }
  );

  function updateField<K extends keyof FAQData>(key: K, value: FAQData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const url = isEdit ? `/api/admin/faqs/${initialData!.id}` : "/api/admin/faqs";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to save");
        return;
      }

      router.push("/admin/faqs");
      router.refresh();
    } catch {
      setError("Failed to save FAQ");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!isEdit || !confirm("Delete this FAQ?")) return;
    setSaving(true);

    try {
      await fetch(`/api/admin/faqs/${initialData!.id}`, { method: "DELETE" });
      router.push("/admin/faqs");
      router.refresh();
    } catch {
      setError("Failed to delete FAQ");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>
      )}

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Question</label>
          <input
            type="text"
            value={form.question}
            onChange={(e) => updateField("question", e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Answer</label>
          <textarea
            value={form.answer}
            onChange={(e) => updateField("answer", e.target.value)}
            required
            rows={4}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none resize-none"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Sort Order</label>
            <input
              type="number"
              value={form.sortOrder}
              onChange={(e) => updateField("sortOrder", parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => updateField("isActive", e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
              />
              <span className="text-sm text-gray-700">Active</span>
            </label>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 transition-all disabled:opacity-50"
        >
          {saving ? "Saving..." : isEdit ? "Update FAQ" : "Create FAQ"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all"
        >
          Cancel
        </button>
        {isEdit && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={saving}
            className="ml-auto px-6 py-2.5 rounded-xl border border-red-200 text-sm font-medium text-red-600 hover:bg-red-50 transition-all disabled:opacity-50"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
