import Link from "next/link";
import CurrencySelector from "./components/CurrencySelector";
import SearchModal from "./components/SearchModal";
import MobileMenu from "./components/MobileMenu";
import AnnouncementBar from "./components/AnnouncementBar";
import FAQ from "./components/FAQ";

/* ─── Decorative Shape Components ─── */
const ShapeTriangle = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none hidden sm:block ${className}`}>
    <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
      <polygon points="20,4 36,36 4,36" />
    </svg>
  </div>
);

const ShapeCircle = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none hidden sm:block ${className}`}>
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5">
      <circle cx="16" cy="16" r="14" />
    </svg>
  </div>
);

const ShapeHalfCircle = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none hidden sm:block ${className}`}>
    <svg width="40" height="24" viewBox="0 0 40 24" fill="currentColor">
      <path d="M0 24 A20 20 0 0 1 40 24 Z" />
    </svg>
  </div>
);

const ShapeDots = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none hidden sm:block ${className}`}>
    <svg width="44" height="44" viewBox="0 0 44 44" fill="currentColor">
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={5 + c * 12} cy={5 + r * 12} r="2.5" />
        ))
      )}
    </svg>
  </div>
);

const ShapePlus = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none hidden sm:block ${className}`}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="12" y1="4" x2="12" y2="20" />
      <line x1="4" y1="12" x2="20" y2="12" />
    </svg>
  </div>
);

const ShapeWavy = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none hidden sm:block ${className}`}>
    <svg width="48" height="16" viewBox="0 0 48 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M2 8 C8 2, 14 14, 20 8 C26 2, 32 14, 38 8 C44 2, 46 8, 46 8" />
    </svg>
  </div>
);

/* ─── Icon Components ─── */
const UserIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 6h18" strokeLinecap="round" />
    <path d="M16 10a4 4 0 0 1-8 0" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ZapIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#06b6d4" strokeWidth={2.5}>
    <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill={filled ? "#f59e0b" : "none"} stroke="#f59e0b" strokeWidth={2}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24" className="text-gray-100">
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── Data ─── */
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Automations", href: "/shop" },
  { label: "Video Automation", href: "/video-automation" },
  { label: "Blog Automation", href: "/blog-automation" },
  { label: "Email Automation", href: "/email-automation" },
  { label: "SEO Tools", href: "/seo-tools" },
  { label: "Contact", href: "/contact" },
];

type Product = {
  title: string;
  salePrice: string;
  regularPrice: string;
  status: "sale" | "sold_out";
  gradient: string;
  category?: string;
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
];

const mostDemandedProducts: Product[] = [
  { title: "100% Automated Trending Video & Multi-Platform Posting System (n8n)", salePrice: "$98.00", regularPrice: "$187.00", status: "sale", gradient: gradients[0], category: "n8n" },
  { title: "AI Blog-to-Social Media Automation Engine (Make.com)", salePrice: "$67.00", regularPrice: "$183.00", status: "sale", gradient: gradients[1], category: "Make.com" },
  { title: "AI Clone Video Generator – Create Talking Head Videos with Your Script in Minutes", salePrice: "$55.00", regularPrice: "$93.99", status: "sale", gradient: gradients[2], category: "Video" },
  { title: "AI Email Automator – Fully Automated Website Scraper + Research Engine + Personalized Email Generator (Make.com)", salePrice: "$53.00", regularPrice: "$103.00", status: "sale", gradient: gradients[3], category: "Make.com" },
  { title: "AI Email Responder Agent (Make.com Automation)", salePrice: "$59.00", regularPrice: "$127.00", status: "sale", gradient: gradients[4], category: "Make.com" },
  { title: "AI Image-to-Video Social Media Automation System (n8n)", salePrice: "$93.00", regularPrice: "$130.00", status: "sold_out", gradient: gradients[5], category: "n8n" },
  { title: "AI Instagram Image Agent – Unlimited Auto-Generated IG Posts (n8n)", salePrice: "$50.00", regularPrice: "$156.00", status: "sold_out", gradient: gradients[6], category: "n8n" },
  { title: "AI Music Generator Agent (Make.com)", salePrice: "$72.00", regularPrice: "$128.00", status: "sale", gradient: gradients[7], category: "Make.com" },
  { title: "AI Parasite SEO System (Medium.com Edition)", salePrice: "$23.19", regularPrice: "$70.99", status: "sale", gradient: gradients[0], category: "SEO" },
  { title: "AI Social Media Management System (n8n)", salePrice: "$23.19", regularPrice: "$97.99", status: "sold_out", gradient: gradients[1], category: "n8n" },
  { title: "AI Social Media Publishing System (Instagram, Youtube)", salePrice: "$57.19", regularPrice: "$110.99", status: "sale", gradient: gradients[2], category: "Social" },
  { title: "AI Text-to-Video Generation Automation System (MAKE.COM)", salePrice: "$63.00", regularPrice: "$127.00", status: "sold_out", gradient: gradients[3], category: "Make.com" },
  { title: "AI Travel Plan Generator (Flight, Resort & Activity Planner)", salePrice: "$23.19", regularPrice: "$67.99", status: "sale", gradient: gradients[4], category: "n8n" },
  { title: "AI UGC Ads Factory – Fully Automated UGC Video Generator (n8n)", salePrice: "$63.00", regularPrice: "$193.00", status: "sold_out", gradient: gradients[5], category: "n8n" },
  { title: "AI Viral Video Machine – 100% Automated Trending Video (Make.com)", salePrice: "$87.00", regularPrice: "$193.00", status: "sold_out", gradient: gradients[6], category: "Make.com" },
  { title: "AI YouTube Comment Intelligence System (Make.com)", salePrice: "$46.00", regularPrice: "$125.00", status: "sale", gradient: gradients[7], category: "Make.com" },
];

