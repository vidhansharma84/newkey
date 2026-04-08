"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type TestimonialData = {
  id?: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
  quote: string;
  avatarBg: string;
  isActive: boolean;
  sortOrder: number;
};

const avatarColors = [
  "bg-gradient-to-br from-cyan-500 to-blue-600",
  "bg-gradient-to-br from-orange-400 to-rose-500",
  "bg-gradient-to-br from-violet-500 to-purple-600",
  "bg-gradient-to-br from-emerald-400 to-teal-600",
  "bg-gradient-to-br from-pink-400 to-rose-500",
  "bg-gradient-to-br from-blue-500 to-indigo-600",
  "bg-gradient-to-br from-amber-400 to-orange-500",
  "bg-gradient-to-br from-teal-400 to-cyan-600",
];

export default function TestimonialForm({ initialData }: { initialData?: TestimonialData }) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<TestimonialData>(
    initialData || {
      name: "",
      role: "",
      initials: "",
      rating: 5,
      quote: "",
      avatarBg: avatarColors[0],
      isActive: true,
      sortOrder: 0,
    }
  );

  function updateField<K extends keyof TestimonialData>(key: K, value: TestimonialData[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && !isEdit) {
        const parts = (value as string).split(" ").filter(Boolean);
        next.initials = parts.map((p) => p[0]).join("").toUpperCase().slice(0, 2);
      }
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const url = isEdit ? `/api/admin/testimonials/${initialData!.id}` : "/api/admin/testimonials";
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

      router.push("/admin/testimonials");
      router.refresh();
    } catch {
      setError("Failed to save testimonial");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!isEdit || !confirm("Delete this testimonial?")) return;
    setSaving(true);

    try {
      await fetch(`/api/admin/testimonials/${initialData!.id}`, { method: "DELETE" });
      router.push("/admin/testimonials");
      router.refresh();
    } catch {
      setError("Failed to delete testimonial");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Role / Title</label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => updateField("role", e.target.value)}
            required
            placeholder="e.g. CEO at Acme Inc."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Initials</label>
          <input
            type="text"
            value={form.initials}
            onChange={(e) => updateField("initials", e.target.value.toUpperCase().slice(0, 2))}
            required
            maxLength={2}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Rating (1-5)</label>
          <input
            type="number"
            min={1}
            max={5}
            value={form.rating}
            onChange={(e) => updateField("rating", parseInt(e.target.value) || 5)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Quote</label>
          <textarea
            value={form.quote}
            onChange={(e) => updateField("quote", e.target.value)}
            required
            rows={4}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none resize-none"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Avatar Color</label>
          <div className="flex flex-wrap gap-2">
            {avatarColors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => updateField("avatarBg", c)}
                className={`w-8 h-8 rounded-full ${c} ${form.avatarBg === c ? "ring-2 ring-cyan-500 ring-offset-2" : ""}`}
              />
            ))}
          </div>
        </div>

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

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 transition-all disabled:opacity-50"
        >
          {saving ? "Saving..." : isEdit ? "Update Testimonial" : "Create Testimonial"}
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
