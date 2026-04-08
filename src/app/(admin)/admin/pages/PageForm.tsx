"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type PageData = {
  id?: string;
  title: string;
  slug: string;
  content: string;
  isActive: boolean;
};

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
}

export default function PageForm({ initialData }: { initialData?: PageData }) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<PageData>(
    initialData || {
      title: "",
      slug: "",
      content: "",
      isActive: true,
    }
  );

  function updateField<K extends keyof PageData>(key: K, value: PageData[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "title" && !isEdit) {
        next.slug = slugify(value as string);
      }
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const url = isEdit ? `/api/admin/pages/${initialData!.id}` : "/api/admin/pages";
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

      router.push("/admin/pages");
      router.refresh();
    } catch {
      setError("Failed to save page");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!isEdit || !confirm("Delete this page?")) return;
    setSaving(true);

    try {
      await fetch(`/api/admin/pages/${initialData!.id}`, { method: "DELETE" });
      router.push("/admin/pages");
      router.refresh();
    } catch {
      setError("Failed to delete page");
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
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Slug</label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => updateField("slug", e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Content</label>
          <textarea
            value={form.content}
            onChange={(e) => updateField("content", e.target.value)}
            required
            rows={12}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none resize-none"
          />
        </div>

        <div className="flex items-center">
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

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 transition-all disabled:opacity-50"
        >
          {saving ? "Saving..." : isEdit ? "Update Page" : "Create Page"}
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
