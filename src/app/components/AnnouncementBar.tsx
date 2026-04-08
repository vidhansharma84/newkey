"use client";

import { useState, useEffect } from "react";

type AnnouncementData = {
  id: string;
  text: string;
  linkText: string | null;
  linkUrl: string | null;
};

export default function AnnouncementBar({ data }: { data?: AnnouncementData | null }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!data) return;
    const dismissed = localStorage.getItem(`newkey-announcement-${data.id}`);
    if (!dismissed) setVisible(true);
  }, [data]);

  function dismiss() {
    if (data) localStorage.setItem(`newkey-announcement-${data.id}`, "1");
    setVisible(false);
  }

  if (!visible || !data) return null;

  return (
    <div className="relative bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 text-white text-center py-2.5 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-slide-left" style={{ animationDuration: "8s" }} />
      <div className="relative flex items-center justify-center gap-2 text-[13px] font-medium tracking-wide">
        <span className="hidden sm:inline text-white/90">{data.text}</span>
        <span className="sm:hidden text-white/90">{data.text.length > 40 ? data.text.slice(0, 40) + "..." : data.text}</span>
        {data.linkText && data.linkUrl && (
          <>
            <span className="text-white/40">|</span>
            <a href={data.linkUrl} className="text-white font-semibold hover:text-cyan-100 transition-colors underline underline-offset-2">
              {data.linkText}
            </a>
          </>
        )}
      </div>
      <button
        onClick={dismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
        aria-label="Dismiss announcement"
      >
        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
