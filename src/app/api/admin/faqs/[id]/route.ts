import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const faq = await prisma.fAQ.findUnique({ where: { id } });

  if (!faq) {
    return Response.json({ error: "FAQ not found" }, { status: 404 });
  }

  return Response.json(faq);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  const body = await request.json();
  const { question, answer, sortOrder, isActive } = body;

  if (!question || !answer) {
    return Response.json({ error: "Question and answer are required" }, { status: 400 });
  }

  const faq = await prisma.fAQ.update({
    where: { id },
    data: { question, answer, sortOrder: sortOrder ?? 0, isActive: isActive ?? true },
  });

  return Response.json(faq);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const { id } = await params;

  await prisma.fAQ.delete({ where: { id } });
  return Response.json({ success: true });
}
