"use client";

import { useState, useRef, useEffect, useCallback } from "react";

/* ─── Product data (mirrors page.tsx) ─── */
const allProducts = [
  {
    title: "AI Viral Video Machine",
    subtitle: "100% Automated Trending Video & Multi-Platform Posting System",
    category: "Video Automation",
    badge: "Best Seller",
    price: "$49",
    originalPrice: "$99",
    gradient: "from-amber-400 to-orange-500",
    tags: ["n8n", "video", "trending", "tiktok", "youtube", "social media", "auto-post"],
  },
  {
    title: "AI Content Repurposing Engine",
    subtitle: "Turn 1 Blog Post into 20+ Pieces of Content Automatically",
    category: "Content Automation",
    badge: "Popular",
    price: "$39",
    originalPrice: "$79",
    gradient: "from-blue-400 to-indigo-500",
    tags: ["n8n", "content", "blog", "social", "repurpose", "threads", "linkedin"],
  },
  {
    title: "AI Clone Video Generator",
    subtitle: "Create Talking Head Videos with Your Script in Minutes",
    category: "Video Automation",
    badge: "New",
    price: "$59",
    originalPrice: "$119",
    gradient: "from-purple-400 to-pink-500",
    tags: ["heygen", "avatar", "video", "clone", "talking head", "script"],
  },
  {
    title: "AI Inbox Management",
    subtitle: "Powered Auto-Reply System with Instantly + Airtable + OpenAI",
    category: "Lead Gen Automation",
    badge: "Hot",
    price: "$44",
    originalPrice: "$89",
    gradient: "from-emerald-400 to-teal-500",
    tags: ["email", "inbox", "auto-reply", "airtable", "openai", "instantly", "lead gen"],
  },
  {
    title: "AI Social Media Scheduler",
    subtitle: "Plan, Generate & Auto-Post Content Across All Platforms",
    category: "Content Automation",
    badge: "Popular",
    price: "$34",
    originalPrice: "$69",
    gradient: "from-cyan-400 to-blue-500",
    tags: ["social media", "scheduler", "auto-post", "content", "planning"],
  },
  {
    title: "AI Lead Scraper & Enricher",
    subtitle: "Find and Enrich B2B Leads from LinkedIn & Google Maps",
    category: "Lead Gen Automation",
    badge: "Best Seller",
    price: "$54",
    originalPrice: "$109",
    gradient: "from-rose-400 to-red-500",
    tags: ["lead gen", "scraper", "linkedin", "b2b", "enrichment", "google maps"],
  },
  {
    title: "AI SEO Blog Writer",
    subtitle: "Research, Write & Publish SEO-Optimized Blog Posts Automatically",
    category: "Content Automation",
    badge: "New",
    price: "$44",
    originalPrice: "$89",
    gradient: "from-violet-400 to-purple-500",
    tags: ["seo", "blog", "writing", "content", "wordpress", "auto-publish"],
  },
  {
    title: "AI Customer Support Bot",
    subtitle: "24/7 Intelligent Support with Knowledge Base Integration",
    category: "Lead Gen Automation",
    badge: "Hot",
    price: "$64",
    originalPrice: "$129",
    gradient: "from-teal-400 to-emerald-500",
    tags: ["support", "chatbot", "customer service", "knowledge base", "ai", "24/7"],
  },
];

const categories = [
  { label: "All", value: "all" },
  { label: "Video Automation", value: "Video Automation" },
  { label: "Content Automation", value: "Content Automation" },
  { label: "Lead Gen Automation", value: "Lead Gen Automation" },
];

const popularSearches = [
  "n8n workflow",
  "video automation",
  "lead generation",
  "content repurposing",
  "AI chatbot",
  "social media",
];

const priceRanges = [
  { label: "Under $40", min: 0, max: 40 },
  { label: "$40 - $60", min: 40, max: 60 },
  { label: "Over $60", min: 60, max: Infinity },
];

function parsePrice(price: string): number {
  return parseInt(price.replace("$", ""), 10);
}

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
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Filter products
  const filtered = allProducts
    .filter((p) => {
      const matchesQuery =
        !query.trim() ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      const matchesCategory = activeCategory === "all" || p.category === activeCategory;
      const matchesPrice =
        activePriceRange === null ||
        (parsePrice(p.price) >= priceRanges[activePriceRange].min &&
          parsePrice(p.price) < priceRanges[activePriceRange].max);
      return matchesQuery && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return parsePrice(a.price) - parsePrice(b.price);
      if (sortBy === "price-desc") return parsePrice(b.price) - parsePrice(a.price);
      return 0;
    });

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
      setFocusedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Enter" && focusedIndex >= 0 && filtered[focusedIndex]) {
      // Would navigate to product page
      closeModal();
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
                        {popularSearches.map((term) => (
                          <button
                            key={term}
                            onClick={() => {
                              setQuery(term);
                              setFocusedIndex(-1);
                            }}
                            className="group flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 text-sm text-gray-600 hover:bg-cyan-50 hover:border-cyan-200 hover:text-cyan-600 transition-all duration-200"
                          >
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-gray-300 group-hover:text-cyan-400 transition-colors">
                              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" />
                            </svg>
                            {term}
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
                                {allProducts.filter((p) => p.category === cat.value).length} templates
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : filtered.length > 0 ? (
                  /* Results list */
                  <div ref={resultsRef}>
                    <div className="px-5 py-2.5 bg-gray-50/80 border-b border-gray-100">
                      <span className="text-xs font-medium text-gray-400">
                        {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                        {query.trim() && (
                          <> for &ldquo;<span className="text-gray-600">{query}</span>&rdquo;</>
                        )}
                      </span>
                    </div>
                    {filtered.map((product, i) => (
                      <button
                        key={product.title}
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
                          </div>
                          <p className="text-xs text-gray-400 truncate mt-0.5">
                            {highlightMatch(product.subtitle, query)}
                          </p>
                        </div>

                        {/* Price */}
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-gray-900">{product.price}</p>
                          <p className="text-xs text-gray-400 line-through">{product.originalPrice}</p>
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
                      </button>
                    ))}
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
