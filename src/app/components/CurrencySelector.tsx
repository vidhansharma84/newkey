"use client";

import { useState, useRef, useEffect } from "react";

const currencies = [
  { code: "USD", flag: "\u{1F1FA}\u{1F1F8}", name: "US Dollar" },
  { code: "EUR", flag: "\u{1F1EA}\u{1F1FA}", name: "Euro" },
  { code: "GBP", flag: "\u{1F1EC}\u{1F1E7}", name: "British Pound" },
  { code: "INR", flag: "\u{1F1EE}\u{1F1F3}", name: "Indian Rupee" },
  { code: "CAD", flag: "\u{1F1E8}\u{1F1E6}", name: "Canadian Dollar" },
  { code: "AUD", flag: "\u{1F1E6}\u{1F1FA}", name: "Australian Dollar" },
  { code: "JPY", flag: "\u{1F1EF}\u{1F1F5}", name: "Japanese Yen" },
  { code: "CNY", flag: "\u{1F1E8}\u{1F1F3}", name: "Chinese Yuan" },
  { code: "AED", flag: "\u{1F1E6}\u{1F1EA}", name: "UAE Dirham" },
  { code: "SAR", flag: "\u{1F1F8}\u{1F1E6}", name: "Saudi Riyal" },
  { code: "SGD", flag: "\u{1F1F8}\u{1F1EC}", name: "Singapore Dollar" },
  { code: "CHF", flag: "\u{1F1E8}\u{1F1ED}", name: "Swiss Franc" },
  { code: "MYR", flag: "\u{1F1F2}\u{1F1FE}", name: "Malaysian Ringgit" },
  { code: "BRL", flag: "\u{1F1E7}\u{1F1F7}", name: "Brazilian Real" },
  { code: "KRW", flag: "\u{1F1F0}\u{1F1F7}", name: "South Korean Won" },
  { code: "SEK", flag: "\u{1F1F8}\u{1F1EA}", name: "Swedish Krona" },
  { code: "NZD", flag: "\u{1F1F3}\u{1F1FF}", name: "New Zealand Dollar" },
  { code: "PKR", flag: "\u{1F1F5}\u{1F1F0}", name: "Pakistani Rupee" },
  { code: "ZAR", flag: "\u{1F1FF}\u{1F1E6}", name: "South African Rand" },
  { code: "MXN", flag: "\u{1F1F2}\u{1F1FD}", name: "Mexican Peso" },
];

export default function CurrencySelector() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(currencies[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative hidden sm:block">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <span className="text-base">{selected.flag}</span>
        <span className="font-medium">{selected.code}</span>
        <svg
          width="14"
          height="14"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 max-h-72 overflow-y-auto rounded-xl bg-white shadow-xl border border-gray-100 py-1 z-50">
          {currencies.map((currency) => (
            <button
              key={currency.code}
              onClick={() => {
                setSelected(currency);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                selected.code === currency.code
                  ? "bg-cyan-50 text-cyan-700 font-semibold"
                  : "text-gray-700"
              }`}
            >
              <span className="text-base">{currency.flag}</span>
              <span className="font-medium">{currency.code}</span>
              <span className="text-gray-400 text-xs ml-auto">{currency.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
