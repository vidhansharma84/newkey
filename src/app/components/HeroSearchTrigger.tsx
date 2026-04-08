"use client";

export default function HeroSearchTrigger() {
  function openSearch() {
    // Dispatch Ctrl+K to open the SearchModal
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
  }

  return (
    <button
      onClick={openSearch}
      className="flex items-center gap-3 w-full max-w-md mx-auto lg:mx-0 px-5 py-3.5 bg-white rounded-xl border border-gray-200 text-gray-400 text-sm hover:border-cyan-300 hover:shadow-md transition-all duration-300 text-left"
    >
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Search for automations...
      <span className="ml-auto text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 hidden sm:inline">⌘K</span>
    </button>
  );
}