const videoAutomationProducts: Product[] = [
  { title: "Faceless Video Automation System — AI Stories, AI Voices, AI Images & Auto-Posting (Hailuo AI Engine) N8n", salePrice: "$79.00", regularPrice: "$195.00", status: "sold_out", gradient: gradients[2] },
  { title: "AI YouTube Comment Intelligence System (Make.com)", salePrice: "$46.00", regularPrice: "$125.00", status: "sale", gradient: gradients[7] },
  { title: "AI Viral Video Machine – 100% Automated Trending Video (Make.com)", salePrice: "$87.00", regularPrice: "$193.00", status: "sold_out", gradient: gradients[6] },
  { title: "AI UGC Ads Factory – Fully Automated UGC Video Generator (n8n)", salePrice: "$63.00", regularPrice: "$193.00", status: "sold_out", gradient: gradients[5] },
  { title: "AI Text-to-Video Generation Automation System (MAKE.COM)", salePrice: "$63.00", regularPrice: "$127.00", status: "sold_out", gradient: gradients[3] },
  { title: "AI Image-to-Video Social Media Automation System (n8n)", salePrice: "$93.00", regularPrice: "$130.00", status: "sold_out", gradient: gradients[0] },
];

const blogAutomationProducts: Product[] = [
  { title: "Blog-to-Social Media Auto-Publisher Automation (N8n)", salePrice: "$83.00", regularPrice: "$177.00", status: "sale", gradient: gradients[1] },
  { title: "Auto Blogger Bot – AI-Powered Blog Automation Tool", salePrice: "$27.19", regularPrice: "$91.99", status: "sale", gradient: gradients[4] },
  { title: "AI-Powered WordPress Content Automation System (n8n)", salePrice: "$87.00", regularPrice: "$123.00", status: "sold_out", gradient: gradients[3] },
  { title: "AI-Powered SEO Seed Keyword Generator (n8n Workflow)", salePrice: "$38.00", regularPrice: "$107.00", status: "sold_out", gradient: gradients[5] },
  { title: "AI-Powered SEO Keyword Research & SERP Intelligence Automation (n8n)", salePrice: "$63.00", regularPrice: "$85.00", status: "sold_out", gradient: gradients[6] },
  { title: "AI Parasite SEO System (Medium.com Edition)", salePrice: "$23.19", regularPrice: "$70.99", status: "sale", gradient: gradients[0] },
];

const emailAutomationProducts: Product[] = [
  { title: "AI Email Automator – Fully Automated Website Scraper + Research Engine + Personalized Email Generator (Make.com)", salePrice: "$53.00", regularPrice: "$103.00", status: "sale", gradient: gradients[3] },
  { title: "AI Email Responder Agent (Make.com Automation)", salePrice: "$59.00", regularPrice: "$127.00", status: "sale", gradient: gradients[4] },
];

const productSections = [
  { label: "Video Automation", href: "/video-automation", products: videoAutomationProducts },
  { label: "Blog Automation", href: "/blog-automation", products: blogAutomationProducts },
  { label: "Email Automation", href: "/email-automation", products: emailAutomationProducts },
];

