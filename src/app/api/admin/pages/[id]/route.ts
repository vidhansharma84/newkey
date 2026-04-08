import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const page = await prisma.page.findUnique({ where: { id } });

  if (!page) {
    return Response.json({ error: "Page not found" }, { status: 404 });
  }

  return Response.json(page);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const body = await request.json();
  const { title, slug, content, isActive } = body;

  if (!title || !slug || !content) {
    return Response.json({ error: "Title, slug, and content are required" }, { status: 400 });
  }

  const page = await prisma.page.update({
    where: { id },
    data: { title, slug, content, isActive: isActive ?? true },
  });

  return Response.json(page);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  await prisma.page.delete({ where: { id } });
  return Response.json({ success: true });
}
