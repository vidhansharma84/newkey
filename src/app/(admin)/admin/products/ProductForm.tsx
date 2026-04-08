"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Category = { id: string; name: string };
type ProductData = {
  id?: string;
  title: string;
  subtitle: string;
  slug: string;
  categoryId: string;
  platform: string;
  badge: string;
  salePrice: number;
  regularPrice: number;
  status: "SALE" | "SOLD_OUT";
  gradient: string;
  tags: string[];
  rating: number;
  downloadCount: number;
  imageUrl: string;
  description: string;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
};

const gradients = [
  "from-cyan-500 to-blue-600",
  "from-orange-400 to-rose-500",
  "from-violet-500 to-purple-600",
  "from-emerald-400 to-teal-600",
  "from-pink-400 to-rose-500",
  "from-blue-500 to-indigo-600",
  "from-amber-400 to-orange-500",
  "from-teal-400 to-cyan-600",
  "from-rose-400 to-red-500",
  "from-purple-400 to-pink-500",
];

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
}

export default function ProductForm({
  categories,
  initialData,
}: {
  categories: Category[];
  initialData?: ProductData;
}) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState<ProductData>(
    initialData || {
      title: "",
      subtitle: "",
      slug: "",
      categoryId: categories[0]?.id || "",
      platform: "",
      badge: "",
      salePrice: 0,
      regularPrice: 0,
      status: "SALE",
      gradient: gradients[0],
      tags: [],
      rating: 4.8,
      downloadCount: 0,
      imageUrl: "",
      description: "",
      isFeatured: false,
      isActive: true,
      sortOrder: 0,
    }
  );
  const [tagInput, setTagInput] = useState("");

  function updateField<K extends keyof ProductData>(key: K, value: ProductData[K]) {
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
      const url = isEdit ? `/api/admin/products/${initialData!.id}` : "/api/admin/products";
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

      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Failed to save product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>
      )}

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Image</label>
        <div className="flex items-start gap-4">
          {/* Preview */}
          <div className="w-32 h-32 rounded-xl border-2 border-dashed border-gray-200 overflow-hidden flex items-center justify-center bg-gray-50 shrink-0">
            {form.imageUrl ? (
              <img src={form.imageUrl} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className={`w-full h-full bg-gradient-to-br ${form.gradient} flex items-center justify-center`}>
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setUploading(true);
                const fd = new FormData();
                fd.append("file", file);
                try {
                  const res = await fetch("/api/upload", { method: "POST", body: fd });
                  const data = await res.json();
                  if (res.ok) {
                    updateField("imageUrl", data.url);
                  } else {
                    setError(data.error || "Upload failed");
                  }
                } catch {
                  setError("Upload failed");
                } finally {
                  setUploading(false);
                }
              }}
              className="block w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-cyan-50 file:text-cyan-600 hover:file:bg-cyan-100 cursor-pointer"
            />
            {uploading && <p className="text-xs text-cyan-600">Uploading...</p>}
            <p className="text-xs text-gray-400">JPG, PNG, WebP, GIF, SVG. Max 5MB.</p>
            {form.imageUrl && (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => updateField("imageUrl", e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 text-xs focus:border-cyan-500 outline-none"
                  placeholder="Or paste image URL"
                />
                <button type="button" onClick={() => updateField("imageUrl", "")} className="text-xs text-red-500 hover:text-red-700">Remove</button>
              </div>
            )}
            {!form.imageUrl && (
              <input
                type="text"
                value={form.imageUrl}
                onChange={(e) => updateField("imageUrl", e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs focus:border-cyan-500 outline-none"
                placeholder="Or paste image URL directly"
              />
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Title */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        {/* Slug */}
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

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
          <select
            value={form.categoryId}
            onChange={(e) => updateField("categoryId", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Subtitle */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Subtitle</label>
          <input
            type="text"
            value={form.subtitle}
            onChange={(e) => updateField("subtitle", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        {/* Sale Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Sale Price ($)</label>
          <input
            type="number"
            step="0.01"
            value={form.salePrice}
            onChange={(e) => updateField("salePrice", parseFloat(e.target.value) || 0)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        {/* Regular Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Regular Price ($)</label>
          <input
            type="number"
            step="0.01"
            value={form.regularPrice}
            onChange={(e) => updateField("regularPrice", parseFloat(e.target.value) || 0)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
          <select
            value={form.status}
            onChange={(e) => updateField("status", e.target.value as "SALE" | "SOLD_OUT")}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          >
            <option value="SALE">Sale</option>
            <option value="SOLD_OUT">Sold Out</option>
          </select>
        </div>

        {/* Platform */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Platform</label>
          <input
            type="text"
            value={form.platform}
            onChange={(e) => updateField("platform", e.target.value)}
            placeholder="n8n, Make.com, etc."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>

        {/* Badge */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Badge</label>
          <select
            value={form.badge}
            onChange={(e) => updateField("badge", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          >
            <option value="">None</option>
            <option value="Best Seller">Best Seller</option>
            <option value="Popular">Popular</option>
            <option value="New">New</option>
            <option value="Hot">Hot</option>
          </select>
        </div>

        {/* Gradient */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Gradient</label>
          <div className="flex flex-wrap gap-2">
            {gradients.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => updateField("gradient", g)}
                className={`w-8 h-8 rounded-lg bg-gradient-to-br ${g} ${form.gradient === g ? "ring-2 ring-cyan-500 ring-offset-2" : ""}`}
              />
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {form.tags.map((tag, i) => (
              <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 text-sm text-gray-700">
                {tag}
                <button type="button" onClick={() => updateField("tags", form.tags.filter((_, j) => j !== i))} className="text-gray-400 hover:text-red-500">&times;</button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (tagInput.trim()) {
                    updateField("tags", [...form.tags, tagInput.trim()]);
                    setTagInput("");
                  }
                }
              }}
              placeholder="Type and press Enter"
              className="flex-1 px-4 py-2 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
            />
          </div>
        </div>

        {/* Description */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            rows={4}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none resize-none"
          />
        </div>

        {/* Checkboxes */}
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => updateField("isFeatured", e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
            />
            <span className="text-sm text-gray-700">Featured</span>
          </label>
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

        {/* Sort Order */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Sort Order</label>
          <input
            type="number"
            value={form.sortOrder}
            onChange={(e) => updateField("sortOrder", parseInt(e.target.value) || 0)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 transition-all disabled:opacity-50"
        >
          {saving ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
