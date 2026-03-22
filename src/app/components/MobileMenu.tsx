"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Automations", href: "/shop" },
  { label: "Video Automation", href: "/video-automation" },
  { label: "Blog Automation", href: "/blog-automation" },
  { label: "Email Automation", href: "/email-automation" },
  { label: "SEO Tools", href: "/seo-tools" },
  { label: "Contact", href: "/contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const handler = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
      };
      document.addEventListener("keydown", handler);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", handler);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [open, close]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
        aria-label="Open menu"
      >
        <span className="block w-5 h-0.5 bg-gray-700 rounded-full" />
        <span className="block w-5 h-0.5 bg-gray-700 rounded-full" />
        <span className="block w-3.5 h-0.5 bg-gray-700 rounded-full self-start ml-[5px]" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[90]">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm search-backdrop-enter"
            onClick={close}
          />

          <div className="absolute top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white shadow-2xl animate-slide-in-right flex flex-col">
            <div className="flex items-center justify-between px-6 h-[72px] border-b border-gray-100">
              <span className="text-sm font-semibold text-gray-900">Menu</span>
              <button
                onClick={close}
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Close menu"
              >
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={close}
                  className="flex items-center px-6 py-3.5 text-[15px] font-medium text-gray-700 hover:bg-cyan-50 hover:text-cyan-600 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="p-6 border-t border-gray-100">
              <Link
                href="/shop"
                onClick={close}
                className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/25 transition-all"
              >
                Shop Automations
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
