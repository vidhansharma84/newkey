import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const testimonial = await prisma.testimonial.findUnique({ where: { id } });

  if (!testimonial) {
    return Response.json({ error: "Testimonial not found" }, { status: 404 });
  }

  return Response.json(testimonial);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const body = await request.json();
  const { name, role, initials, rating, quote, avatarBg, isActive, sortOrder } = body;

  if (!name || !role || !initials || !quote || !avatarBg) {
    return Response.json({ error: "Name, role, initials, quote, and avatarBg are required" }, { status: 400 });
  }

  const testimonial = await prisma.testimonial.update({
    where: { id },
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

  return Response.json(testimonial);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  await prisma.testimonial.delete({ where: { id } });
  return Response.json({ success: true });
}
