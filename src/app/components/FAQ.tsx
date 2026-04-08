"use client";

import { useState } from "react";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export default function FAQ({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map((item, i) => (
        <div
          key={item.id}
          className={`rounded-2xl border transition-all duration-200 ${
            openIndex === i
              ? "border-cyan-200 bg-white shadow-sm shadow-cyan-500/5"
              : "border-gray-100 bg-gray-50/50 hover:border-cyan-200"
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left"
          >
            <span className="text-[15px] font-semibold text-gray-900 pr-4">
              {item.question}
            </span>
            <svg
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              className={`shrink-0 transition-transform duration-200 ${
                openIndex === i ? "rotate-180 text-cyan-500" : "text-gray-400"
              }`}
            >
              <path
                d="m6 9 6 6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {openIndex === i && (
            <div className="px-6 pb-5 -mt-1">
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
