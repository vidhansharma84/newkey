import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET() {
  await requireAdmin();

  const announcements = await prisma.announcement.findMany({
    orderBy: { createdAt: "desc" },
  });

  return Response.json(announcements);
}

export async function POST(request: Request) {
  await requireAdmin();

  const body = await request.json();
  const { text, linkText, linkUrl, isActive, startDate, endDate } = body;

  if (!text) {
    return Response.json({ error: "Text is required" }, { status: 400 });
  }

  const announcement = await prisma.announcement.create({
    data: {
      text,
      linkText: linkText || null,
      linkUrl: linkUrl || null,
      isActive: isActive ?? true,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
    },
  });

  return Response.json(announcement, { status: 201 });
}
