import { prisma } from "@/app/lib/prisma";

export async function GET() {
  const testimonials = await prisma.testimonial.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
  return Response.json(testimonials);
}
