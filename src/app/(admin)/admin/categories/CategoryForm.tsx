"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type CategoryData = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  colorBg: string;
  colorText: string;
  colorBorder: string;
  colorIconBg: string;
  colorShadow: string;
  sortOrder: number;
  isActive: boolean;
};

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function CategoryForm({ initialData }: { initialData?: CategoryData }) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<CategoryData>(
    initialData || { name: "", slug: "", description: "", icon: "", colorBg: "bg-cyan-50", colorText: "text-cyan-600", colorBorder: "hover:border-cyan-300", colorIconBg: "bg-gradient-to-br from-cyan-500 to-blue-600", colorShadow: "shadow-cyan-500/20", sortOrder: 0, isActive: true }
  );

  function update<K extends keyof CategoryData>(key: K, value: CategoryData[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && !isEdit) next.slug = slugify(value as string);
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const url = isEdit ? `/api/admin/categories/${initialData!.id}` : "/api/admin/categories";
      const res = await fetch(url, { method: isEdit ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) { const d = await res.json(); setError(d.error || "Failed"); return; }
      router.push("/admin/categories");
      router.refresh();
    } catch { setError("Failed to save"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
      {error && <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label><input type="text" value={form.name} onChange={(e) => update("name", e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 outline-none" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Slug</label><input type="text" value={form.slug} onChange={(e) => update("slug", e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 outline-none" /></div>
        <div className="lg:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label><textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={2} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 outline-none resize-none" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Icon (SVG path d)</label><input type="text" value={form.icon} onChange={(e) => update("icon", e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 outline-none" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Icon Background</label><input type="text" value={form.colorIconBg} onChange={(e) => update("colorIconBg", e.target.value)} placeholder="bg-gradient-to-br from-cyan-500 to-blue-600" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 outline-none" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Sort Order</label><input type="number" value={form.sortOrder} onChange={(e) => update("sortOrder", parseInt(e.target.value) || 0)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 outline-none" /></div>
        <div className="flex items-center gap-2"><input type="checkbox" checked={form.isActive} onChange={(e) => update("isActive", e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-cyan-600" /><span className="text-sm text-gray-700">Active</span></div>
      </div>
      <div className="flex gap-3 pt-4 border-t border-gray-100">
        <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold disabled:opacity-50">{saving ? "Saving..." : isEdit ? "Update" : "Create"}</button>
        <button type="button" onClick={() => router.back()} className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
      </div>
    </form>
  );
}
