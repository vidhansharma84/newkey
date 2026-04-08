"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";

/* ─── Types ─── */
type SearchProduct = {
  id: string;
  title: string;
  subtitle: string | null;
  slug: string;
  badge: string | null;
  salePrice: number;
  regularPrice: number;
  gradient: string;
  tags: string[];
  category: { name: string };
};

type PopularSearchItem = {
  id: string;
  term: string;
};

/* ─── Static filter categories (UI-only) ─── */
const categories = [
  { label: "All", value: "all" },
  { label: "Video Automation", value: "Video Automation" },
  { label: "Content Automation", value: "Content Automation" },
  { label: "Lead Gen Automation", value: "Lead Gen Automation" },
];

const priceRanges = [
  { label: "Under $40", min: 0, max: 40 },
  { label: "$40 - $60", min: 40, max: 60 },
  { label: "Over $60", min: 60, max: Infinity },
];

function highlightMatch(text: string, query: string) {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-cyan-100 text-cyan-700 rounded-sm px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activePriceRange, setActivePriceRange] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<"relevance" | "price-asc" | "price-desc">("relevance");
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [popularSearches, setPopularSearches] = useState<PopularSearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fetch products from the search API
  const fetchProducts = useCallback(async (params: {
    q: string;
    category: string;
    sort: string;
    minPrice: number;
    maxPrice: number;
  }) => {
    setLoading(true);
    try {
      const searchParams = new URLSearchParams({
        q: params.q,
        category: params.category,
        sort: params.sort,
        minPrice: String(params.minPrice),
        maxPrice: String(params.maxPrice),
      });
      const res = await fetch(`/api/search?${searchParams}`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products ?? []);
        setPopularSearches(data.popularSearches ?? []);
      }
    } catch {
      // silently fail — keep previous results
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced fetch when filters change
  useEffect(() => {
    if (!open) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);

    const priceRange = activePriceRange !== null ? priceRanges[activePriceRange] : null;

    debounceRef.current = setTimeout(() => {
      fetchProducts({
        q: query,
        category: activeCategory,
        sort: sortBy,
        minPrice: priceRange ? priceRange.min : 0,
        maxPrice: priceRange ? (priceRange.max === Infinity ? 999999 : priceRange.max) : 999999,
      });
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [open, query, activeCategory, activePriceRange, sortBy, fetchProducts]);

  // Fetch immediately when modal opens
  const openModal = useCallback(() => {
    setOpen(true);
    setQuery("");
    setActiveCategory("all");
    setActivePriceRange(null);
    setSortBy("relevance");
    setFocusedIndex(-1);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
    setQuery("");
    setFocusedIndex(-1);
  }, []);

  // Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (open) closeModal();
        else openModal();
      }
      if (e.key === "Escape" && open) {
        closeModal();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, openModal, closeModal]);

  // Focus input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keyboard navigation in results
  function handleInputKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => Math.min(prev + 1, products.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Enter" && focusedIndex >= 0 && products[focusedIndex]) {
      closeModal();
      window.location.href = `/shop/${products[focusedIndex].slug}`;
    }
  }

  // Scroll focused result into view
  useEffect(() => {
    if (focusedIndex >= 0 && resultsRef.current) {
      const el = resultsRef.current.children[focusedIndex] as HTMLElement;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [focusedIndex]);

  const hasActiveFilters = activeCategory !== "all" || activePriceRange !== null || sortBy !== "relevance";

  // Count products per category from current results (for "Browse Categories" section)
  const getCategoryCount = (categoryValue: string) => {
    return products.filter((p) => p.category.name === categoryValue).length;
  };

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={openModal}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        aria-label="Search"
      >
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm search-backdrop-enter"
            onClick={closeModal}
          />

          {/* Modal content */}
          <div className="relative w-full max-w-2xl mx-4 mt-[10vh] search-modal-enter">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
              {/* Search input area */}
              <div className="relative border-b border-gray-100">
                <div className="flex items-center px-5">
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="text-gray-400 shrink-0"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                  </svg>
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setFocusedIndex(-1);
                    }}
                    onKeyDown={handleInputKeyDown}
                    placeholder="Search templates, workflows, tools..."
                    className="w-full py-4 px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
                  />
                  {query && (
                    <button
                      onClick={() => {
                        setQuery("");
                        inputRef.current?.focus();
                      }}
                      className="p-1 rounded-md hover:bg-gray-100 text-gray-400 transition-colors shrink-0"
                    >
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                      </svg>
                    </button>
                  )}
                  <kbd className="hidden sm:inline-flex items-center gap-0.5 ml-2 px-2 py-1 rounded-md bg-gray-100 text-[11px] font-medium text-gray-400 border border-gray-200 shrink-0">
                    ESC
                  </kbd>
                </div>
              </div>

              {/* Filters bar */}
              <div className="px-5 py-3 border-b border-gray-50 bg-gray-50/50">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Category pills */}
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => {
                        setActiveCategory(cat.value);
                        setFocusedIndex(-1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                        activeCategory === cat.value
                          ? "bg-cyan-600 text-white shadow-sm"
                          : "bg-white text-gray-600 border border-gray-200 hover:border-cyan-300 hover:text-cyan-600"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}

                  {/* Divider */}
                  <div className="w-px h-5 bg-gray-200 mx-1 hidden sm:block" />

                  {/* Price range pills */}
                  {priceRanges.map((range, i) => (
                    <button
                      key={range.label}
                      onClick={() => {
                        setActivePriceRange(activePriceRange === i ? null : i);
                        setFocusedIndex(-1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                        activePriceRange === i
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600"
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}

                  {/* Divider */}
                  <div className="w-px h-5 bg-gray-200 mx-1 hidden sm:block" />

                  {/* Sort dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white text-gray-600 border border-gray-200 outline-none hover:border-cyan-300 cursor-pointer transition-colors"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>

                  {/* Clear filters */}
                  {hasActiveFilters && (
                    <button
                      onClick={() => {
                        setActiveCategory("all");
                        setActivePriceRange(null);
                        setSortBy("relevance");
                        setFocusedIndex(-1);
                      }}
                      className="ml-auto text-xs text-gray-400 hover:text-red-500 transition-colors"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              </div>

              {/* Results / Suggestions */}
              <div className="max-h-[50vh] overflow-y-auto overscroll-contain">
                {!query.trim() && !hasActiveFilters ? (
                  /* Empty state — show popular searches */
                  <div className="p-5 space-y-5">
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                        Popular Searches
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {popularSearches.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => {
                              setQuery(item.term);
                              setFocusedIndex(-1);
                            }}
                            className="group flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-sm text-gray-600 hover:bg-cyan-50 hover:border-cyan-200 hover:text-cyan-600 transition-all duration-200"
                          >
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-gray-300 group-hover:text-cyan-400 transition-colors">
                              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" />
                            </svg>
                            {item.term}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                        Browse Categories
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {categories.slice(1).map((cat) => (
                          <button
                            key={cat.value}
                            onClick={() => {
                              setActiveCategory(cat.value);
                              setFocusedIndex(-1);
                            }}
                            className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-cyan-50 hover:border-cyan-200 transition-all duration-200 text-left"
                          >
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shrink-0">
                              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-800">{cat.label}</p>
                              <p className="text-xs text-gray-400">
                                {getCategoryCount(cat.value)} templates
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : products.length > 0 ? (
                  /* Results list */
                  <div ref={resultsRef}>
                    <div className="px-5 py-2.5 bg-gray-50/80 border-b border-gray-100">
                      <span className="text-xs font-medium text-gray-400">
                        {products.length} result{products.length !== 1 ? "s" : ""}
                        {query.trim() && (
                          <> for &ldquo;<span className="text-gray-600">{query}</span>&rdquo;</>
                        )}
                      </span>
                    </div>
                    {products.map((product, i) => (
                      <Link
                        key={product.id}
                        href={`/shop/${product.slug}`}
                        className={`w-full flex items-center gap-4 px-5 py-3.5 text-left transition-colors duration-150 ${
                          focusedIndex === i
                            ? "bg-cyan-50"
                            : "hover:bg-gray-50"
                        }`}
                        onMouseEnter={() => setFocusedIndex(i)}
                        onClick={closeModal}
                      >
                        {/* Product color swatch */}
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>

                        {/* Product info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold text-gray-900 truncate">
                              {highlightMatch(product.title, query)}
                            </p>
                            {product.badge && (
                              <span
                                className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  product.badge === "Best Seller"
                                    ? "bg-amber-100 text-amber-700"
                                    : product.badge === "Popular"
                                    ? "bg-cyan-100 text-cyan-700"
                                    : product.badge === "New"
                                    ? "bg-purple-100 text-purple-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-400 truncate mt-0.5">
                            {highlightMatch(product.subtitle || "", query)}
                          </p>
                        </div>

                        {/* Price */}
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-gray-900">${Number(product.salePrice).toFixed(0)}</p>
                          <p className="text-xs text-gray-400 line-through">${Number(product.regularPrice).toFixed(0)}</p>
                        </div>

                        {/* Arrow */}
                        <svg
                          width="16"
                          height="16"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          className={`shrink-0 transition-colors ${
                            focusedIndex === i ? "text-cyan-500" : "text-gray-300"
                          }`}
                        >
                          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    ))}
                  </div>
                ) : loading ? (
                  /* Loading state */
                  <div className="p-10 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gray-100 flex items-center justify-center animate-pulse">
                      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-gray-400">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-gray-500">Searching...</p>
                  </div>
                ) : (
                  /* No results */
                  <div className="p-10 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gray-100 flex items-center justify-center">
                      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-gray-400">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                        <path d="M8 11h6" strokeLinecap="round" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-gray-700 mb-1">No results found</p>
                    <p className="text-xs text-gray-400">
                      Try different keywords or{" "}
                      <button
                        onClick={() => {
                          setQuery("");
                          setActiveCategory("all");
                          setActivePriceRange(null);
                          inputRef.current?.focus();
                        }}
                        className="text-cyan-500 hover:text-cyan-600 underline"
                      >
                        clear all filters
                      </button>
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/80 flex items-center justify-between text-[11px] text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 font-mono text-[10px]">&uarr;</kbd>
                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 font-mono text-[10px]">&darr;</kbd>
                    navigate
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 font-mono text-[10px]">&crarr;</kbd>
                    select
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 font-mono text-[10px]">esc</kbd>
                    close
                  </span>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 font-mono text-[10px]">&lceil;K</kbd>
                  to toggle search
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
