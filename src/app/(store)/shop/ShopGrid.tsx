"use client";

import { useState } from "react";
import Link from "next/link";

type Product = {
  id: string;
  title: string;
  slug: string;
  salePrice: string | number;
  regularPrice: string | number;
  status: string;
  gradient: string;
  platform: string | null;
  imageUrl: string | null;
  category: { name: string; slug: string };
};

type Category = {
  id: string;
  name: string;
  slug: string;
  _count: { products: number };
};

export default function ShopGrid({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = products.filter((p) => {
    const matchesSearch = !search.trim() || p.title.toLowerCase().includes(search.toLowerCase()) || (p.platform || "").toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "all" || p.category.slug === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Search Bar */}
      <div className="relative mb-6">
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search automations..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none bg-white transition-all"
        />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={() => setActiveCategory("all")} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === "all" ? "bg-cyan-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-cyan-300 hover:text-cyan-600"}`}>
          All ({products.length})
        </button>
        {categories.map((cat) => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.slug)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === cat.slug ? "bg-cyan-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-cyan-300 hover:text-cyan-600"}`}>
            {cat.name} ({cat._count.products})
          </button>
        ))}
      </div>

      {/* Results count */}
      {(search || activeCategory !== "all") && (
        <p className="text-sm text-gray-400 mb-4">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          {search && <> for &ldquo;<span className="text-gray-600">{search}</span>&rdquo;</>}
        </p>
      )}

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-100 flex items-center justify-center">
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-gray-400">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-gray-700 font-medium mb-1">No products found</p>
          <p className="text-sm text-gray-400">Try a different search or category</p>
          <button onClick={() => { setSearch(""); setActiveCategory("all"); }} className="mt-4 text-sm text-cyan-600 hover:underline">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => {
            const isSoldOut = product.status === "SOLD_OUT";
            const discount = Math.round((1 - Number(product.salePrice) / Number(product.regularPrice)) * 100);

            return (
              <Link key={product.id} href={`/shop/${product.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1">
                <div className={`relative aspect-[4/3] ${product.imageUrl ? "" : `bg-gradient-to-br ${product.gradient}`}`}>
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <>
                      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </>
                  )}
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide uppercase backdrop-blur-md z-10 ${isSoldOut ? "bg-black/60 text-white" : "bg-white/90 text-emerald-600 shadow-sm"}`}>
                    {isSoldOut ? "Sold out" : "Sale"}
                  </span>
                  {!isSoldOut && (
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-red-500 text-white text-[10px] font-bold z-10">{discount}% OFF</span>
                  )}
                </div>
                <div className="p-4 space-y-2">
                  {product.platform && (
                    <span className="inline-flex text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-600">{product.platform}</span>
                  )}
                  <h3 className="text-[13px] font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-cyan-600 transition-colors min-h-[2.25rem]">{product.title}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-bold text-gray-900">${Number(product.salePrice).toFixed(2)}</span>
                    <span className="text-xs text-gray-400 line-through">${Number(product.regularPrice).toFixed(2)}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