const categories = [
  { label: "Most Demanded", href: "/shop", icon: "M13 2 3 14h9l-1 8 10-12h-9l1-8z", count: "16 products", colorBg: "bg-cyan-50", colorText: "text-cyan-600", colorBorder: "hover:border-cyan-300", colorIconBg: "bg-gradient-to-br from-cyan-500 to-blue-600", colorShadow: "shadow-cyan-500/20" },
  { label: "Video Automation", href: "/video-automation", icon: "M23 7l-7 5 7 5V7zM16 4H3a2 2 0 00-2 2v12a2 2 0 002 2h13a2 2 0 002-2V6a2 2 0 00-2-2z", count: "6 products", colorBg: "bg-orange-50", colorText: "text-orange-600", colorBorder: "hover:border-orange-300", colorIconBg: "bg-gradient-to-br from-orange-400 to-rose-500", colorShadow: "shadow-orange-500/20" },
  { label: "Blog Automation", href: "/blog-automation", icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8", count: "6 products", colorBg: "bg-pink-50", colorText: "text-pink-600", colorBorder: "hover:border-pink-300", colorIconBg: "bg-gradient-to-br from-pink-400 to-rose-500", colorShadow: "shadow-pink-500/20" },
  { label: "Email Automation", href: "/email-automation", icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6", count: "2 products", colorBg: "bg-green-50", colorText: "text-green-600", colorBorder: "hover:border-green-300", colorIconBg: "bg-gradient-to-br from-emerald-400 to-green-600", colorShadow: "shadow-green-500/20" },
  { label: "SEO Automation", href: "/seo-tools", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", count: "Coming soon", colorBg: "bg-blue-50", colorText: "text-blue-600", colorBorder: "hover:border-blue-300", colorIconBg: "bg-gradient-to-br from-blue-500 to-indigo-600", colorShadow: "shadow-blue-500/20" },
  { label: "Social Media", href: "/social-media", icon: "M18 8A3 3 0 1018 2a3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98", count: "Coming soon", colorBg: "bg-purple-50", colorText: "text-purple-600", colorBorder: "hover:border-purple-300", colorIconBg: "bg-gradient-to-br from-purple-500 to-violet-600", colorShadow: "shadow-purple-500/20" },
];

const categoryPillColors: Record<string, string> = {
  "n8n": "bg-cyan-50 text-cyan-600",
  "Make.com": "bg-orange-50 text-orange-600",
  "Video": "bg-rose-50 text-rose-600",
  "Social": "bg-purple-50 text-purple-600",
  "SEO": "bg-blue-50 text-blue-600",
};

const transformFeatures = [
  {
    title: "Ready to Deploy",
    description: "Import workflows in minutes. No coding needed — just add your API keys and go.",
    icon: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
    iconBg: "bg-gradient-to-br from-cyan-500 to-blue-600",
    iconShadow: "shadow-cyan-500/25",
  },
  {
    title: "Built for Scale",
    description: "Designed for creators, agencies, and businesses that need reliable automation at scale.",
    icon: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
    iconBg: "bg-gradient-to-br from-orange-400 to-rose-500",
    iconShadow: "shadow-orange-500/25",
  },
  {
    title: "Easy Integration",
    description: "Works seamlessly with n8n, Make.com, OpenAI, Airtable, HeyGen, and 100+ tools.",
    icon: "M9 17H5a2 2 0 01-2-2V5a2 2 0 012-2h4m6 16h4a2 2 0 002-2V5a2 2 0 00-2-2h-4 M12 1v22",
    iconBg: "bg-gradient-to-br from-emerald-400 to-green-600",
    iconShadow: "shadow-green-500/25",
  },
  {
    title: "Lifetime Updates",
    description: "Templates evolve with platforms. Every update is free — no subscription needed.",
    icon: "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
    iconBg: "bg-gradient-to-br from-purple-500 to-violet-600",
    iconShadow: "shadow-purple-500/25",
  },
];

const testimonials = [
  { name: "Sarah Chen", role: "Content Creator", initials: "SC", rating: 5, quote: "Cut my video posting time from 3 hours to 15 minutes. This is a game-changer for solo creators.", avatarBg: "from-cyan-500 to-blue-600" },
  { name: "Marcus Webb", role: "Marketing Manager, TechFlow", initials: "MW", rating: 5, quote: "ROI in the first week. Our lead gen is now completely automated and brings in 50+ qualified leads daily.", avatarBg: "from-orange-400 to-rose-500" },
  { name: "Priya Sharma", role: "Agency Owner", initials: "PS", rating: 5, quote: "We use these templates for all our clients. Saved us thousands in development costs.", avatarBg: "from-pink-500 to-rose-600" },
  { name: "James Liu", role: "Startup Founder", initials: "JL", rating: 5, quote: "As a non-technical founder, these automations let me compete with teams 10x my size.", avatarBg: "from-blue-500 to-indigo-600" },
  { name: "Elena Rodriguez", role: "Freelance Marketer", initials: "ER", rating: 5, quote: "The content repurposing engine alone pays for itself every single month.", avatarBg: "from-purple-500 to-violet-600" },
  { name: "David Kim", role: "E-commerce Owner", initials: "DK", rating: 5, quote: "Setup was incredibly easy. Had my first automation running in under 10 minutes.", avatarBg: "from-emerald-400 to-green-600" },
];

const footerLinks = {
  products: [
    { label: "All Automations", href: "/shop" },
    { label: "Video Automation", href: "/video-automation" },
    { label: "Blog Automation", href: "/blog-automation" },
    { label: "Email Automation", href: "/email-automation" },
    { label: "SEO Tools", href: "/seo-tools" },
    { label: "Social Media", href: "/social-media" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Affiliate Program", href: "/affiliates" },
    { label: "Contact Support", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refunds" },
    { label: "License Agreement", href: "/license" },
  ],
};

/* ─── Product Card Component ─── */
function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const isSoldOut = product.status === "sold_out";
  const discountPercent = Math.round(
    (1 - parseFloat(product.salePrice.replace("$", "")) / parseFloat(product.regularPrice.replace("$", ""))) * 100
  );
  const downloads = Math.floor(parseFloat(product.salePrice.replace("$", "")) * 1.7 + 47);
  const pillColor = product.category ? (categoryPillColors[product.category] || "bg-gray-50 text-gray-600") : "";

  return (
    <div className={`group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-2 animate-scale-in stagger-${(index % 8) + 1}`}>
      {/* Image Area */}
      <Link href="/shop" className="block relative aspect-[4/3] overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`}>
          {/* Shimmer */}
          <div className="absolute inset-0 animate-shimmer" />

          {/* Decorative mesh */}
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />

          {/* Floating elements */}
          <div className="absolute top-4 right-4 w-20 h-20 border border-white/20 rounded-full group-hover:scale-125 transition-transform duration-700" />
          <div className="absolute top-8 right-8 w-10 h-10 border border-white/15 rounded-full group-hover:scale-150 transition-transform duration-700 delay-100" />
          <div className="absolute bottom-6 left-5 w-14 h-14 border border-white/10 rounded-2xl rotate-12 group-hover:rotate-45 transition-transform duration-700" />
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-ping-slow" />

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-white/25 transition-all duration-500 shadow-lg shadow-black/10">
              <ZapIcon size={24} />
            </div>
          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/15 to-transparent" />
        </div>

        {/* Status Badge */}
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide uppercase backdrop-blur-md z-10 ${
            isSoldOut
              ? "bg-black/60 text-white border border-white/10"
              : "bg-white/90 text-emerald-600 shadow-sm"
          }`}
        >
          {isSoldOut ? "Sold out" : "Sale"}
        </span>

        {/* Discount Badge */}
        {!isSoldOut && (
          <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-red-500 text-white text-[10px] font-bold z-10">
            {discountPercent}% OFF
          </span>
        )}

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center z-10">
          <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 px-5 py-2.5 bg-white rounded-xl text-sm font-semibold text-gray-900 shadow-xl">
            Quick View
          </span>
        </div>
      </Link>

      {/* Info Section */}
      <div className="p-4 space-y-2.5">
        {/* Category Pill */}
        {product.category && (
          <span className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${pillColor}`}>
            {product.category}
          </span>
        )}

        {/* Title */}
        <Link href="/shop">
          <h3 className="text-[13px] font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-cyan-600 transition-colors duration-300 min-h-[2.25rem]">
            {product.title}
          </h3>
        </Link>

        {/* Author Row */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <span className="text-[7px] font-bold text-white">N</span>
          </div>
          <span className="text-[11px] text-gray-400">Newkey.ai</span>
          {product.category && (
            <>
              <span className="text-gray-200">·</span>
              <span className="text-[10px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">{product.category}</span>
            </>
          )}
        </div>

        {/* Rating Row */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} filled />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-gray-700">4.8</span>
          <span className="text-gray-200">·</span>
          <div className="flex items-center gap-0.5 text-[11px] text-gray-400">
            <DownloadIcon />
            {downloads}
          </div>
        </div>

        {/* Price Row */}
        <div className="flex items-baseline gap-2 pt-0.5">
          <span className="text-base font-bold text-gray-900">{product.salePrice}</span>
          <span className="text-xs text-gray-400 line-through">{product.regularPrice}</span>
        </div>

        {/* Add to Cart */}
        <Link
          href="/shop"
          className={`group/btn relative flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 overflow-hidden ${
            isSoldOut
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/30"
          }`}
        >
          {!isSoldOut && (
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
          )}
          <span className="relative">{isSoldOut ? "Sold Out" : "Add to Cart"}</span>
        </Link>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen font-[family-name:var(--font-inter)]">
      {/* ── Announcement Bar ── */}
      <AnnouncementBar />

      {/* ── Navigation ── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-[90px] px-6 sm:px-10 lg:px-16">
          <Link href="/" className="shrink-0 flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="5" />
                <path d="M12 13v8" />
                <path d="M9 18h6" />
                <path d="M10 21h4" />
              </svg>
            </div>
            <span className="text-xl font-bold font-[family-name:var(--font-space-grotesk)] text-gray-900">
              Newkey<span className="text-cyan-500">.ai</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[14px] font-medium text-gray-500 hover:text-cyan-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <div className="hidden sm:block">
              <CurrencySelector />
            </div>
            <SearchModal />
            <button className="hidden sm:flex text-gray-400 hover:text-gray-900 transition-colors">
              <UserIcon />
            </button>
            <button className="text-gray-400 hover:text-gray-900 transition-colors">
              <CartIcon />
            </button>
            <MobileMenu />
          </div>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-cyan-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-pink-100/15 rounded-full blur-3xl pointer-events-none" />

        {/* Decorative shapes */}
        <ShapeTriangle className="text-yellow-400 top-24 right-[12%] animate-float-rotate opacity-60" />
        <ShapeHalfCircle className="text-pink-300 top-44 -left-3 rotate-90 animate-wiggle opacity-50" />
        <ShapeDots className="text-blue-300/50 bottom-28 left-[8%] animate-drift" />
        <ShapePlus className="text-green-400 top-36 left-[22%] animate-float opacity-40" />
        <ShapeCircle className="text-cyan-300 bottom-20 right-[15%] animate-float-delayed opacity-40" />
        <ShapeWavy className="text-orange-300 top-16 left-[45%] animate-float-slow opacity-40" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <div className="space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-100 text-[13px] font-medium animate-fade-up">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                Plug-and-Play AI Automation Systems
              </div>

              <h1 className="animate-fade-up delay-100">
                <span className="block text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-[family-name:var(--font-space-grotesk)] font-bold leading-[1.08] tracking-tight text-gray-900">
                  Find Your Best
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-[family-name:var(--font-space-grotesk)] font-bold leading-[1.08] tracking-tight text-gray-900 mt-1">
                  AI Automation
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-[family-name:var(--font-space-grotesk)] font-bold leading-[1.08] tracking-tight bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 animate-gradient-text mt-1">
                  Templates
                </span>
              </h1>

              <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-up delay-200">
                Pre-built automation systems for n8n, Make.com, video generation, social media, and more. Download, import, and launch in minutes.
              </p>

              {/* Hero Search Bar */}
              <div className="animate-fade-up delay-200">
                <Link
                  href="/shop"
                  className="flex items-center gap-3 w-full max-w-md mx-auto lg:mx-0 px-5 py-3.5 bg-white rounded-xl border border-gray-200 text-gray-400 text-sm hover:border-cyan-300 hover:shadow-md transition-all duration-300"
                >
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Search for automations...
                  <span className="ml-auto text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 hidden sm:inline">⌘K</span>
                </Link>
              </div>

              {/* Trust points */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-center lg:justify-start text-sm text-gray-400 animate-fade-up delay-300">
                {["Instant Download", "Setup Guide Included", "Lifetime Access"].map((text) => (
                  <div key={text} className="flex items-center gap-1.5">
                    <CheckIcon />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Dashboard Visual */}
            <div className="relative flex items-center justify-center animate-fade-up delay-200">
              {/* Floating decorative shapes around dashboard */}
              <ShapeTriangle className="!hidden lg:!block text-yellow-400 -top-6 -right-2 animate-float opacity-70 rotate-12" />
              <ShapeHalfCircle className="!hidden lg:!block text-pink-400 -bottom-4 -left-6 animate-wiggle opacity-60 -rotate-45" />
              <ShapeDots className="!hidden lg:!block text-blue-400/40 top-8 -left-10 animate-drift" />

              <div className="relative w-full max-w-lg mx-auto">
                {/* Main Dashboard Card */}
                <div className="relative bg-white rounded-2xl shadow-2xl shadow-gray-300/30 border border-gray-100/80 overflow-hidden">
                  {/* Window Chrome */}
                  <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 bg-gradient-to-r from-gray-50/80 to-cyan-50/30">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="flex items-center gap-4 text-[11px] font-medium text-gray-400">
                        <span className="text-cyan-600 font-semibold">Workflows</span>
                        <span>Analytics</span>
                        <span>Settings</span>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Content */}
                  <div className="p-5 space-y-4">
                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Active", value: "127", sub: "workflows", accent: "text-cyan-600" },
                        { label: "Processed", value: "14.2k", sub: "this month", accent: "text-blue-600" },
                        { label: "Saved", value: "340+", sub: "hours", accent: "text-emerald-600" },
                      ].map((s) => (
                        <div key={s.label} className="p-3 rounded-xl bg-gradient-to-br from-gray-50 to-cyan-50/30 border border-gray-100">
                          <p className="text-xs text-gray-400 mb-1">{s.label}</p>
                          <p className={`text-lg font-bold font-[family-name:var(--font-space-grotesk)] ${s.accent}`}>{s.value}</p>
                          <p className="text-[10px] text-gray-400">{s.sub}</p>
                        </div>
                      ))}
                    </div>

                    {/* Workflow Nodes */}
                    <div className="space-y-2.5">
                      {[
                        { num: "01", label: "Trigger: New Content", sub: "Google Sheets", color: "bg-gradient-to-r from-cyan-500 to-cyan-600" },
                        { num: "02", label: "Process: AI Generation", sub: "GPT-4o / Claude", color: "bg-gradient-to-r from-blue-500 to-blue-600" },
                        { num: "03", label: "Output: Multi-Platform", sub: "YouTube, LinkedIn, X", color: "bg-gradient-to-r from-teal-500 to-cyan-600" },
                      ].map((node, i) => (
                        <div key={node.num}>
                          <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100 hover:border-cyan-200/50 hover:shadow-sm transition-all duration-300">
                            <div className={`w-8 h-8 rounded-lg ${node.color} flex items-center justify-center text-white shadow-md`}>
                              <span className="text-[10px] font-bold">{node.num}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-gray-800">{node.label}</p>
                              <p className="text-[10px] text-gray-400">{node.sub}</p>
                            </div>
                            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-sm shadow-cyan-500/50" />
                          </div>
                          {i < 2 && (
                            <div className="flex justify-start pl-7 py-0.5">
                              <div className="w-px h-4 bg-gradient-to-b from-cyan-200 to-transparent" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-sm shadow-green-500/50" />
                        <span className="text-[11px] font-semibold text-green-700">All systems operational</span>
                      </div>
                      <span className="text-[10px] text-green-500 font-mono bg-green-100 px-2 py-0.5 rounded-md">3 nodes</span>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-3 -right-3 px-3 py-1.5 bg-gradient-to-r from-orange-400 to-rose-500 text-white text-[11px] font-bold rounded-lg shadow-xl shadow-orange-500/30 animate-float z-10">
                  50% OFF
                </div>
                <div className="absolute -bottom-3 -left-3 px-3 py-1.5 bg-white rounded-lg shadow-xl border border-gray-100 flex items-center gap-1.5 animate-float-delayed z-10">
                  <div className="flex -space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} filled />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">4.9</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Categories ── */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        {/* Decorative shapes */}
        <ShapeHalfCircle className="text-orange-300/40 -right-4 top-1/3 rotate-180 animate-wiggle" />
        <ShapePlus className="text-purple-300 left-8 bottom-16 animate-float-delayed opacity-40" />
        <ShapeWavy className="text-cyan-300 right-[20%] top-12 animate-float-slow opacity-30" />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-12 animate-fade-up">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-600 uppercase tracking-wider">
              <ShapeWavy className="!static !inline-block !pointer-events-auto !hidden sm:!hidden text-cyan-400" />
              Categories
            </span>
            <h2 className="text-2xl sm:text-3xl font-[family-name:var(--font-space-grotesk)] font-bold text-gray-900 tracking-tight mt-1">
              Browse by Category
            </h2>
            <p className="mt-2 text-gray-500 text-sm">
              Find the perfect automation for your workflow
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.label}
                href={cat.href}
                className={`group relative flex flex-col items-center gap-3 p-6 rounded-2xl border border-gray-100 bg-white ${cat.colorBorder} hover:shadow-lg transition-all duration-500 hover:-translate-y-1 animate-scale-in stagger-${i + 1}`}
              >
                <div className="relative">
                  <div className={`absolute inset-0 ${cat.colorBg} rounded-xl blur-xl scale-0 group-hover:scale-150 transition-transform duration-500`} />
                  <div className={`relative w-12 h-12 rounded-xl ${cat.colorIconBg} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-md ${cat.colorShadow}`}>
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8}>
                      <path d={cat.icon} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="text-center">
                  <p className={`text-sm font-semibold text-gray-900 group-hover:${cat.colorText.replace("bg-", "")} transition-colors duration-300`}>{cat.label}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{cat.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Most Demanded Automation ── */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-end justify-between gap-4 mb-10 animate-fade-up">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-600 uppercase tracking-wider">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                Best Sellers
              </span>
              <h2 className="text-2xl sm:text-3xl font-[family-name:var(--font-space-grotesk)] font-bold text-gray-900 tracking-tight mt-1">
                Most Demanded Automation
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:text-cyan-700 transition-colors shrink-0"
            >
              View all
              <span className="group-hover:translate-x-1 transition-transform">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
            {mostDemandedProducts.map((product, i) => (
              <ProductCard key={product.title} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="relative bg-gradient-to-r from-cyan-500 via-cyan-500 to-teal-500 rounded-3xl overflow-hidden px-8 sm:px-12 lg:px-16 py-14">
            {/* Decorative shapes inside */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute top-6 right-16 w-16 h-16 border-2 border-white/15 rounded-full animate-spin-slow" style={{ animationDuration: "25s" }} />
              <div className="absolute bottom-8 left-12 w-10 h-10 border-2 border-white/10 rounded-lg rotate-45 animate-float" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
              <div className="absolute top-4 left-[30%] opacity-20">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="white"><polygon points="15,3 27,27 3,27" /></svg>
              </div>
              <div className="absolute bottom-6 right-[25%] opacity-15">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="4" x2="12" y2="20" /><line x1="4" y1="12" x2="20" y2="12" /></svg>
              </div>
            </div>

            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
              {[
                { value: "30+", label: "Premium Templates" },
                { value: "500+", label: "Happy Downloads" },
                { value: "24/7", label: "Support Available" },
                { value: "100%", label: "Satisfaction Rate" },
              ].map((stat, i) => (
                <div key={stat.label} className={`animate-fade-up stagger-${i + 1}`}>
                  <p className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-space-grotesk)] mb-1">{stat.value}</p>
                  <p className="text-sm text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Product Collection Sections ── */}
      {productSections.map((section, sectionIdx) => (
        <section
          key={section.label}
          className={`py-16 lg:py-20 ${sectionIdx % 2 === 0 ? "bg-gray-50/50" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
            <div className="flex items-end justify-between gap-4 mb-10 animate-fade-up">
              <div>
                <h2 className="text-2xl sm:text-3xl font-[family-name:var(--font-space-grotesk)] font-bold text-gray-900 tracking-tight">
                  {section.label}
                </h2>
              </div>
              <Link
                href={section.href}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:text-cyan-700 transition-colors shrink-0"
              >
                View all
                <span className="group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
              {section.products.map((product, i) => (
                <ProductCard key={product.title} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ── Transform Your Experience ── */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyan-50/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-50/20 rounded-full blur-3xl translate-x-1/3 pointer-events-none" />

        {/* Decorative shapes */}
        <ShapeDots className="text-pink-300/40 right-8 top-24 animate-drift" />
        <ShapeTriangle className="text-orange-300 left-12 bottom-20 animate-float-rotate opacity-40" />
        <ShapePlus className="text-cyan-300 right-[25%] bottom-12 animate-float opacity-30" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — Visual Composition */}
            <div className="relative animate-fade-up">
              <div className="relative max-w-md mx-auto">
                {/* Blob-shaped gradient background */}
                <div className="relative blob-shape w-full aspect-square bg-gradient-to-br from-cyan-100 via-blue-50 to-purple-50">
                  {/* Inner feature cards */}
                  <div className="absolute inset-0 flex items-center justify-center p-16">
                    <div className="w-full space-y-3">
                      {[
                        { icon: "M13 2 3 14h9l-1 8 10-12h-9l1-8z", label: "Instant Deploy", sub: "Import & launch in minutes", color: "from-cyan-500 to-blue-600" },
                        { icon: "M23 7l-7 5 7 5V7z", label: "Video Automation", sub: "AI-powered content creation", color: "from-orange-400 to-rose-500" },
                        { icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4", label: "Email Systems", sub: "Automated outreach engines", color: "from-emerald-400 to-green-600" },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-3 p-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-white">
                          <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-md`}>
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                              <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-800">{item.label}</p>
                            <p className="text-[10px] text-gray-400">{item.sub}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating decorative elements around blob */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-2xl rotate-12 animate-float opacity-70" />
                <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full animate-wiggle opacity-60" />
                <div className="absolute top-1/4 -left-6 w-4 h-4 bg-cyan-400 rounded-full animate-ping-slow" />
                <div className="absolute bottom-1/4 -right-4 w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
              </div>
            </div>

            {/* Right — Content */}
            <div className="animate-fade-up delay-200">
              <span className="text-[11px] font-semibold text-cyan-600 uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-2xl sm:text-3xl font-[family-name:var(--font-space-grotesk)] font-bold text-gray-900 tracking-tight mt-1">
                Transform Your Workflow Experience
              </h2>
              <p className="mt-3 text-gray-500 text-sm leading-relaxed">
                Built for creators, agencies, and businesses that need reliable, scalable automation without the complexity.
              </p>

              <div className="space-y-5 mt-8">
                {transformFeatures.map((feature, i) => (
                  <div key={feature.title} className={`flex gap-4 animate-fade-up stagger-${i + 1}`}>
                    <div className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center shrink-0 shadow-lg ${feature.iconShadow}`}>
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8}>
                        <path d={feature.icon} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50/50 to-white relative overflow-hidden">
        {/* Decorative shapes */}
        <ShapeCircle className="text-purple-300/40 right-8 top-20 animate-float-delayed" />
        <ShapeHalfCircle className="text-cyan-300/30 left-0 bottom-1/3 rotate-90 animate-float-slow" />
        <div className="absolute top-12 left-[15%] w-2 h-2 bg-orange-300 rounded-full animate-ping-slow pointer-events-none" />
        <div className="absolute bottom-16 right-[20%] w-2.5 h-2.5 bg-pink-300 rounded-full animate-pulse pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14 animate-fade-up">
            <span className="text-[11px] font-semibold text-cyan-600 uppercase tracking-wider">Testimonials</span>
            <h2 className="text-2xl sm:text-3xl font-[family-name:var(--font-space-grotesk)] font-bold text-gray-900 tracking-tight mt-1">
              Trusted by 500+ Creators
            </h2>
            <p className="mt-3 text-gray-500 text-sm">
              See what our customers are building with Newkey.ai templates.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1 animate-scale-in stagger-${i + 1}`}
              >
                <div className="absolute top-5 right-5 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                  <QuoteIcon />
                </div>

                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <StarIcon key={j} filled={j < t.rating} />
                  ))}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed mb-5 relative z-10">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-white text-[11px] font-bold shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-50/20 rounded-full blur-3xl pointer-events-none" />
        <ShapePlus className="text-cyan-300/30 right-[10%] top-16 animate-float" />
        <ShapeCircle className="text-pink-200/30 left-8 bottom-20 animate-float-delayed" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-12 animate-fade-up">
            <span className="text-[11px] font-semibold text-cyan-600 uppercase tracking-wider">FAQ</span>
            <h2 className="text-2xl sm:text-3xl font-[family-name:var(--font-space-grotesk)] font-bold text-gray-900 tracking-tight mt-1">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-gray-500 text-sm">
              Everything you need to know about our automation templates.
            </p>
          </div>
          <FAQ />
        </div>
      </section>

      {/* ── Newsletter / CTA ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-blue-950 rounded-3xl overflow-hidden px-8 sm:px-12 lg:px-16 py-16 text-center">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/3 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
              {/* Colored decorative shapes */}
              <div className="absolute top-8 right-12 w-16 h-16 border-2 border-cyan-500/15 rounded-full animate-spin-slow" style={{ animationDuration: "25s" }} />
              <div className="absolute bottom-10 left-10 w-8 h-8 border-2 border-pink-500/15 rounded-lg rotate-45 animate-float" />
              <div className="absolute top-12 left-16 opacity-20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#fbbf24"><polygon points="12,2 22,22 2,22" /></svg>
              </div>
              <div className="absolute bottom-8 right-20 opacity-15">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round"><line x1="10" y1="2" x2="10" y2="18" /><line x1="2" y1="10" x2="18" y2="10" /></svg>
              </div>
              <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
            </div>

            <div className="relative max-w-lg mx-auto space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/20 text-cyan-400 text-[11px] font-semibold uppercase tracking-wider mx-auto">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Stay Updated
              </div>
              <h2 className="text-2xl sm:text-3xl font-[family-name:var(--font-space-grotesk)] font-bold text-white">
                Get New Automation Drops
              </h2>
              <p className="text-gray-400 text-sm">
                Join our list for new product launches, exclusive discounts, and automation tips.
              </p>
              <div className="flex gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 px-4 py-3.5 rounded-xl bg-white/10 border border-white/10 text-sm text-white placeholder:text-gray-500 outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 focus:bg-white/15 transition-all duration-300"
                />
                <button className="group/sub relative shrink-0 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/25 transition-all duration-300 overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/sub:translate-x-full transition-transform duration-700" />
                  <span className="relative">Subscribe</span>
                </button>
              </div>
              <p className="text-[11px] text-gray-500">No spam. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-100 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="5" />
                    <path d="M12 13v8" />
                    <path d="M9 18h6" />
                    <path d="M10 21h4" />
                  </svg>
                </div>
                <span className="text-lg font-bold font-[family-name:var(--font-space-grotesk)] text-gray-900">
                  Newkey<span className="text-cyan-500">.ai</span>
                </span>
              </Link>
              <p className="text-sm text-gray-500 leading-relaxed">
                Premium AI automation templates for creators, agencies, and businesses.
              </p>
              <div className="flex items-center gap-2 pt-1">
                {[
                  { label: "Twitter", path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
                  { label: "YouTube", path: "M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.4 19.6C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 001.94-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" },
                  { label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-cyan-50 hover:text-cyan-600 transition-colors"
                  >
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} className="text-gray-500">
                      <path d={social.path} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Products</h4>
              <ul className="space-y-2.5">
                {footerLinks.products.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2.5">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2.5">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-400">&copy; 2026 Newkey.ai. All rights reserved.</p>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              Premium AI Automation Templates
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
