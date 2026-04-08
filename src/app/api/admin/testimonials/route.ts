import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET() {
  await requireAdmin();

  const testimonials = await prisma.testimonial.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return Response.json(testimonials);
}

export async function POST(request: Request) {
  await requireAdmin();

  const body = await request.json();
  const { name, role, initials, rating, quote, avatarBg, isActive, sortOrder } = body;

  if (!name || !role || !initials || !quote || !avatarBg) {
    return Response.json({ error: "Name, role, initials, quote, and avatarBg are required" }, { status: 400 });
  }

  const testimonial = await prisma.testimonial.create({
    data: {
      name,
      role,
      initials,
      rating: rating ?? 5,
      quote,
      avatarBg,
      isActive: isActive ?? true,
      sortOrder: sortOrder ?? 0,
    },
  });

  return Response.json(testimonial, { status: 201 });
}
