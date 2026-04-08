import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const productSchema = z.object({
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  slug: z.string().min(1, "Slug is required"),
  categoryId: z.string().min(1, "Category is required"),
  platform: z.string().optional(),
  badge: z.string().optional(),
  salePrice: z.number().positive("Price must be positive"),
  regularPrice: z.number().positive("Price must be positive"),
  status: z.enum(["SALE", "SOLD_OUT"]),
  gradient: z.string().min(1, "Gradient is required"),
  tags: z.array(z.string()).default([]),
  rating: z.number().min(0).max(5).default(4.8),
  downloadCount: z.number().int().min(0).default(0),
  imageUrl: z.string().optional(),
  description: z.string().optional(),
  fileUrl: z.string().optional(),
  isFeatured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().optional(),
  icon: z.string().optional(),
  colorBg: z.string().optional(),
  colorText: z.string().optional(),
  colorBorder: z.string().optional(),
  colorIconBg: z.string().optional(),
  colorShadow: z.string().optional(),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const faqSchema = z.object({
  question: z.string().min(1, "Question is required"),
  answer: z.string().min(1, "Answer is required"),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const announcementSchema = z.object({
  text: z.string().min(1, "Text is required"),
  linkText: z.string().optional(),
  linkUrl: z.string().optional(),
  isActive: z.boolean().default(true),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const testimonialSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string().min(1, "Role is required"),
  initials: z.string().min(1, "Initials required"),
  rating: z.number().int().min(1).max(5).default(5),
  quote: z.string().min(1, "Quote is required"),
  avatarBg: z.string().min(1, "Avatar background is required"),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const pageSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  isActive: z.boolean().default(true),
});

export const siteSettingSchema = z.object({
  key: z.string().min(1),
  value: z.string(),
});
