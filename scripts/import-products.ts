import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as http from "http";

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
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
}

function downloadImage(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const fullUrl = url.startsWith("//") ? "https:" + url : url;
    // Use smaller width for thumbnails
    const smallUrl = fullUrl.replace(/width=\d+/, "width=800");
    const protocol = smallUrl.startsWith("https") ? https : http;
    const file = fs.createWriteStream(dest);
    protocol.get(smallUrl, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location!, dest).then(resolve).catch(reject);
        return;
      }
      response.pipe(file);
      file.on("finish", () => { file.close(); resolve(); });
    }).on("error", (err) => { fs.unlink(dest, () => {}); reject(err); });
  });
}

// Categories for the products
const categoryMap: Record<string, string> = {
  "video": "Video Automation",
  "video-automation": "Video Automation",
  "blog": "Blog Automation",
  "blog-automation": "Blog Automation",
  "email": "Email Automation",
  "lead": "Lead Gen",
  "lead-gen": "Lead Gen",
  "seo": "SEO Automation",
  "social": "Social Media",
  "social-media": "Social Media",
  "ai-agent": "AI Agents",
  "ai-assistant": "AI Agents",
  "general": "Most Demanded",
};

function guessCategory(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("video") || t.includes("reel") || t.includes("youtube") || t.includes("tiktok") || t.includes("faceless") || t.includes("podcast") || t.includes("shorts")) return "Video Automation";
  if (t.includes("blog") || t.includes("wordpress") || t.includes("content automation") || t.includes("auto-publisher")) return "Blog Automation";
  if (t.includes("email") || t.includes("inbox") || t.includes("cold email") || t.includes("outreach")) return "Email Automation";
  if (t.includes("lead") || t.includes("scraper") || t.includes("enrichment") || t.includes("crm") || t.includes("linkedin") || t.includes("google maps")) return "Lead Gen";
  if (t.includes("seo") || t.includes("keyword") || t.includes("serp") || t.includes("indexing")) return "SEO Automation";
  if (t.includes("social media") || t.includes("instagram") || t.includes("facebook") || t.includes("twitter") || t.includes("pinterest")) return "Social Media";
  if (t.includes("agent") || t.includes("assistant") || t.includes("jarvis") || t.includes("sierra") || t.includes("donna") || t.includes("mia")) return "AI Agents";
  return "Most Demanded";
}

const gradients = [
  "from-cyan-500 to-blue-600",
  "from-orange-400 to-rose-500",
  "from-violet-500 to-purple-600",
  "from-emerald-400 to-teal-600",
  "from-pink-400 to-rose-500",
  "from-blue-500 to-indigo-600",
  "from-amber-400 to-orange-500",
  "from-teal-400 to-cyan-600",
  "from-rose-400 to-red-500",
  "from-purple-400 to-pink-500",
];

