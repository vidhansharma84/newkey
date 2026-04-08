import { prisma } from "@/app/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Try by slug first, then by id
  const product = await prisma.product.findFirst({
    where: {
      OR: [{ slug: id }, { id }],
      isActive: true,
    },
    include: { category: true },
  });

  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  return Response.json(product);
}
