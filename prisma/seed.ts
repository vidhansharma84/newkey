import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcryptjs";

const dbUrl = new URL(process.env.DATABASE_URL!.replace(/^mysql:/, "mariadb:"));
const adapter = new PrismaMariaDb({
  host: dbUrl.hostname,
  port: Number(dbUrl.port) || 3306,
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.slice(1),
});
const prisma = new PrismaClient({ adapter });

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function parsePrice(price: string): number {
  return parseFloat(price.replace("$", ""));
}

async function main() {
  console.log("🌱 Seeding database...");

  // ─── Admin User ───
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@newkey.ai" },
    update: {},
    create: {
      email: "admin@newkey.ai",
      name: "Admin",
      passwordHash: adminPassword,
      role: "ADMIN",
      emailVerified: true,
    },
  });
  console.log(`✅ Admin user: ${admin.email}`);

  // ─── Categories ───
  const categoriesData = [
    { name: "Most Demanded", slug: "most-demanded", icon: "M13 2 3 14h9l-1 8 10-12h-9l1-8z", colorBg: "bg-cyan-50", colorText: "text-cyan-600", colorBorder: "hover:border-cyan-300", colorIconBg: "bg-gradient-to-br from-cyan-500 to-blue-600", colorShadow: "shadow-cyan-500/20", sortOrder: 0 },
    { name: "Video Automation", slug: "video-automation", icon: "M23 7l-7 5 7 5V7zM16 4H3a2 2 0 00-2 2v12a2 2 0 002 2h13a2 2 0 002-2V6a2 2 0 00-2-2z", colorBg: "bg-orange-50", colorText: "text-orange-600", colorBorder: "hover:border-orange-300", colorIconBg: "bg-gradient-to-br from-orange-400 to-rose-500", colorShadow: "shadow-orange-500/20", sortOrder: 1 },
    { name: "Blog Automation", slug: "blog-automation", icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8", colorBg: "bg-pink-50", colorText: "text-pink-600", colorBorder: "hover:border-pink-300", colorIconBg: "bg-gradient-to-br from-pink-400 to-rose-500", colorShadow: "shadow-pink-500/20", sortOrder: 2 },
    { name: "Email Automation", slug: "email-automation", icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6", colorBg: "bg-green-50", colorText: "text-green-600", colorBorder: "hover:border-green-300", colorIconBg: "bg-gradient-to-br from-emerald-400 to-green-600", colorShadow: "shadow-green-500/20", sortOrder: 3 },
    { name: "SEO Automation", slug: "seo-tools", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", colorBg: "bg-blue-50", colorText: "text-blue-600", colorBorder: "hover:border-blue-300", colorIconBg: "bg-gradient-to-br from-blue-500 to-indigo-600", colorShadow: "shadow-blue-500/20", sortOrder: 4 },
    { name: "Social Media", slug: "social-media", icon: "M18 8A3 3 0 1018 2a3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98", colorBg: "bg-purple-50", colorText: "text-purple-600", colorBorder: "hover:border-purple-300", colorIconBg: "bg-gradient-to-br from-purple-500 to-violet-600", colorShadow: "shadow-purple-500/20", sortOrder: 5 },
  ];

  const categoryMap: Record<string, string> = {};
  for (const cat of categoriesData) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoryMap[cat.name] = created.id;
    categoryMap[cat.slug] = created.id;
  }
  console.log(`✅ ${categoriesData.length} categories`);

  // ─── Products ───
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

  // Products from page.tsx — mostDemandedProducts (these are the featured/most demanded)
  const mostDemandedProducts = [
    { title: "100% Automated Trending Video & Multi-Platform Posting System (n8n)", salePrice: "$98.00", regularPrice: "$187.00", status: "SALE" as const, gradient: gradients[0], platform: "n8n", categorySlug: "video-automation", badge: "Best Seller", isFeatured: true },
    { title: "AI Blog-to-Social Media Automation Engine (Make.com)", salePrice: "$67.00", regularPrice: "$183.00", status: "SALE" as const, gradient: gradients[1], platform: "Make.com", categorySlug: "blog-automation", badge: "Popular", isFeatured: true },
    { title: "AI Clone Video Generator – Create Talking Head Videos with Your Script in Minutes", salePrice: "$55.00", regularPrice: "$93.99", status: "SALE" as const, gradient: gradients[2], platform: "Video", categorySlug: "video-automation", badge: "New", isFeatured: true },
    { title: "AI Email Automator – Fully Automated Website Scraper + Research Engine + Personalized Email Generator (Make.com)", salePrice: "$53.00", regularPrice: "$103.00", status: "SALE" as const, gradient: gradients[3], platform: "Make.com", categorySlug: "email-automation", badge: "Hot", isFeatured: true },
    { title: "AI Email Responder Agent (Make.com Automation)", salePrice: "$59.00", regularPrice: "$127.00", status: "SALE" as const, gradient: gradients[4], platform: "Make.com", categorySlug: "email-automation", isFeatured: true },
    { title: "AI Image-to-Video Social Media Automation System (n8n)", salePrice: "$93.00", regularPrice: "$130.00", status: "SOLD_OUT" as const, gradient: gradients[5], platform: "n8n", categorySlug: "video-automation", isFeatured: true },
    { title: "AI Instagram Image Agent – Unlimited Auto-Generated IG Posts (n8n)", salePrice: "$50.00", regularPrice: "$156.00", status: "SOLD_OUT" as const, gradient: gradients[6], platform: "n8n", categorySlug: "social-media", isFeatured: true },
    { title: "AI Music Generator Agent (Make.com)", salePrice: "$72.00", regularPrice: "$128.00", status: "SALE" as const, gradient: gradients[7], platform: "Make.com", categorySlug: "most-demanded", isFeatured: true },
    { title: "AI Parasite SEO System (Medium.com Edition)", salePrice: "$23.19", regularPrice: "$70.99", status: "SALE" as const, gradient: gradients[0], platform: "SEO", categorySlug: "seo-tools", isFeatured: true },
    { title: "AI Social Media Management System (n8n)", salePrice: "$23.19", regularPrice: "$97.99", status: "SOLD_OUT" as const, gradient: gradients[1], platform: "n8n", categorySlug: "social-media", isFeatured: true },
    { title: "AI Social Media Publishing System (Instagram, Youtube)", salePrice: "$57.19", regularPrice: "$110.99", status: "SALE" as const, gradient: gradients[2], platform: "Social", categorySlug: "social-media", isFeatured: true },
    { title: "AI Text-to-Video Generation Automation System (MAKE.COM)", salePrice: "$63.00", regularPrice: "$127.00", status: "SOLD_OUT" as const, gradient: gradients[3], platform: "Make.com", categorySlug: "video-automation", isFeatured: true },
    { title: "AI Travel Plan Generator (Flight, Resort & Activity Planner)", salePrice: "$23.19", regularPrice: "$67.99", status: "SALE" as const, gradient: gradients[4], platform: "n8n", categorySlug: "most-demanded", isFeatured: true },
    { title: "AI UGC Ads Factory – Fully Automated UGC Video Generator (n8n)", salePrice: "$63.00", regularPrice: "$193.00", status: "SOLD_OUT" as const, gradient: gradients[5], platform: "n8n", categorySlug: "video-automation", isFeatured: true },
    { title: "AI Viral Video Machine – 100% Automated Trending Video (Make.com)", salePrice: "$87.00", regularPrice: "$193.00", status: "SOLD_OUT" as const, gradient: gradients[6], platform: "Make.com", categorySlug: "video-automation", isFeatured: true },
    { title: "AI YouTube Comment Intelligence System (Make.com)", salePrice: "$46.00", regularPrice: "$125.00", status: "SALE" as const, gradient: gradients[7], platform: "Make.com", categorySlug: "video-automation", isFeatured: true },
  ];

  // Additional products from other sections (not in mostDemanded or duplicates)
  const additionalProducts = [
    { title: "Faceless Video Automation System — AI Stories, AI Voices, AI Images & Auto-Posting (Hailuo AI Engine) N8n", salePrice: "$79.00", regularPrice: "$195.00", status: "SOLD_OUT" as const, gradient: gradients[2], platform: "n8n", categorySlug: "video-automation" },
    { title: "Blog-to-Social Media Auto-Publisher Automation (N8n)", salePrice: "$83.00", regularPrice: "$177.00", status: "SALE" as const, gradient: gradients[1], platform: "n8n", categorySlug: "blog-automation" },
    { title: "Auto Blogger Bot – AI-Powered Blog Automation Tool", salePrice: "$27.19", regularPrice: "$91.99", status: "SALE" as const, gradient: gradients[4], platform: "n8n", categorySlug: "blog-automation" },
    { title: "AI-Powered WordPress Content Automation System (n8n)", salePrice: "$87.00", regularPrice: "$123.00", status: "SOLD_OUT" as const, gradient: gradients[3], platform: "n8n", categorySlug: "blog-automation" },
    { title: "AI-Powered SEO Seed Keyword Generator (n8n Workflow)", salePrice: "$38.00", regularPrice: "$107.00", status: "SOLD_OUT" as const, gradient: gradients[5], platform: "n8n", categorySlug: "seo-tools" },
    { title: "AI-Powered SEO Keyword Research & SERP Intelligence Automation (n8n)", salePrice: "$63.00", regularPrice: "$85.00", status: "SOLD_OUT" as const, gradient: gradients[6], platform: "n8n", categorySlug: "seo-tools" },
  ];

  // SearchModal products (richer data with subtitle, tags, badge)
  const searchProducts = [
    { title: "AI Viral Video Machine", subtitle: "100% Automated Trending Video & Multi-Platform Posting System", categorySlug: "video-automation", badge: "Best Seller", salePrice: "$49", regularPrice: "$99", gradient: "from-amber-400 to-orange-500", tags: ["n8n", "video", "trending", "tiktok", "youtube", "social media", "auto-post"], platform: "n8n" },
    { title: "AI Content Repurposing Engine", subtitle: "Turn 1 Blog Post into 20+ Pieces of Content Automatically", categorySlug: "blog-automation", badge: "Popular", salePrice: "$39", regularPrice: "$79", gradient: "from-blue-400 to-indigo-500", tags: ["n8n", "content", "blog", "social", "repurpose", "threads", "linkedin"], platform: "n8n" },
    { title: "AI Inbox Management", subtitle: "Powered Auto-Reply System with Instantly + Airtable + OpenAI", categorySlug: "email-automation", badge: "Hot", salePrice: "$44", regularPrice: "$89", gradient: "from-emerald-400 to-teal-500", tags: ["email", "inbox", "auto-reply", "airtable", "openai", "instantly", "lead gen"], platform: "Make.com" },
    { title: "AI Social Media Scheduler", subtitle: "Plan, Generate & Auto-Post Content Across All Platforms", categorySlug: "social-media", badge: "Popular", salePrice: "$34", regularPrice: "$69", gradient: "from-cyan-400 to-blue-500", tags: ["social media", "scheduler", "auto-post", "content", "planning"], platform: "n8n" },
    { title: "AI Lead Scraper & Enricher", subtitle: "Find and Enrich B2B Leads from LinkedIn & Google Maps", categorySlug: "most-demanded", badge: "Best Seller", salePrice: "$54", regularPrice: "$109", gradient: "from-rose-400 to-red-500", tags: ["lead gen", "scraper", "linkedin", "b2b", "enrichment", "google maps"], platform: "Make.com" },
    { title: "AI SEO Blog Writer", subtitle: "Research, Write & Publish SEO-Optimized Blog Posts Automatically", categorySlug: "blog-automation", badge: "New", salePrice: "$44", regularPrice: "$89", gradient: "from-violet-400 to-purple-500", tags: ["seo", "blog", "writing", "content", "wordpress", "auto-publish"], platform: "n8n" },
    { title: "AI Customer Support Bot", subtitle: "24/7 Intelligent Support with Knowledge Base Integration", categorySlug: "most-demanded", badge: "Hot", salePrice: "$64", regularPrice: "$129", gradient: "from-teal-400 to-emerald-500", tags: ["support", "chatbot", "customer service", "knowledge base", "ai", "24/7"], platform: "n8n" },
  ];

  const allProducts = [...mostDemandedProducts, ...additionalProducts, ...searchProducts];

  // Deduplicate by title
  const seen = new Set<string>();
  const uniqueProducts = allProducts.filter((p) => {
    const key = p.title.toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  let productCount = 0;
  for (let i = 0; i < uniqueProducts.length; i++) {
    const p = uniqueProducts[i];
    const slug = slugify(p.title);
    const categoryId = categoryMap[p.categorySlug] || categoryMap["most-demanded"];

    await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        title: p.title,
        subtitle: "subtitle" in p ? (p as { subtitle?: string }).subtitle : null,
        slug,
        categoryId,
        platform: p.platform || null,
        badge: "badge" in p ? (p as { badge?: string }).badge : null,
        salePrice: parsePrice(p.salePrice),
        regularPrice: parsePrice(p.regularPrice),
        status: "status" in p ? (p as { status: "SALE" | "SOLD_OUT" }).status : "SALE",
        gradient: p.gradient,
        tags: "tags" in p ? (p as { tags?: string[] }).tags || [] : [],
        rating: 4.8,
        downloadCount: Math.floor(parsePrice(p.salePrice) * 1.7 + 47),
        isFeatured: "isFeatured" in p ? !!(p as { isFeatured?: boolean }).isFeatured : false,
        sortOrder: i,
        isActive: true,
      },
    });
    productCount++;
  }
  console.log(`✅ ${productCount} products`);

  // ─── FAQs ───
  const faqs = [
    { question: "What do I receive after purchase?", answer: "You get instant digital access to the complete automation workflow files, a step-by-step setup guide, video walkthrough, and all supporting documentation. Everything is delivered digitally — no shipping required." },
    { question: "Are these beginner friendly?", answer: "Absolutely. Each template includes detailed setup instructions and video tutorials. No coding experience is needed — just follow our guides to import and configure your workflows in minutes." },
    { question: "Do these work with n8n or Make.com?", answer: "Yes! We offer templates for both n8n and Make.com. Each product listing clearly specifies the platform. Some popular workflows are available for both." },
    { question: "Do I get setup instructions?", answer: "Every template comes with comprehensive documentation including API key configuration, step-by-step import guides, troubleshooting tips, and video tutorials for complex workflows." },
    { question: "Are these one-time purchase products?", answer: "Yes. All products are one-time purchases with lifetime access. You pay once and receive the template forever, including all future updates at no additional cost." },
    { question: "Can I get a refund if it doesn't work for me?", answer: "We offer a 30-day money-back guarantee. If you're not satisfied with your purchase for any reason, contact our support team and we'll process a full refund." },
  ];

  for (let i = 0; i < faqs.length; i++) {
    await prisma.fAQ.upsert({
      where: { id: `faq-${i}` },
      update: { ...faqs[i], sortOrder: i },
      create: { id: `faq-${i}`, ...faqs[i], sortOrder: i },
    });
  }
  console.log(`✅ ${faqs.length} FAQs`);

  // ─── Testimonials ───
  const testimonials = [
    { name: "Sarah Chen", role: "Content Creator", initials: "SC", rating: 5, quote: "Cut my video posting time from 3 hours to 15 minutes. This is a game-changer for solo creators.", avatarBg: "from-cyan-500 to-blue-600" },
    { name: "Marcus Webb", role: "Marketing Manager, TechFlow", initials: "MW", rating: 5, quote: "ROI in the first week. Our lead gen is now completely automated and brings in 50+ qualified leads daily.", avatarBg: "from-orange-400 to-rose-500" },
    { name: "Priya Sharma", role: "Agency Owner", initials: "PS", rating: 5, quote: "We use these templates for all our clients. Saved us thousands in development costs.", avatarBg: "from-pink-500 to-rose-600" },
    { name: "James Liu", role: "Startup Founder", initials: "JL", rating: 5, quote: "As a non-technical founder, these automations let me compete with teams 10x my size.", avatarBg: "from-blue-500 to-indigo-600" },
    { name: "Elena Rodriguez", role: "Freelance Marketer", initials: "ER", rating: 5, quote: "The content repurposing engine alone pays for itself every single month.", avatarBg: "from-purple-500 to-violet-600" },
    { name: "David Kim", role: "E-commerce Owner", initials: "DK", rating: 5, quote: "Setup was incredibly easy. Had my first automation running in under 10 minutes.", avatarBg: "from-emerald-400 to-green-600" },
  ];

  for (let i = 0; i < testimonials.length; i++) {
    await prisma.testimonial.upsert({
      where: { id: `testimonial-${i}` },
      update: { ...testimonials[i], sortOrder: i },
      create: { id: `testimonial-${i}`, ...testimonials[i], sortOrder: i },
    });
  }
  console.log(`✅ ${testimonials.length} testimonials`);

  // ─── Announcement ───
  await prisma.announcement.upsert({
    where: { id: "announcement-1" },
    update: {},
    create: {
      id: "announcement-1",
      text: "Premium AI Automation Workflows for Creators, Agencies & Businesses",
      linkText: "Browse Best Sellers →",
      linkUrl: "/shop",
      isActive: true,
    },
  });
  console.log("✅ 1 announcement");

  // ─── Popular Searches ───
  const popularSearches = ["n8n workflow", "video automation", "lead generation", "content repurposing", "AI chatbot", "social media"];
  for (let i = 0; i < popularSearches.length; i++) {
    await prisma.popularSearch.upsert({
      where: { id: `search-${i}` },
      update: { term: popularSearches[i], sortOrder: i },
      create: { id: `search-${i}`, term: popularSearches[i], sortOrder: i },
    });
  }
  console.log(`✅ ${popularSearches.length} popular searches`);

  // ─── Site Settings ───
  const settings = [
    { key: "social_twitter", value: "#" },
    { key: "social_youtube", value: "#" },
    { key: "social_linkedin", value: "#" },
    { key: "site_name", value: "Newkey.ai" },
    { key: "site_description", value: "Premium AI Automation Templates" },
  ];
  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log(`✅ ${settings.length} site settings`);

  // ─── Static Pages ───
  const pages = [
    { slug: "privacy", title: "Privacy Policy", content: "<h2>Privacy Policy</h2><p>Your privacy is important to us. This policy explains how Newkey.ai collects, uses, and protects your personal information.</p>" },
    { slug: "terms", title: "Terms of Service", content: "<h2>Terms of Service</h2><p>By using Newkey.ai, you agree to these terms. Please read them carefully.</p>" },
    { slug: "refunds", title: "Refund Policy", content: "<h2>Refund Policy</h2><p>We offer a 30-day money-back guarantee on all products. Contact support for refund requests.</p>" },
    { slug: "license", title: "License Agreement", content: "<h2>License Agreement</h2><p>All products are licensed for personal and commercial use. Redistribution is not permitted.</p>" },
    { slug: "about", title: "About Us", content: "<h2>About Newkey.ai</h2><p>We build premium AI automation templates for creators, agencies, and businesses. Our mission is to make powerful automation accessible to everyone.</p>" },
  ];
  for (const page of pages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: page,
      create: page,
    });
  }
  console.log(`✅ ${pages.length} pages`);

  console.log("\n🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
