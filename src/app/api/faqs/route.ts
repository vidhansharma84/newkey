import { prisma } from "@/app/lib/prisma";

export async function GET() {
  const faqs = await prisma.fAQ.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
  return Response.json(faqs);
}
