import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET() {
  await requireAdmin();

  const faqs = await prisma.fAQ.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return Response.json(faqs);
}

export async function POST(request: Request) {
  await requireAdmin();

  const body = await request.json();
  const { question, answer, sortOrder, isActive } = body;

  if (!question || !answer) {
    return Response.json({ error: "Question and answer are required" }, { status: 400 });
  }

  const faq = await prisma.fAQ.create({
    data: {
      question,
      answer,
      sortOrder: sortOrder ?? 0,
      isActive: isActive ?? true,
    },
  });

  return Response.json(faq, { status: 201 });
}
