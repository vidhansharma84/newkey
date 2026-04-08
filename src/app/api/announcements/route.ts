import { prisma } from "@/app/lib/prisma";

export async function GET() {
  const now = new Date();
  const announcement = await prisma.announcement.findFirst({
    where: {
      isActive: true,
      OR: [
        { startDate: null, endDate: null },
        { startDate: { lte: now }, endDate: null },
        { startDate: null, endDate: { gte: now } },
        { startDate: { lte: now }, endDate: { gte: now } },
      ],
    },
    orderBy: { createdAt: "desc" },
  });
  return Response.json(announcement);
}