// All products scraped from newkey.store
const allProducts = [
  // Page 1
  { title: "100% Automated Trending Video & Multi-Platform Posting System (n8n)", price: 98, originalPrice: 187, image: "//newkey.store/cdn/shop/files/generated_image_72c04d0a-f913-46bb-95c6-d814311ce950.png?v=1765202129&width=800", platform: "n8n" },
  { title: "AI Blog-to-Social Media Automation Engine (Make.com)", price: 67, originalPrice: 183, image: "//newkey.store/cdn/shop/files/generated_image_9bd59f3c-12b9-433d-a7a4-f10f5fcae7bf.png?v=1765202113&width=800", platform: "Make.com" },
  { title: "AI Clone Video Generator – Create Talking Head Videos with Your Script in Minutes", price: 55, originalPrice: 93.99, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_6yrgsb6yrgsb6yrg.png?v=1765202193&width=800", platform: "Video" },
  { title: "AI Email Automator – Fully Automated Website Scraper + Research Engine + Personalized Email Generator (Make.com)", price: 53, originalPrice: 103, image: "//newkey.store/cdn/shop/files/generated_image_d1576593-4849-4b4f-89cb-2c8fd9118475.png?v=1765202121&width=800", platform: "Make.com" },
  { title: "AI Email Responder Agent (Make.com Automation)", price: 59, originalPrice: 127, image: "//newkey.store/cdn/shop/files/generated_image_229fae40-5fa4-4085-aa5d-fdbd4cf3948e.png?v=1765202110&width=800", platform: "Make.com" },
  { title: "AI Image-to-Video Social Media Automation System (n8n)", price: 93, originalPrice: 130, image: "//newkey.store/cdn/shop/files/FullSizeRender_08dd1130-68cf-4fb9-9ef0-7ae092a67a2f.jpg?v=1765202136&width=800", platform: "n8n" },
  { title: "AI Instagram Image Agent – Unlimited Auto-Generated IG Posts (n8n)", price: 50, originalPrice: 156, image: "//newkey.store/cdn/shop/files/IMG-3139.jpg?v=1765202138&width=800", platform: "n8n" },
  { title: "AI Music Generator Agent (Make.com)", price: 72, originalPrice: 128, image: "//newkey.store/cdn/shop/files/generated_image_742b8081-4a80-49d8-8068-9f11df607e91.png?v=1765202109&width=800", platform: "Make.com" },
  { title: "AI Parasite SEO System (Medium.com Edition)", price: 23.19, originalPrice: 70.99, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_sqgty3sqgty3sqgt_1.png?v=1765202210&width=800", platform: "n8n" },
  { title: "AI Social Media Management System (n8n)", price: 23.19, originalPrice: 97.99, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_iaejzkiaejzkiaej.png?v=1765202168&width=800", platform: "n8n" },
  { title: "AI Social Media Publishing System (Instagram, Youtube)", price: 57.19, originalPrice: 110.99, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_gngabogngabognga.png?v=1765202213&width=800", platform: "n8n" },
  { title: "AI Text-to-Video Generation Automation System (MAKE.COM)", price: 63, originalPrice: 127, image: "//newkey.store/cdn/shop/files/IMG-2986.jpg?v=1765202148&width=800", platform: "Make.com" },
  { title: "AI Travel Plan Generator (Flight, Resort & Activity Planner)", price: 23.19, originalPrice: 67.99, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_4obp2u4obp2u4obp.png?v=1765202209&width=800", platform: "n8n" },
  { title: "AI UGC Ads Factory – Fully Automated UGC Video Generator (n8n)", price: 63, originalPrice: 193, image: "//newkey.store/cdn/shop/files/IMG-3012.jpg?v=1765202143&width=800", platform: "n8n" },
  { title: "AI Viral Video Machine – 100% Automated Trending Video (Make.com)", price: 87, originalPrice: 193, image: "//newkey.store/cdn/shop/files/IMG-3135.jpg?v=1765202139&width=800", platform: "Make.com" },
  { title: "AI YouTube Comment Intelligence System (Make.com)", price: 46, originalPrice: 125, image: "//newkey.store/cdn/shop/files/generated_image_bd5c355a-a736-484b-a61e-43308e9d864c.png?v=1765202112&width=800", platform: "Make.com" },
  { title: "AI YouTube Trend Finder", price: 26.19, originalPrice: 52, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_r6xsg4r6xsg4r6xs.png?v=1765202207&width=800", platform: "n8n" },
  { title: "AI-Powered Cold Email Automation System (n8n)", price: 50, originalPrice: 100, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_7r0ft37r0ft37r0f.png?v=1765202171&width=800", platform: "n8n" },
  { title: "AI-Powered Inbox Management & Auto-Reply System for Cold Email Agencies", price: 85, originalPrice: 170, image: "//newkey.store/cdn/shop/files/image_1764777302700214.png?v=1765202123&width=800", platform: "n8n" },
  { title: "AI-Powered LinkedIn Job Scraper & Cold Email Lead Engine", price: 94, originalPrice: 188, image: "//newkey.store/cdn/shop/files/generated_image_ce74d44b-55e8-4c8d-9f6c-8969aec90117.png?v=1765202117&width=800", platform: "n8n" },
  { title: "AI-Powered SEO Keyword Research & SERP Intelligence Automation (n8n)", price: 63, originalPrice: 85, image: "//newkey.store/cdn/shop/files/IMG-2901.jpg?v=1765202152&width=800", platform: "n8n" },
  { title: "AI-Powered SEO Seed Keyword Generator (n8n Workflow)", price: 38, originalPrice: 107, image: "//newkey.store/cdn/shop/files/IMG-2976.jpg?v=1765202150&width=800", platform: "n8n" },
  { title: "AI-Powered WordPress Content Automation System (n8n)", price: 87, originalPrice: 123, image: "//newkey.store/cdn/shop/files/IMG-3151.jpg?v=1765202136&width=800", platform: "n8n" },
  { title: "Airtable Trigger Content Automation System", price: 57, originalPrice: 114, image: "//newkey.store/cdn/shop/files/IMG-3132.jpg?v=1765202140&width=800", platform: "n8n" },
  // Page 2
  { title: "Amazon Best-Seller Scraper Automation", price: 63.87, originalPrice: 127, image: "//newkey.store/cdn/shop/files/IMG-3256.png?v=1765202106&width=800", platform: "n8n" },
  { title: "Auto Blogger Bot – AI-Powered Blog Automation Tool", price: 27.19, originalPrice: 91.99, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_xmezm8xmezm8xmez.png?v=1765202196&width=800", platform: "n8n" },
  { title: "Auto YouTube Comment Reply System (n8n)", price: 33.99, originalPrice: 67, image: "//newkey.store/cdn/shop/files/IMG-2835.jpg?v=1765202157&width=800", platform: "n8n" },
  { title: "Automated B2G Proposal Generator", price: 51, originalPrice: 102, image: "//newkey.store/cdn/shop/files/generated_image_ff96cd93-a144-44f8-90dc-799c8f8c0900.png?v=1765202108&width=800", platform: "Make.com" },
  { title: "Automated Content Engine for Viral Social Media Posts (Make.com)", price: 27.19, originalPrice: 54, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_mi3jvfmi3jvfmi3j.png?v=1765202199&width=800", platform: "Make.com" },
  { title: "Automated Personalized Video Outreach System (Make.com)", price: 53, originalPrice: 106, image: "//newkey.store/cdn/shop/files/IMG-2996.jpg?v=1765202147&width=800", platform: "Make.com" },
  { title: "Baby Podcast (Hedra API) – Audio + Visual Asset Uploader (n8n)", price: 63.19, originalPrice: 126, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_xu86ljxu86ljxu86.png?v=1765202197&width=800", platform: "n8n" },
  { title: "Blog-to-Social Media Auto-Publisher Automation (N8n)", price: 83, originalPrice: 177, image: "//newkey.store/cdn/shop/files/generated_image_8b007daf-4e14-4e6e-9d0c-63eb9476e2c1.png?v=1765202133&width=800", platform: "n8n" },
  { title: "Build Your Own AI Agent to Create Faceless YouTube Videos", price: 37.19, originalPrice: 74, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_1caa3h1caa3h1caa.png?v=1765202200&width=800", platform: "n8n" },
  { title: "Canva Reels Creator AI Toolkit (Make.com)", price: 87, originalPrice: 174, image: "//newkey.store/cdn/shop/files/generated_image_95d20137-220b-476b-af15-0b6888f1ba66_1.png?v=1765202126&width=800", platform: "Make.com" },
  { title: "Competitor Research Agent (n8n)", price: 21.19, originalPrice: 42, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_2iup0b2iup0b2iup.png?v=1765202200&width=800", platform: "n8n" },
  { title: "Contact Info Scraper Engine – Website Crawler (Make.com)", price: 67, originalPrice: 134, image: "//newkey.store/cdn/shop/files/generated_image_12e149c6-ba7c-4bb2-9354-1669051109e3.png?v=1765202119&width=800", platform: "Make.com" },
  { title: "Create Unlimited Viral Instagram Posts Automatically (n8n)", price: 47.19, originalPrice: 94, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_hmc09ehmc09ehmc0.png?v=1765202196&width=800", platform: "n8n" },
  { title: "CRM Magic: Build Your Entire CRM in n8n", price: 56.19, originalPrice: 112, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_sqbgnlsqbgnlsqbg_1.png?v=1765202183&width=800", platform: "n8n" },
  { title: "DeepSeek R1 + ElevenLabs AI Agent (n8n)", price: 73, originalPrice: 146, image: "//newkey.store/cdn/shop/files/IMG-3146.jpg?v=1765202137&width=800", platform: "n8n" },
  { title: "Developer Lead Enrichment & Company Intelligence Engine (n8n)", price: 89, originalPrice: 178, image: "//newkey.store/cdn/shop/files/generated_image_af611bfb-255e-4b8e-b94b-c6d9d70bd76c.png?v=1765202108&width=800", platform: "n8n" },
  { title: "DonnaAI – Your All-In-One Personal AI Assistant (n8n)", price: 113, originalPrice: 226, image: "//newkey.store/cdn/shop/files/generated_image_a77f9ab6-a2fe-4b7c-a806-cb5baec60079.png?v=1765202107&width=800", platform: "n8n" },
  { title: "Dynamic AI Voice Life Coach (n8n)", price: 56.19, originalPrice: 112, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_6e7egi6e7egi6e7e.png?v=1765202197&width=800", platform: "n8n" },
  { title: "Email Automator – AI-Powered Cold Email Outreach System (Make.com)", price: 53, originalPrice: 106, image: "//newkey.store/cdn/shop/files/IMG-2998.jpg?v=1765202147&width=800", platform: "Make.com" },
  { title: "Facebook Engagement Bot Automation (n8n)", price: 23.19, originalPrice: 46, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_ccy1d0ccy1d0ccy1.png?v=1765202199&width=800", platform: "n8n" },
  { title: "Faceless Cat Video Automation Workflow", price: 81, originalPrice: 162, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_24g05k24g05k24g0.png?v=1765202198&width=800", platform: "n8n" },
  { title: "Faceless Video Automation System – AI Stories, AI Voices, AI Images (Hailuo AI Engine) N8n", price: 79, originalPrice: 195, image: "//newkey.store/cdn/shop/files/FullSizeRender_f9206adf-5240-46b2-85f7-c5edd4e4e8ea.jpg?v=1765202135&width=800", platform: "n8n" },
  { title: "Faceless Video Maker v2 – Full Automation Template (n8n)", price: 43.19, originalPrice: 86, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_kbzs4lkbzs4lkbzs.png?v=1765202199&width=800", platform: "n8n" },
  { title: "Faceless YouTube Content Automation (n8n)", price: 67.19, originalPrice: 134, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_zhtd4mzhtd4mzhtd.png?v=1765202197&width=800", platform: "n8n" },
  // Page 3
  { title: "Fire Your Marketing Team – Fully Automated AI Marketing System (n8n)", price: 73, originalPrice: 146, image: "//newkey.store/cdn/shop/files/IMG-2995.jpg?v=1765202146&width=800", platform: "n8n" },
  { title: "Flux AI Image Generator – Cinematic & Glitch-Art Image Creator (n8n)", price: 53, originalPrice: 106, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_w2qlc4w2qlc4w2ql.png?v=1765202201&width=800", platform: "n8n" },
  { title: "Google Maps Scraper + Email Extractor Bot (n8n)", price: 63, originalPrice: 126, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_1enn5k1enn5k1enn.png?v=1765202210&width=800", platform: "n8n" },
  { title: "Google Search Indexing & Sitemap Monitoring Automation (n8n)", price: 73, originalPrice: 146, image: "//newkey.store/cdn/shop/files/IMG-2922.jpg?v=1765202152&width=800", platform: "n8n" },
  { title: "AI Agent for Airbnb Inquiries (n8n Template)", price: 72.19, originalPrice: 144, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_oymwm7oymwm7oymw_1.png?v=1765202216&width=800", platform: "n8n" },
  { title: "IG Comment Reply Bot – GPT-5 Powered", price: 24.19, originalPrice: 48, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_ipqg3tipqg3tipqg.png?v=1765202194&width=800", platform: "n8n" },
  { title: "Infinite AI Leads Agent (Google Maps → CSV) n8n", price: 60, originalPrice: 120, image: "//newkey.store/cdn/shop/files/generated_image_eed602e4-c4ab-4364-9def-000867d81d96.png?v=1765202107&width=800", platform: "n8n" },
  { title: "Influencer Video Automation – AI-Powered Reels with Veo3 + GPT", price: 70, originalPrice: 140, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_iwcr0aiwcr0aiwcr.png?v=1765202203&width=800", platform: "n8n" },
  { title: "Instagram AI Clone Maker – Fully Automated Reel Cloning System (n8n)", price: 83, originalPrice: 166, image: "//newkey.store/cdn/shop/files/FullSizeRender_e1c16206-f2a6-4273-9742-1975eeaeda3e.jpg?v=1765202116&width=800", platform: "n8n" },
  { title: "Instagram AI News-to-Content Agent (n8n)", price: 63, originalPrice: 126, image: "//newkey.store/cdn/shop/files/generated_image_90bb0f71-11a9-4828-8720-8ed228b162d8.png?v=1765202116&width=800", platform: "n8n" },
  { title: "Instagram Growth Intelligence Engine (n8n)", price: 67, originalPrice: 134, image: "//newkey.store/cdn/shop/files/generated_image_a0872d74-4f7f-473a-a93b-8035617d8f27.png?v=1765202114&width=800", platform: "n8n" },
  { title: "Jarvis 2.0 – All-In-One AI Personal Assistant Agent (n8n)", price: 73, originalPrice: 146, image: "//newkey.store/cdn/shop/files/IMG-3248.png?v=1765202106&width=800", platform: "n8n" },
  { title: "LinkedIn DM Outreach System", price: 87.19, originalPrice: 174, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_rvorp7rvorp7rvor.png?v=1765202219&width=800", platform: "n8n" },
  { title: "Longform YouTube Creator Automation – AI Script-to-Video System (n8n)", price: 89, originalPrice: 178, image: "//newkey.store/cdn/shop/files/8F38EFA2-F8EC-4B80-961C-996ACFAA5F89.jpg?v=1765202156&width=800", platform: "n8n" },
  { title: "MIA – Ultimate Personal AI Assistant for Telegram", price: 30, originalPrice: 60, image: "//newkey.store/cdn/shop/files/IMG-2981.jpg?v=1765202150&width=800", platform: "n8n" },
  { title: "Monetizable Faceless TikTok Video Automation System (n8n)", price: 38, originalPrice: 76, image: "//newkey.store/cdn/shop/files/IMG-3009.jpg?v=1765202144&width=800", platform: "n8n" },
  { title: "NanoBanana UGC Video Builder (Veo3 + Image Reference)", price: 48, originalPrice: 96, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_aivxinaivxinaivx_1.png?v=1765202182&width=800", platform: "n8n" },
  { title: "Pinterest AI Video Author (Make.com)", price: 43, originalPrice: 86, image: "//newkey.store/cdn/shop/files/F82D91E4-919F-4C90-BB1C-BE615ACD5CFA.jpg?v=1765202153&width=800", platform: "Make.com" },
  { title: "Print-On-Demand Bot (AI Art to Merch in Minutes)", price: 18.19, originalPrice: 36, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_q332myq332myq332.png?v=1765202214&width=800", platform: "n8n" },
  { title: "Quotes → YouTube Shorts v1 (Make.com)", price: 57, originalPrice: 114, image: "//newkey.store/cdn/shop/files/IMG-2985.jpg?v=1765202149&width=800", platform: "Make.com" },
  { title: "Reaction Video Factory – Automated TikTok Generator (Make.com)", price: 53, originalPrice: 106, image: "//newkey.store/cdn/shop/files/IMG-3129.jpg?v=1765202141&width=800", platform: "Make.com" },
  { title: "Real Estate AI Agent Automation System", price: 67, originalPrice: 134, image: "//newkey.store/cdn/shop/files/IMG-3119.jpg?v=1765202142&width=800", platform: "n8n" },
  { title: "Real Estate AI Agent – Market Analyzer & Report Generator (n8n)", price: 83.19, originalPrice: 166, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_kcnh1kkcnh1kkcnh.png?v=1765202192&width=800", platform: "n8n" },
  // Page 4
  { title: "Real-Time AI Research Assistant (Serp API + GPT-4)", price: 36.19, originalPrice: 72, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_f2g23pf2g23pf2g2.png?v=1765202205&width=800", platform: "n8n" },
  { title: "Reddit Hot Topics Extractor – Subreddit Scraper (n8n)", price: 44, originalPrice: 88, image: "//newkey.store/cdn/shop/files/generated_image_b54d4d2a-cd26-4fd2-987b-47496014d74d.png?v=1765202119&width=800", platform: "n8n" },
  { title: "Retro-Future Jazz Music Video Automation System (N8N)", price: 78, originalPrice: 156, image: "//newkey.store/cdn/shop/files/generated_image_0734f27f-5a2c-4068-8177-7ad35030b0a6.png?v=1765202124&width=800", platform: "n8n" },
  { title: "Sales Letter Writer Bot (AI + Automation)", price: 17.19, originalPrice: 34, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_y7r8ahy7r8ahy7r8.png?v=1765202206&width=800", platform: "n8n" },
  { title: "Shopify Post-Purchase Automation System", price: 43, originalPrice: 86, image: "//newkey.store/cdn/shop/files/IMG-3015.jpg?v=1765202143&width=800", platform: "n8n" },
  { title: "Sierra 2.0 — All-In-One AI Agent (N8n)", price: 113, originalPrice: 226, image: "//newkey.store/cdn/shop/files/generated_image_d2abb9bb-2c04-4b39-afbc-96c800ca0131.png?v=1765202108&width=800", platform: "n8n" },
  { title: "SIERRA AI Assistant – Executive AI Agent (n8n)", price: 38.19, originalPrice: 76, image: "//newkey.store/cdn/shop/files/IMG-2813.jpg?v=1765202157&width=800", platform: "n8n" },
  { title: "Social Media Publishing System", price: 65, originalPrice: 130, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_7u1u587u1u587u1u.png?v=1765202204&width=800", platform: "n8n" },
  { title: "SORA AI Video Creation Agent (n8n)", price: 70, originalPrice: 140, image: "//newkey.store/cdn/shop/files/IMG-2878.jpg?v=1765202155&width=800", platform: "n8n" },
  { title: "Staffing & Recruiting Lead Qualification Engine", price: 62, originalPrice: 124, image: "//newkey.store/cdn/shop/files/generated_image_5b2731a6-6e00-40f0-8f13-d5e53a03590b.png?v=1765202120&width=800", platform: "n8n" },
  { title: "SuperHero AI Outreach Engine (Make.com)", price: 123, originalPrice: 246, image: "//newkey.store/cdn/shop/files/generated_image_ad151366-5b72-4b2e-b83f-cb332fc9ecf8.png?v=1765202110&width=800", platform: "Make.com" },
  { title: "The Ultimate n8n Workflow Vault — Lifetime Access", price: 273.19, originalPrice: 546, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_hcw0qohcw0qohcw0.png?v=1765202205&width=800", platform: "n8n" },
  { title: "Turn Leads Into Qualified Sales Opportunities (n8n)", price: 72, originalPrice: 144, image: "//newkey.store/cdn/shop/files/generated_image_b6eb21ac-eb5c-400c-82cd-a4c910bffb8b.png?v=1765202121&width=800", platform: "n8n" },
  { title: "Turn Slack Into AI Agent Hub (n8n)", price: 56, originalPrice: 112, image: "//newkey.store/cdn/shop/files/IMG-3273.jpg?v=1765202106&width=800", platform: "n8n" },
  { title: "Twitter Thread Writer Bot", price: 24.99, originalPrice: 49, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_xqwkzdxqwkzdxqwk.png?v=1765202206&width=800", platform: "n8n" },
  { title: "Viral Content Repurposing & Auto-Posting", price: 73, originalPrice: 146, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_seaohjseaohjseao_1.png?v=1765202185&width=800", platform: "n8n" },
  { title: "Viral Script Generator (Make.com)", price: 47, originalPrice: 94, image: "//newkey.store/cdn/shop/files/IMG-3136.jpg?v=1765202137&width=800", platform: "Make.com" },
  { title: "Voice Assistant to Calendar Booking Automation", price: 63.19, originalPrice: 126, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_zicq04zicq04zicq.png?v=1765202202&width=800", platform: "n8n" },
  { title: "WhatsApp AI Chatbot (GPT-4o + n8n)", price: 44.19, originalPrice: 88, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_2o0jas2o0jas2o0j.png?v=1765202203&width=800", platform: "n8n" },
  { title: "YouTube Automation Templates", price: 23.19, originalPrice: 46, image: "//newkey.store/cdn/shop/files/Gemini_Generated_Image_ynfetlynfetlynfe.png?v=1765202204&width=800", platform: "n8n" },
  { title: "YouTube Curator AI Agent (n8n)", price: 63, originalPrice: 126, image: "//newkey.store/cdn/shop/files/IMG-2959.jpg?v=1765202148&width=800", platform: "n8n" },
  { title: "YouTube → Podcast Broadcast Automation (N8n)", price: 96, originalPrice: 192, image: "//newkey.store/cdn/shop/files/generated_image_361981d2-88ec-4744-baae-80f40c7dd522.png?v=1765202124&width=800", platform: "n8n" },
  { title: "YouTube-to-AI Avatar Video Automation (N8n)", price: 79, originalPrice: 158, image: "//newkey.store/cdn/shop/files/generated_image_61e7555c-add3-45c3-a1b8-c877c0294e24.png?v=1765202125&width=800", platform: "n8n" },
];

async function main() {
  console.log(`📦 Importing ${allProducts.length} products from newkey.store...\n`);

  // Ensure upload directory
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(uploadDir, { recursive: true });

  // Create/update categories
  const categories = [
    { name: "Most Demanded", slug: "most-demanded", icon: "M13 2 3 14h9l-1 8 10-12h-9l1-8z", colorBg: "bg-cyan-50", colorText: "text-cyan-600", colorBorder: "hover:border-cyan-300", colorIconBg: "bg-gradient-to-br from-cyan-500 to-blue-600", colorShadow: "shadow-cyan-500/20", sortOrder: 0 },
    { name: "Video Automation", slug: "video-automation", icon: "M23 7l-7 5 7 5V7zM16 4H3a2 2 0 00-2 2v12a2 2 0 002 2h13a2 2 0 002-2V6a2 2 0 00-2-2z", colorBg: "bg-orange-50", colorText: "text-orange-600", colorBorder: "hover:border-orange-300", colorIconBg: "bg-gradient-to-br from-orange-400 to-rose-500", colorShadow: "shadow-orange-500/20", sortOrder: 1 },
    { name: "Blog Automation", slug: "blog-automation", icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8", colorBg: "bg-pink-50", colorText: "text-pink-600", colorBorder: "hover:border-pink-300", colorIconBg: "bg-gradient-to-br from-pink-400 to-rose-500", colorShadow: "shadow-pink-500/20", sortOrder: 2 },
    { name: "Email Automation", slug: "email-automation", icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6", colorBg: "bg-green-50", colorText: "text-green-600", colorBorder: "hover:border-green-300", colorIconBg: "bg-gradient-to-br from-emerald-400 to-green-600", colorShadow: "shadow-green-500/20", sortOrder: 3 },
    { name: "Lead Gen", slug: "lead-gen", icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8 M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75", colorBg: "bg-amber-50", colorText: "text-amber-600", colorBorder: "hover:border-amber-300", colorIconBg: "bg-gradient-to-br from-amber-400 to-orange-500", colorShadow: "shadow-amber-500/20", sortOrder: 4 },
    { name: "SEO Automation", slug: "seo-tools", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", colorBg: "bg-blue-50", colorText: "text-blue-600", colorBorder: "hover:border-blue-300", colorIconBg: "bg-gradient-to-br from-blue-500 to-indigo-600", colorShadow: "shadow-blue-500/20", sortOrder: 5 },
    { name: "Social Media", slug: "social-media", icon: "M18 8A3 3 0 1018 2a3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98", colorBg: "bg-purple-50", colorText: "text-purple-600", colorBorder: "hover:border-purple-300", colorIconBg: "bg-gradient-to-br from-purple-500 to-violet-600", colorShadow: "shadow-purple-500/20", sortOrder: 6 },
    { name: "AI Agents", slug: "ai-agents", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z", colorBg: "bg-rose-50", colorText: "text-rose-600", colorBorder: "hover:border-rose-300", colorIconBg: "bg-gradient-to-br from-rose-400 to-red-500", colorShadow: "shadow-rose-500/20", sortOrder: 7 },
  ];

  const catIdMap: Record<string, string> = {};
  for (const cat of categories) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { ...cat },
      create: cat,
    });
    catIdMap[cat.name] = created.id;
  }
  console.log(`✅ ${categories.length} categories\n`);

  // Delete old products
  await prisma.cartItem.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.product.deleteMany({});
  console.log("🗑️  Cleared old products\n");

  // Import products
  let success = 0;
  let failed = 0;

  for (let i = 0; i < allProducts.length; i++) {
    const p = allProducts[i];
    const slug = slugify(p.title);
    const categoryName = guessCategory(p.title);
    const categoryId = catIdMap[categoryName] || catIdMap["Most Demanded"];

    // Download image
    let imageUrl: string | null = null;
    if (p.image) {
      const ext = p.image.split("?")[0].split(".").pop() || "png";
      const filename = `product-${slug.slice(0, 40)}.${ext}`;
      const destPath = path.join(uploadDir, filename);

      if (!fs.existsSync(destPath)) {
        try {
          await downloadImage(p.image, destPath);
          imageUrl = `/uploads/${filename}`;
          console.log(`  📷 ${filename}`);
        } catch (err) {
          console.log(`  ⚠️  Failed to download image for: ${p.title.slice(0, 50)}`);
        }
      } else {
        imageUrl = `/uploads/${filename}`;
      }
    }

    try {
      await prisma.product.create({
        data: {
          title: p.title,
          slug,
          categoryId,
          platform: p.platform || null,
          salePrice: p.price,
          regularPrice: p.originalPrice,
          status: "SALE",
          gradient: gradients[i % gradients.length],
          tags: [],
          rating: 4.8,
          downloadCount: Math.floor(p.price * 1.7 + 47),
          imageUrl,
          isFeatured: i < 16,
          sortOrder: i,
          isActive: true,
        },
      });
      success++;
      console.log(`✅ [${i + 1}/${allProducts.length}] ${p.title.slice(0, 60)}...`);
    } catch (err) {
      failed++;
      console.log(`❌ [${i + 1}/${allProducts.length}] ${p.title.slice(0, 60)}: ${err}`);
    }
  }

  console.log(`\n🎉 Import complete! ${success} success, ${failed} failed`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
