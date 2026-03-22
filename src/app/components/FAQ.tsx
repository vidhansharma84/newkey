"use client";

import { useState } from "react";

const faqData = [
  {
    question: "What do I receive after purchase?",
    answer:
      "You get instant digital access to the complete automation workflow files, a step-by-step setup guide, video walkthrough, and all supporting documentation. Everything is delivered digitally — no shipping required.",
  },
  {
    question: "Are these beginner friendly?",
    answer:
      "Absolutely. Each template includes detailed setup instructions and video tutorials. No coding experience is needed — just follow our guides to import and configure your workflows in minutes.",
  },
  {
    question: "Do these work with n8n or Make.com?",
    answer:
      "Yes! We offer templates for both n8n and Make.com. Each product listing clearly specifies the platform. Some popular workflows are available for both.",
  },
  {
    question: "Do I get setup instructions?",
    answer:
      "Every template comes with comprehensive documentation including API key configuration, step-by-step import guides, troubleshooting tips, and video tutorials for complex workflows.",
  },
  {
    question: "Are these one-time purchase products?",
    answer:
      "Yes. All products are one-time purchases with lifetime access. You pay once and receive the template forever, including all future updates at no additional cost.",
  },
  {
    question: "Can I get a refund if it doesn't work for me?",
    answer:
      "We offer a 30-day money-back guarantee. If you're not satisfied with your purchase for any reason, contact our support team and we'll process a full refund.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {faqData.map((item, i) => (
        <div
          key={i}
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
