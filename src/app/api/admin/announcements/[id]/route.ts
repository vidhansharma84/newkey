import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const announcement = await prisma.announcement.findUnique({ where: { id } });

  if (!announcement) {
    return Response.json({ error: "Announcement not found" }, { status: 404 });
  }

  return Response.json(announcement);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const body = await request.json();
  const { text, linkText, linkUrl, isActive, startDate, endDate } = body;

  if (!text) {
    return Response.json({ error: "Text is required" }, { status: 400 });
  }

  const announcement = await prisma.announcement.update({
    where: { id },
    data: {
      text,
      linkText: linkText || null,
      linkUrl: linkUrl || null,
      isActive: isActive ?? true,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
    },
  });

  return Response.json(announcement);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  await prisma.announcement.delete({ where: { id } });
  return Response.json({ success: true });
}
